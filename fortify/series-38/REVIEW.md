# Real-map revision review

Scope: actual map copy, 3v3 explanations, adjusted overlay and speech. No game/arena process restarted.

- Correctness: raw map copied unchanged; native 1743:1065 aspect retained. 3v3, 150 initial units, 600-tick alliance sum, destructible/rebuildable bridge covered. Example roster explicitly separated from series38. West-side placement is an explanatory assumption, not a claimed replay.
- Visual structure: no permanent overlay on bridge; scene3 crosses the wooden deck rather than an arbitrary river lane. Three castles per side remain visible. Enemy markers blue to match the right-hand example side.
- Behavior: pure time-driven scenes, existing audio/caption/reduced-motion controls preserved. Inserting bridge-rule choice leaves event seek mapping explicit.
- Security: only user-approved map copied from private repo. No credentials or additional private files added. Existing report link remains private and requires repository access.
- Performance: local 2.8MB PNG loaded once, no new dependencies in the page. Four audio files use native TTS sentence timings; no music added.
- Verification: static scene and map/text consistency checks pass; browser/visual evidence recorded in GATES.md and screenshots gallery after review.

Context Tree: this applies user-specified presentation corrections, with no new cross-project policy/ownership decision; no tree update required.

## Cold-cache follow-up
Public CDN check exposed an image-loading race: freshly inserted icons had zero height until PNG load, so below-icon tags briefly rose into adjacent labels. All eight icon PNGs are 1024×1024. Reserve that intrinsic ratio with width/height and CSS height:auto. Browser regression adds 150ms image response delay and checks positive reserved height while retaining all overlap assertions.

The cold-cache test also disables browser HTTP caching. Its end-of-audio test must wait for a seekable range and completed seek before starting playback: metadata alone is insufficient on the local non-range HTTP server. Diagnostic evidence showed uninterrupted playback at 29.94/34.06 seconds, not a stalled auto-advance handler. The test now asserts the requested position before testing the real end event.
