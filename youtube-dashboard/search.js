(function(root) {
  'use strict';
  function normalize(value) { return String(value || '').normalize('NFC').toLocaleLowerCase(); }
  function terms(query) { return normalize(query).trim().split(/\s+/).filter(Boolean); }
  function matches(video, body, query, type) {
    if (type !== 'all' && video.type !== type) return false;
    const haystack = normalize([video.title, video.coreMessage, video.channel, body].join(' '));
    return terms(query).every(term => haystack.includes(term));
  }
  function excerpt(body, query, limit = 180) {
    const text = String(body || '').replace(/\s+/g, ' ').trim();
    const positions = terms(query).map(t => normalize(text).indexOf(t)).filter(n => n >= 0);
    const start = positions.length ? Math.max(0, Math.min(...positions) - 45) : 0;
    return (start ? '…' : '') + text.slice(start, start + limit) + (text.length > start + limit ? '…' : '');
  }
  const api = { matches, excerpt };
  if (typeof module !== 'undefined') module.exports = api;
  else root.VideoSearch = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
