"""Generate natural-length narration and service-provided sentence timestamps.
Install: edge-tts==7.4.3 mutagen==1.48.1. No padding, truncation or resampling.
"""
import asyncio, ast, json, re, argparse
from pathlib import Path
import edge_tts
from mutagen.mp3 import MP3
ROOT=Path(__file__).resolve().parents[1]
VOICE='ko-KR-SunHiNeural'
async def main():
    scripts=[ast.literal_eval('['+s+']') for s in re.findall(r'lines:\[(.*?)\],choices', (ROOT/'app.js').read_text())]
    assert len(scripts)==4
    parser=argparse.ArgumentParser();parser.add_argument('--slide',type=int,choices=range(1,5));args=parser.parse_args()
    tracks=[]
    previous=json.loads((ROOT/'narration.json').read_text())['tracks'] if args.slide else []
    for i,lines in enumerate(scripts,1):
        if args.slide and i!=args.slide:
            tracks.append(previous[i-1]);continue
        text=' '.join(lines)
        filename=f'audio/narration-{i}.mp3'
        cues=[]
        stream=edge_tts.Communicate(text,VOICE,rate='-3%',volume='+0%',pitch='+0Hz',boundary='SentenceBoundary')
        with (ROOT/filename).open('wb') as f:
            async for chunk in stream.stream():
                if chunk['type']=='audio': f.write(chunk['data'])
                elif chunk['type']=='SentenceBoundary':
                    cues.append({'start':chunk['offset']/1e7,'end':(chunk['offset']+chunk['duration'])/1e7,'text':chunk['text']})
        info=MP3(ROOT/filename).info
        assert info.sample_rate>=24000 and cues and cues[-1]['end']<=info.length+.2
        track={'src':filename,'duration':round(info.length,3),'sampleRate':info.sample_rate,'bitrate':info.bitrate,'bytes':(ROOT/filename).stat().st_size,'text':text,'cues':cues}
        tracks.append(track)
        print(i,track['duration'],track['sampleRate'],track['bytes'],len(cues),flush=True)
    data={'tool':'edge-tts 7.4.3 / Microsoft Edge online TTS','voice':VOICE,'rate':'-3%','pitch':'+0Hz','format':'24kHz mono MP3, 48kbps','timing':'service SentenceBoundary; no forced duration/padding/truncation','tracks':tracks}
    (ROOT/'narration.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    (ROOT/'narration.js').write_text('window.NARRATION = '+json.dumps(data,ensure_ascii=False)+';\n')
asyncio.run(main())
