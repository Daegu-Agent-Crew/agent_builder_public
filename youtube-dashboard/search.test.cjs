const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {matches, excerpt} = require('./search.js');
const read = file => JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8'));
const videos = read('data.json').videos;
const docs = new Map(read('search-index.json').documents.map(d => [d.slug,d.text]));
const cases = [
 ['워크플로우', '2026-12-28-agentic-nine-workflows'],
 ['Frontier', '2026-12-28-ai-frontier-129-creative-rhythm'],
 ['Opus', '2026-12-23-opus-56-usage-guide'],
 ['Addy', '2026-12-22-addy-osmani-claude-code-apps'],
 ['30사례', '2026-12-22-claude-30-use-cases-idea-principles']
];
for (const [query,slug] of cases) {
 const found = videos.filter(v => matches(v, docs.get(v.slug),query,'all'));
 assert(found.some(v => v.slug === slug), query);
 console.log(JSON.stringify({query,expected:slug,found:found.length,expectedFound:true}));
}
const fixture = { title:'Quote " & < >',type:'기타',coreMessage:'' };
assert(matches(fixture, '본문에만 존재하는 낱말', '낱말', 'all'));
assert(!matches(fixture, '본문에만 존재하는 낱말', '없는말', 'all'));
assert(!matches(fixture, '본문에만 존재하는 낱말', '낱말', '영상 요약'));
assert(matches(fixture, '', '" &', '기타'));
assert(matches(fixture, 'CAFÉ', 'cafe\u0301', 'all'));
assert(excerpt('앞'.repeat(250)+'고유문맥'+'뒤'.repeat(250),'고유문맥').includes('고유문맥'));
assert(matches(fixture, 'literal [.*]', '[.*]', 'all'));
console.log('SEARCH_TESTS_PASS: 5 fixed keyword cases + 7 regression assertions');
