# Series 38 narration repair

## Findings on previous WAVs
- Sound-generated originals: stereo PCM16, 48,000 Hz, 1,152,000 frames, exactly 24 seconds each.
- Published play-1.wav–play-4.wav: mono PCM16, 16,000 Hz, 384,000 frames, 768,044 bytes each. Headers and timebase are internally consistent.
- Each of all 384,000 output samples in each file exactly equals the original left-channel sample at frame index 3*n. Thus the output is equivalent to unfiltered 3:1 decimation, not a high-quality anti-alias resampler.
- No duration change, speed change, extra padding or truncation was introduced by this matching conversion. The fixed 24 seconds already existed in the generated originals. The initial one-off generation/conversion commands were not preserved as a reusable script; this diagnosis is from exact PCM comparison.
- Unfiltered decimation can introduce aliasing, but that alone does not establish the cause of the listener's reported abnormal voice. Original speech intelligibility was not previously verified by listening.

## Replacement
- Microsoft Edge online TTS via [edge-tts](https://github.com/rany2/edge-tts) 7.4.3, Korean female voice ko-KR-SunHiNeural, rate -3%, pitch +0Hz, volume +0%.
- Service-native 24 kHz mono MP3, 48 kbps; no resampling, duration forcing, padding or trimming.
- Reproduction script: scripts/generate-narration.py. Exact inputs, duration, sample rate and sentence timings: narration.json.
- SentenceBoundary offsets drive captions; overlaps use the latest started sentence. These are synthesis metadata, not human-reviewed word/phoneme alignment.
- Browser timeline uses the actual audio element duration. The tactical animation's illustrative phase is normalized to that duration; no real replay timing is claimed.
- Playback starts with sound on a user click. Explicit mute selection remains respected. No automatic playback on page load.
- Old WAVs retained only as diagnostic evidence; the player no longer requests them.

## Validation boundary
Browser playback/decode and independent automatic transcription are checked separately. Neither is a substitute for a human assessment of announcer style or subjective listening quality.
