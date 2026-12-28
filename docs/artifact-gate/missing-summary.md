# 🛡️ artifact-gate 검수 영수증 — public-hub-dashboard

| 항목 | 값 |
|---|---|
| 판정 | **FAIL** |
| 제목 | 공개 허브 대시보드 |
| 저장소 | `Daegu-Agent-Crew/agent_builder_public` |
| 공개 URL | https://daegu-agent-crew.github.io/agent_builder_public/dashboard/ |
| 유형 | B |
| 검수 시각 | 2026-12-28T12:13:56+09:00 |
| 게이트 | artifact-gate v1.1.0 · receipt schema v1.0 |
| 요약 | 4칸 중 PASS 2 · WARN 0 · FAIL 2 · 5426ms |

## 4칸 판정

| 칸 | 판정 | 요약 |
|---|---|---|
| files (파일 존재·크기) | **FAIL** | 4/5 항목 통과 · 실패: dashboard/data/github-activity.json |
| url (공개 URL) | **PASS** | 3/3 URL 통과 |
| freshness (신선도) | **FAIL** | 3/4 소스 신선 · 실패: dashboard/data/github-activity.json#/generated |
| delivery (전달 흔적) | **PASS** | 전달 증거 3/3 확인 (all) |

## 선택된 파일·커밋 (resolved)

| 칸 | 종류 | 패턴·경로 | 선택된 경로 | 선택된 커밋 | 비고 |
|---|---|---|---|---|---|
| delivery | commit | `dashboard/data/github-activity.json` | `dashboard/data/github-activity.json` | `df03038ae05c1ac230a9185493c9b253cf480a72` | latest, branch=main |
| delivery | commit | `dashboard/data/crew-status.json` | `dashboard/data/crew-status.json` | `f1bc7691ab4b903f434992d86b727ef95acf431b` | latest, branch=main |

## 1. files — FAIL

- 기준 루트: `/data/data/com.termux/files/home/.openclaw/workspace/tmp/dashboard-missing-fixture` · 항목 4/5 통과 · 파일 4개 · 81,265B

| 경로 | 종류 | 판정 | 바이트 | 메모 |
|---|---|---|---|---|
| `dashboard/index.html` | 파일 | PASS | 6,634 | OK |
| `dashboard/dashboard.js` | 파일 | PASS | 42,800 | OK |
| `dashboard/data/dashboard.json` | 파일 | PASS | 25,488 | OK |
| `dashboard/data/github-activity.json` | 파일 | FAIL | — | 파일 없음 |
| `dashboard/data/crew-status.json` | 파일 | PASS | 6,343 | OK |

## 2. url — PASS

- 타임아웃 20s · 재시도 3 · 3/3 통과

| URL | HTTP | Content-Type | 바이트 | 판정 | 메모 |
|---|---|---|---|---|---|
| https://daegu-agent-crew.github.io/agent_builder_public/dashboard/ | 200 | text/html; charset=utf-8 | 6,634 | PASS | OK |
| https://daegu-agent-crew.github.io/agent_builder_public/dashboard/data/github-activity.json | 200 | application/json; charset=utf-8 | 40,721 | PASS | OK |
| https://daegu-agent-crew.github.io/agent_builder_public/dashboard/data/crew-status.json | 200 | application/json; charset=utf-8 | 6,343 | PASS | OK |

## 3. freshness — FAIL

- 기준: `max_age_hours` = 6 · mode = all · now = 2026-12-28T12:13:56+09:00 · 3/4 통과

| 유형 | 대상 | 타임스탬프 | 경과(h) | 판정 | 메모 |
|---|---|---|---|---|---|
| json_timestamp | `dashboard/data/github-activity.json#/generated` | — | — | FAIL | 파일 없음 |
| json_timestamp | `dashboard/data/crew-status.json#/generated` | 2026-12-27T21:45:15+00:00 | 5.48 | PASS | OK |
| json_timestamp | `https://daegu-agent-crew.github.io/agent_builder_public/dashboard/data/github-activity.json#/generated` | 2026-12-27T21:45:15+00:00 | 5.48 | PASS | OK |
| json_timestamp | `https://daegu-agent-crew.github.io/agent_builder_public/dashboard/data/crew-status.json#/generated` | 2026-12-27T21:45:15+00:00 | 5.48 | PASS | OK |

## 4. delivery — PASS

- mode = all · on_missing = FAIL · 3/3 확인

| 증거 | 판정 | 요약 | 메모 |
|---|---|---|---|
| commit | PASS | 커밋 df03038 — chore: refresh dashboard and GitHub activity @ main | OK |
| commit | PASS | 커밋 f1bc769 — chore(dashboard): update crew-status.json @ main | OK |
| remote_url | PASS | 원격 URL 200 (6,343B) — https://daegu-agent-crew.github.io/agent_builder_public/dashboard/data/crew-status.json | OK |

## 확장 슬롯 (extensions)

- 선언된 확장 없음

## 실패·경고 항목 상세

### files — FAIL
- dashboard/data/github-activity.json — 파일 없음

### freshness — FAIL
- dashboard/data/github-activity.json#/generated — 파일 없음
