# Gates: reusable briefing scene template
OWNS: fortify/shared/**, fortify/series-38/{scene.js,app.js,index.html}, fortify/series-42/{scene.js,app.js,index.html}, .github/workflows/briefing-template-check.yml
Scope: Shared background-coordinate renderer with mobile off-map explanations, paired captures and browser tests in both existing episodes. Narration unchanged.
- [x] G1: Before captures: both episodes, desktop/mobile, four scenes at the same timestamp
  CHECK: CAPTURE_STAGE=before node fortify/shared/tests/capture.cjs
  EXPECT: CAPTURE_PASS
  EVIDENCE: Before run 53201077126, 16 captures at commit 4558738.
- [x] G2: Original dimensions and placements rendered by shared component
  EVIDENCE: GEOMETRY_PASS + 80 Chromium scene/viewport/seek checks, run 53201480526.
- [x] G3: Mobile labels outside map; no page overflow; resize, timeline, audio controls regressions
  EVIDENCE: CAPTURE_PASS after 16, run 53201480526; 80 checks, no horizontal overflow; audio/pause/mute/captions/resize/reduced-motion passed.
- [x] G4: Matching After captures visually reviewed and attached to PR
  EVIDENCE: 16 After images stored with 16 Before images in captures/README.md; representative mobile and desktop images visually reviewed. Attached in PR https://github.com/Daegu-Agent-Crew/agent_builder_public/pull/96 (four representative paired images + complete gallery).
