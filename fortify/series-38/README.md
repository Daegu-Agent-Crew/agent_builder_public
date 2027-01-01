# Series 38 interactive briefing
Four responsive, time-driven tactical scenes using the supplied fortify-dojo assets.
Reconstruction scenes are not actual replay coordinates. Screenshots are historical results, not live rankings. Reduced-motion shows static final states.

## Narration
Replaced the former fixed-24-second Sound WAVs with Microsoft Edge TTS Korean female SunHi MP3 narration. Native 24 kHz mono, 48 kbps, rate -3%; no forced length, padding or trimming. Current durations: 34.056 / 22.224 / 24.408 / 34.920 seconds (real-map revision).
Click Start to play with sound. Mute and caption toggles remain independent. The timeline follows the actual audio duration; captions follow the service sentence-boundary metadata.
See [audio diagnosis](AUDIO-DIAGNOSIS.md), [exact inputs and timings](narration.json), and [reproduction script](scripts/generate-narration.py).

## Verification
Motion version: desktop 1280px and mobile 390px Chromium interaction checks and screenshots reviewed. Tests cover sizing, label separation, seeks, captions, evidence image and reduced motion.
The narration revision is additionally checked for browser playback and automatic transcription; subjective human listening quality is not certified by those automated checks.

## Actual-map revision (2027-01-01)
- Approved source: fortify-dojo `27eb240`, `analysis/assets/maps/the-broken-ford-real.png`; exact Git blob `226b58f8f82c8d2deabcef2e253e7c3cdeb99623`, 1743×1065. Only this approved image is copied from the private repo.
- Public relative asset: `assets/the-broken-ford-real.png`. Old `battlefield-bg.png` is retained unused.
- The Broken Ford: 72×44, red three castles west / blue three castles east, single wooden bridge. Screenshot names are examples, not the series-38 roster. Our side is placed west for explanation, not asserted as replay coordinates.
- 3 vs 3, 6×25=150 units; at tick 600 sum survivors for the three teams on each side. Friendly fire reduces own-side survivors. Destroyed bridge becomes water blocking infantry/cavalry; a surviving builder may rebuild.
- Bridge crossing route follows the angled wooden deck at roughly x45–55%, y46–57%. No permanent labels on the river; scene 3 necessarily shows troops crossing briefly.
- Speech regenerated from app.js, with sentence timing metadata. Durations are in narration.json.
- CI produces four scenes plus bridge crossing at 1280 and 390 pixels. Optional workflow test_url verifies deployed page with the same browser checks.

[Desktop/mobile capture gallery](captures/) — four scenes and the bridge-crossing event, ten PNGs.
