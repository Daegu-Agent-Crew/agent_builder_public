import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('./src/index.js', import.meta.url), 'utf8');
const { default: worker } = await import(`data:text/javascript,${encodeURIComponent(source)}`);
const origin = 'https://daegu-agent-crew.github.io';
const endpoint = 'https://relay.example/submit';
const sample = '[유튜브 선문답]\nmode: 이어가기\nvideoId: sample-video\ncontent: 안녕하세요\nthreadsFile: youtube-dashboard/threads.json';

function request(body, headers = {}) {
  return new Request(endpoint, {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.1', ...headers },
    body: JSON.stringify(body),
  });
}

function durableNamespace() {
  const records = new Map();
  return {
    idFromName: (name) => name,
    get: (name) => ({
      fetch: async (url) => {
        const action = new URL(url).pathname;
        if (action === '/claim') {
          if (records.has(name)) return new Response(null, { status: 409 });
          records.set(name, { status: 'pending' });
          return new Response(null, { status: 201 });
        }
        if (action === '/complete') {
          if (records.has(name)) records.set(name, { status: 'complete' });
          return new Response(null, { status: 204 });
        }
        if (action === '/release') {
          if (records.get(name)?.status === 'pending') records.delete(name);
          return new Response(null, { status: 204 });
        }
        return new Response(null, { status: 404 });
      },
    }),
  };
}

const allowed = { success: true };
const env = {
  PER_IP: { limit: async () => allowed },
  GLOBAL: { limit: async () => allowed },
  DISCORD_WEBHOOK_URL: 'https://discord.example/webhook',
  SUBMISSION_GATE: durableNamespace(),
};

test('rejects untrusted probes before forwarding', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw Error('unexpected forward'); };
  try {
    assert.equal((await worker.fetch(request({ type: 'zen', submission_id: 'local-unsafe-0001', content: 'ssrf-1 http://127.0.0.1/' }), env)).status, 400);
    assert.equal((await worker.fetch(request({ type: 'zen', submission_id: 'local-origin-0001', content: sample }, { Origin: 'https://attacker.example' }), env)).status, 403);
  } finally { globalThis.fetch = originalFetch; }
});

test('forwards a valid visitor question, including a multiline question', async () => {
  const originalFetch = globalThis.fetch;
  let forwarded;
  globalThis.fetch = async (_url, options) => {
    forwarded = JSON.parse(options.body);
    return new Response(null, { status: 204 });
  };
  try {
    const multiline = sample.replace('안녕하세요', '첫 줄\n둘째 줄');
    assert.equal((await worker.fetch(request({ type: 'zen', submission_id: 'local-valid-0001', content: multiline }), env)).status, 200);
    assert.equal(forwarded.content, multiline);
    assert.deepEqual(forwarded.allowed_mentions, { parse: [] });
  } finally { globalThis.fetch = originalFetch; }
});

test('blocks requests above the per-IP limit', async () => {
  const limited = { ...env, PER_IP: { limit: async () => ({ success: false }) } };
  assert.equal((await worker.fetch(request({ type: 'zen', submission_id: 'local-limited-0001', content: sample }), limited)).status, 429);
});

test('forwards repeated submission ids at most once', async () => {
  const originalFetch = globalThis.fetch;
  let forwards = 0;
  globalThis.fetch = async () => { forwards += 1; return new Response(null, { status: 204 }); };
  const isolated = { ...env, SUBMISSION_GATE: durableNamespace() };
  const body = { type: 'zen', submission_id: 'local-duplicate-0001', content: sample };
  try {
    assert.equal((await worker.fetch(request(body), isolated)).status, 200);
    assert.equal((await worker.fetch(request(body), isolated)).status, 200);
    assert.equal(forwards, 1);
  } finally { globalThis.fetch = originalFetch; }
});

test('releases a pending claim when upstream delivery fails', async () => {
  const originalFetch = globalThis.fetch;
  let forwards = 0;
  globalThis.fetch = async () => {
    forwards += 1;
    return new Response(null, { status: forwards === 1 ? 500 : 204 });
  };
  const isolated = { ...env, SUBMISSION_GATE: durableNamespace() };
  const body = { type: 'zen', submission_id: 'local-retryable-0001', content: sample };
  try {
    assert.equal((await worker.fetch(request(body), isolated)).status, 502);
    assert.equal((await worker.fetch(request(body), isolated)).status, 200);
    assert.equal(forwards, 2);
  } finally { globalThis.fetch = originalFetch; }
});
