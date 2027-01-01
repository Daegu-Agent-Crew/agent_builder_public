# Gates: reusable briefing scene template
OWNS: fortify/shared/**, fortify/series-38/{scene.js,app.js,index.html}, fortify/series-42/{scene.js,app.js,index.html}, .github/workflows/briefing-template-check.yml
Scope: Shared background-coordinate renderer with mobile off-map explanations, paired captures and browser tests in both existing episodes. Narration unchanged.
- [ ] G1: Before captures: both episodes, desktop/mobile, four scenes at the same timestamp
  CHECK: node fortify/shared/tests/capture.cjs
  EXPECT: CAPTURE_PASS
  EVIDENCE: pending
- [ ] G2: Original dimensions and placements rendered by shared component
  EVIDENCE: pending
- [ ] G3: Mobile labels outside map; no page overflow; resize, timeline, audio controls regressions
  EVIDENCE: pending
- [ ] G4: Matching After captures visually reviewed and attached to PR
  EVIDENCE: pending
