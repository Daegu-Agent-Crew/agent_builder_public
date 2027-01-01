# Shared briefing scene template

Used by series-38 and series-42. This renderer does not change narration, scores or infer replay facts.

## Reuse in the next episode
1. Load `../shared/scene-template.css` and `scene-template.js` before the episode scene/app scripts.
2. Keep one `layout` object beside the scene's placement functions: `coordinateSpace: 'percent'`, `background: {src, width, height}` and `placementMeaning: 'illustration-not-replay'`. Width/height must be the actual image dimensions, not the viewport. Both existing episodes use 1743×1065.
3. Call `BriefingScene.unit(layout, kind, xPercent, yPercent, label, options)` for every unit. The renderer retains percentages and emits `data-source-x/y` in original-image pixels, so background geometry and placement can be checked together.
4. Add a sibling `<section id="sceneLegend" class="briefing-legend" aria-label="지도 밖 장면 설명" hidden></section>` immediately after the board; call `BriefingScene.mount(sceneElement, legend, frame, layout)` on each seek/render.
5. Supply `.tag`, `.map-callout` or `.home-label` text. At ≤760px the full label moves to the external numbered explanation; short matching pins stay on the map. At desktop widths the original labels stay in place. Hidden/fading-out units are excluded from the legend.

Changing a background requires its real source dimensions and reviewed placements; equal proportions alone do not establish semantic alignment. Embedded text already painted into a background image cannot be moved by this template.

## Checks and comparison
- `node fortify/shared/tests/geometry.cjs`: coordinate metadata, escaping, invalid inputs, both episodes' deterministic frames.
- `CAPTURE_STAGE=after NODE_PATH=... node fortify/shared/tests/capture.cjs`: Chromium 1280/390, four scenes at five seek positions each, external labels, overflow, seek/resize/reduced-motion, audio start/pause/mute and caption toggle.
- Before captures are from commit 4558738 before any scene implementation changed (CI run 53201077126).
- Capture time is 50% of each narration track in both versions; audio files remain byte-for-byte unchanged.
- `captures/` holds paired full-page images. Diagram/map positions remain illustrative, not observed replay coordinates.

`briefing-remix` stays a future editing option; this change adds no separate skill, schedule, audio generation or game execution.
