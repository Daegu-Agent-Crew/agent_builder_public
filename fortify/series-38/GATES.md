# Gates: series-38 real-map revision
OWNS: fortify/series-38/**
Scope: Exact public map copy, four corrected scenes, synchronized narration, responsive browser checks, PR and live delivery.

- [ ] G1: Deterministic scenes and reduced motion remain functional
  CHECK: node fortify/series-38/tests/scene-check.cjs
  EXPECT: SCENE_CHECK_PASS
  EVIDENCE: pending
- [ ] G2: Map is exact source blob and narration matches revised text
  CHECK: python3 fortify/series-38/tests/map-check.py
  EXPECT: MAP_CHECK_PASS
  EVIDENCE: pending
- [ ] G3: Browser controls, labels, bridge routing and screenshots at desktop/mobile
  EVIDENCE: pending
- [ ] G4: Reviewed PR merged and live map bytes verified
  EVIDENCE: pending
