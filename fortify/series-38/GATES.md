# Gates: series-38 real-map revision
OWNS: fortify/series-38/**
Scope: Exact public map copy, four corrected scenes, synchronized narration, responsive browser checks, PR and live delivery.

- [x] G1: Deterministic scenes and reduced motion remain functional
  CHECK: node tests/scene-check.cjs
  EXPECT: SCENE_CHECK_PASS
  EVIDENCE: automatic-evidence=v1; definition-sha256=e68f7f4b50d558aa29f5e786acd5f3f11721e297b903ac695fad9c6493b3c961; exit=0; EXPECT=matched; output-sha256=9dbdee96bd4701f5b3d309a2122bda55b6223957b2be7a4d717e16ee41f77a4f; output-bytes=17; shell=/bin/sh; cwd=/data/data/com.termux/files/home/.openclaw/workspace/fortify-38-real-map/fortify/series-38; path=2f15e1cefcc2/6 entries
- [x] G2: Map is exact source blob and narration matches revised text
  CHECK: python3 tests/map-check.py
  EXPECT: MAP_CHECK_PASS
  EVIDENCE: automatic-evidence=v1; definition-sha256=4975eac33bcf79126ca3940da7b86fd88711c10d1084ec8c0958747236e040ee; exit=0; EXPECT=matched; output-sha256=dbf619e0b18ee7c2996a10c443b1e46499339db6608f38c8fd7291bbd09fa727; output-bytes=15; shell=/bin/sh; cwd=/data/data/com.termux/files/home/.openclaw/workspace/fortify-38-real-map/fortify/series-38; path=2f15e1cefcc2/6 entries
- [x] G3: Browser controls, labels, bridge routing and screenshots at desktop/mobile
  EVIDENCE: Chromium 1280/390, four scenes at eight timestamps each, playback/captions/seek/auto/reduced-motion passed. https://github.com/Daegu-Agent-Crew/agent_builder_public/actions/runs/53133820128 ; ten screenshots visually reviewed, captures/index.html.
- [x] G4: Reviewed PR merged and live map bytes verified
  EVIDENCE: PR89 and PR90 merged; Pages run53135968699 succeeded. Public URL Chromium desktop/mobile, cold-image layout, playback/captions/auto/reduced-motion passed: https://github.com/Daegu-Agent-Crew/agent_builder_public/actions/runs/53136339703 . All21 public page/map/audio/gallery files byte-identical to reviewed local files (LIVE_BYTES_PASS21).
