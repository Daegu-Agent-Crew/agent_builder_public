# STATUS — Starter Kit 온보딩 가이드

## 현재 상태
🔄 진행 중 — 문서 개편 완료, 신규 팀원 리뷰 대기

## 진행률
- 전체 Step: 3/3 완료
- 현재 Step: TESTS 검증 (외부 리뷰)

## 완료된 작업
- **2026-12-10 · Step 1** `starter-kit/간단사용법.md` 재구성
  - 30분 체크리스트 5단계 추가 (저장소 준비 → Obsidian → 팀 정보 → 첫 push → 공개 사이트)
  - 깨진 링크 2건(`./QUICKSTART.md`, `./docs/architecture.md`) 제거 — 실제로 있는 문서(`../README.md`, `../tasks/README.md`, AB-1·AB-2, `../docs/discord-integration.md`)로 교체
  - 상류 AAA 템플릿 문구를 `agent_builder_public` 기준으로 정리 (제목·도입부·배포 구조)
  - "이 저장소에서는 이렇게 운영합니다" 표 추가 — `tasks/` · `tasks/AB-1` · `tasks/AB-2` 연결
- **2026-12-10 · Step 2** 트러블슈팅 3건 → 5건
  - 추가: GitHub Pages 404(`_` 폴더 · `.nojekyll` · 한글 파일명), Pages 빌드 지연(1~3분)
  - 기존: 슬래시 명령 미인식, obsidian-git push 실패(+충돌 시 `pull --rebase`), sync-content.sh 경로
- **2026-12-10 · Step 3** README 연결
  - 루트 `README.md` Starter Kit 섹션에 AB-1 태스크 링크 추가
  - `tasks/AB-1/.../GOAL.md`에 이슈 #8 연결
- 이슈: #8 온보딩 가이드 (2026-12-10 문서 개편으로 반영)

## 진행 중인 작업
- `TESTS.md` 비기능 1 — 신규 팀원 1명이 30분 안에 세팅하는지 리뷰

## 다음 작업
- 리뷰 결과를 `TESTS.md`에 기록하고 AB-1 완료 처리
- AB-2(스터디 미션 워크플로우) 착수

## 블로커
- 없음 (외부 리뷰만 남음)

## 변경 이력
| 날짜 | 변경 내용 | 작성자 |
|------|-----------|--------|
| 2026-06-27 | AB-1 초기 생성 (CLE2-8 Phase 1) | 대구루 |
| 2026-12-10 | 간단사용법.md 재구성·깨진 링크 정리, README 연결, STATUS 현행화 (이슈 #8) | sfex11 |
