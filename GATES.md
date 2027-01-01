# Gates: YouTube search draft
OWNS: youtube-dashboard/**, GATES.md
Scope: Draft search and excerpts over existing public articles; not production completion.
- [ ] G1: Search matching, literal special characters, excerpts and category intersection pass
  CHECK: node youtube-dashboard/search.test.cjs
  EXPECT: SEARCH_TESTS_PASS
  EVIDENCE: pending
- [ ] G2: All current dashboard records have public article search text
  CHECK: python3 youtube-dashboard/build-search-index.py --check
  EXPECT: SEARCH_INDEX_PASS
  EVIDENCE: pending
- [ ] G3: Mobile browser search, detail and source navigation
  EVIDENCE: pending; L2 not yet run
- [ ] G4: Five fixed questions before/after user navigation timing
  EVIDENCE: pending; no speed improvement claim
