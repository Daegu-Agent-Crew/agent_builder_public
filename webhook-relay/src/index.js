const ORIGIN = 'https://daegu-agent-crew.github.io';
const TYPES = {
  zen: /^\[유튜브 선문답\]\nmode: (새 화두|이어가기|분기)\nvideoId: [a-z0-9-]+\n/,
  board: /^\[게시판 신규 글\] /,
};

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
    if (!body || typeof body !== 'object' || body.trap || typeof body.content !== 'string') {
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

    const upstream = await fetch(env.DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
    });
    if (!upstream.ok) return reply(502, '접수에 실패했습니다.');
    return reply(200, '접수되었습니다.');
  },
};
