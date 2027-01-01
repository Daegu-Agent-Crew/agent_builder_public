import json
from pathlib import Path
from mutagen.mp3 import MP3
root=Path(__file__).resolve().parents[1]
d=json.loads((root/'narration.json').read_text());episode=json.loads((root/'episode.json').read_text())
assert json.loads((root/'app.js').read_text().split('const slides=',1)[1].split(';\nconst tracks=',1)[0])==episode['slides']
assert len(d['tracks'])==len(episode['slides'])==4
for track,slide in zip(d['tracks'],episode['slides']):
 info=MP3(root/track['src']).info
 assert info.sample_rate>=24000 and abs(info.length-track['duration'])<.01
 assert track['text']==' '.join(slide['lines'])
 assert track['cues'] and track['cues'][-1]['end']<=info.length+.2
 assert all(0<=c['start']<c['end'] for c in track['cues'])
print('AUDIO_CHECK_PASS')
