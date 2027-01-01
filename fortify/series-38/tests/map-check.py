"""Verify the published map is the exact approved Git blob, and speech/captions share revised input."""
import ast, hashlib, json, re, struct
from pathlib import Path
p=Path(__file__).resolve().parents[1]
b=(p/'assets/the-broken-ford-real.png').read_bytes()
assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()=='226b58f8f82c8d2deabcef2e253e7c3cdeb99623'
assert struct.unpack('>II',b[16:24])==(1743,1065)
s=(p/'app.js').read_text()
lines=[ast.literal_eval('['+x+']') for x in re.findall(r'lines:\[(.*?)\],choices',s)]
data=json.loads((p/'narration.json').read_text())
assert json.loads((p/'narration.js').read_text().removeprefix('window.NARRATION = ').strip().removesuffix(';'))==data
for text,track in zip(lines,data['tracks'],strict=True):
    assert ' '.join(text)==track['text']
    assert (p/track['src']).stat().st_size==track['bytes']>10000
    assert track['cues'] and track['cues'][-1]['end']<=track['duration']+.2
assert 'assets/the-broken-ford-real.png' in (p/'index.html').read_text()
assert 'assets/battlefield-bg.png' not in (p/'index.html').read_text()
print('MAP_CHECK_PASS')
