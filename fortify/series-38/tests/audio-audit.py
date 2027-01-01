"""Independent decode/ASR evidence, not a listening-quality certification."""
import json, pathlib
import av
from faster_whisper import WhisperModel
root=pathlib.Path('fortify/series-38');data=json.loads((root/'narration.json').read_text())
out=pathlib.Path('audio-audit');out.mkdir(exist_ok=True)
model=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
results=[]
for i,track in enumerate(data['tracks'],1):
    for label,path in [('old',root/f'audio/play-{i}.wav'),('new',root/track['src'])]:
        with av.open(str(path)) as container:
            rate=container.streams.audio[0].codec_context.sample_rate
            samples=sum(frame.samples for frame in container.decode(audio=0))
        stream={'sample_rate':rate}
        probe={'format':{'duration':samples/rate}}
        if label=='new':
            assert int(stream['sample_rate'])>=24000
            assert abs(float(probe['format']['duration'])-track['duration'])<.1
        segments,info=model.transcribe(str(path),language='ko',beam_size=3,vad_filter=True)
        words=[{'start':s.start,'end':s.end,'text':s.text} for s in segments]
        record={'slide':i,'variant':label,'sample_rate':stream['sample_rate'],'duration':probe['format']['duration'],'expected':track['text'],'segments':words}
        results.append(record);print(json.dumps(record,ensure_ascii=False),flush=True)
        (out/'transcripts.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
print('AUDIO_DECODE_ASR_COMPLETE')
