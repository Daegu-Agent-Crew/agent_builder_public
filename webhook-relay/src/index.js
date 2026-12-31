const ORIGIN = 'https://daegu-agent-crew.github.io';
const TYPES = {
  zen: /^\[유튜브 선문답\]\nmode: (새 화두|이어가기|분기)\nvideoId: [a-z0-9-]+\n/,
  board: /^\[게시판 신규 글\] /,
};
const SUBMISSION_ID = /^[A-Za-z0-9._-]{12,100}$/;
const DEDUPE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function reply(status, message) {
  return new Response(JSON.stringify({ message }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': ORIGIN,
      'Cache-Control': 'no-store',
    },
  });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': ORIGIN,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '600',
        },
      });
    }
    if (request.method !== 'POST' || new URL(request.url).pathname !== '/submit') {
      return reply(404, 'Not found');
    }
    if (request.headers.get('Origin') !== ORIGIN) return reply(403, 'Forbidden');
    if (!request.headers.get('Content-Type')?.startsWith('application/json')) return reply(415, 'JSON required');
    if (Number(request.headers.get('Content-Length') || 0) > 4000) return reply(413, 'Too large');

    let body;
    try { body = await request.json(); } catch { return reply(400, 'Invalid JSON'); }
    if (!body || typeof body !== 'object' || body.trap || typeof body.content !== 'string'
        || !SUBMISSION_ID.test(body.submission_id || '')) {
      return reply(400, 'Invalid submission');
    }
    const content = body.content.trim();
    if (!TYPES[body.type]?.test(content) || content.length < 15 || content.length > 2000) {
      return reply(400, 'Invalid submission');
    }
    if (/\[security-test\]|\bssrf(?:\d|\b)/i.test(content)) return reply(400, 'Invalid submission');
    if (body.type === 'zen' && (!/\ncontent: [\s\S]{1,1200}\nthreadsFile: youtube-dashboard\/threads\.json$/.test(content))) {
      return reply(400, 'Invalid submission');
    }

    const ip = request.headers.get('CF-Connecting-IP');
    if (!ip) return reply(403, 'Forbidden');
    const [perIp, global] = await Promise.all([
      env.PER_IP.limit({ key: ip }),
      env.GLOBAL.limit({ key: 'all' }),
    ]);
    if (!perIp.success || !global.success) return reply(429, '잠시 후 다시 시도해 주세요.');
    if (!env.DISCORD_WEBHOOK_URL) return reply(503, '접수가 일시 중단되었습니다.');

    const gate = env.SUBMISSION_GATE.get(env.SUBMISSION_GATE.idFromName(body.submission_id));
    const claimed = await gate.fetch('https://submission-gate/claim', { method: 'POST' });
    if (claimed.status === 409) return reply(200, '이미 접수되었습니다.');
    if (!claimed.ok) return reply(503, '접수가 일시 중단되었습니다.');

    let upstream;
    try {
      upstream = await fetch(env.DISCORD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
      });
    } catch {
      await gate.fetch('https://submission-gate/release', { method: 'POST' });
      return reply(502, '접수에 실패했습니다.');
    }
    if (!upstream.ok) {
      await gate.fetch('https://submission-gate/release', { method: 'POST' });
      return reply(502, '접수에 실패했습니다.');
    }
    await gate.fetch('https://submission-gate/complete', { method: 'POST' });
    return reply(200, '접수되었습니다.');
  },
};

export class SubmissionGate {
  constructor(state) {
    this.state = state;
  }

  async fetch(request) {
    const action = new URL(request.url).pathname;
    if (request.method !== 'POST') return new Response(null, { status: 405 });
    if (action === '/claim') {
      return this.state.storage.transaction(async (txn) => {
        if (await txn.get('claim')) return new Response(null, { status: 409 });
        await txn.put('claim', { status: 'pending', claimed_at: Date.now() });
        await txn.setAlarm(Date.now() + DEDUPE_TTL_MS);
        return new Response(null, { status: 201 });
      });
    }
    if (action === '/complete') {
      const claim = await this.state.storage.get('claim');
      if (claim) await this.state.storage.put('claim', { ...claim, status: 'complete' });
      return new Response(null, { status: 204 });
    }
    if (action === '/release') {
      const claim = await this.state.storage.get('claim');
      if (claim?.status === 'pending') await this.state.storage.delete('claim');
      return new Response(null, { status: 204 });
    }
    return new Response(null, { status: 404 });
  }

  async alarm() {
    await this.state.storage.deleteAll();
  }
}
