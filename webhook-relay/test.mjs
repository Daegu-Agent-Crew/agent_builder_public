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

const allowed = { success: true };
const env = {
  PER_IP: { limit: async () => allowed },
  GLOBAL: { limit: async () => allowed },
  DISCORD_WEBHOOK_URL: 'https://discord.example/webhook',
};

test('rejects untrusted probes before forwarding', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw Error('unexpected forward'); };
  try {
    assert.equal((await worker.fetch(request({ type: 'zen', content: 'ssrf-1 http://127.0.0.1/' }), env)).status, 400);
    assert.equal((await worker.fetch(request({ type: 'zen', content: sample }, { Origin: 'https://attacker.example' }), env)).status, 403);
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
    assert.equal((await worker.fetch(request({ type: 'zen', content: multiline }), env)).status, 200);
    assert.equal(forwarded.content, multiline);
    assert.deepEqual(forwarded.allowed_mentions, { parse: [] });
  } finally { globalThis.fetch = originalFetch; }
});

test('blocks requests above the per-IP limit', async () => {
  const limited = { ...env, PER_IP: { limit: async () => ({ success: false }) } };
  assert.equal((await worker.fetch(request({ type: 'zen', content: sample }), limited)).status, 429);
});
