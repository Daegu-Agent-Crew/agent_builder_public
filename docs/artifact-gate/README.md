# Dashboard artifact gate pilot

Read-only checks of existing public dashboard files; no new publishing, webhook,
or Discord delivery. Six-hour freshness is measured from the actual JSON
`generated` fields, locally and on Pages, not checkout mtime. Main commit evidence
is resolved dynamically; there are no hardcoded dates or content SHAs.

## Scope and limitations

- Files, HTTP content, freshness and main/public deployment evidence are checked.
- PASS does not prove browser rendering, content quality, exact local/public byte
  identity, or Discord receipt. Channel receipt remains unverified.
- The caller uses `@v1.1.0`. That release's reusable workflow checks out the
  artifact-gate implementation without a ref, so its runtime code is NOT pinned.
  Local receipts below use the actual v1.1.0 checkout. Upstream must pin the
  implementation for fully reproducible CI.
- A live-source or deployment lag can fail this gate; do not relax six hours to
  hide it. Retry after refreshing main and confirming Pages deployment.
- Scheduled read-only checks expose cron silence even without a new push.

## Reproduce

With artifact-gate v1.1.0 checked out separately:

```sh
PYTHONPATH=/path/to/artifact-gate python3 -m artifact_gate check artifact.yaml \
  --root . --out receipt.json --summary-md summary.md
```

For the negative fixture, copy dashboard and artifact.yaml into a temporary
folder, remove only that copy's dashboard/data/github-activity.json, and repeat.
Expect exit 1 and a FAIL files check. Never remove the live dashboard file.

## Pilot evidence (2026-12-28 KST)

- `pass-receipt.json` / `pass-summary.md`: actual public dashboard, 4/4 PASS.
- `missing-receipt.json` / `missing-summary.md`: isolated missing-file fixture,
  files and freshness FAIL; command exit 1. Live files were unchanged.
- These are timestamped observations, not a permanent assertion of freshness.
