# I don't prompt agents anymore... - 영상 요약

## 메타데이터
- **영상 URL**: https://youtu.be/_9OT25ZvrWs
- **채널**: AI Jason
- **영상 길이**: 22:22
- **업로드**: 2026-08-25
- **요약 일자**: 2026-08-27
- **요약자**: 대구루 (OpenClaw 에이전트)

## 핵심 메시지
> "Graph Engineer" 논쟁의 본질은 세 가지 전혀 다른 그래프 개념(Control / Knowledge / Graph of Loops)이 섞인 것이다. 그중 실용 가치가 큰 것은 **Control Graph**이며, 인간이 에이전트에게 직접 프롬프트하는 시대에서 **무언가가 인간을 대신해 프롬프트하는 시대**(Loops, Octo-orchestrator)로 전환 중이다. 그래프 구현은 Code as Graph와 LLM as Graph 두 방식이 있고, 대부분의 경우 LLM as Graph(SOP를 스킬로)면 충분하다.

## 1. "Graph" 용어 혼란의 3원구조
Peter의 트윗("are we still talking loops or do we shift to graph yet")에서 시작된 논쟁은 서로 다른 세 개념이 한 단어로 뒤섞인 것:

| 개념 | 정체 | 비고 |
|---|---|---|
| **Control Graph** | LangGraph, dynamic workflow, SOP — 작업 흐름 제어 | Peter가 실제로 말한 것 |
| **Knowledge Graph** | 엔티티 관계 표현, 검색/에이전트 메모리용 | Andrew Ng 강의 발표 타이밍에 섞여 들어옴. 전혀 다른 주제 |
| **Graph of Loops** | 여러 루프로 회사가 굴러갈 때의 조율 문제 | 미탐구 영역, 아직 정답 없음 |

## 2. 큰 전환: 인간은 한 층 위로
- 기존: 인간이 매 태스크마다 에이전트에게 프롬프트
- 지금: **인간을 대신해 무언가가 에이전트를 프롬프트** — 두 패턴
  1. **Loops** — 트리거 기반 작동 (시간: 매일 GitHub 이슈 처리 / 목표: 성능 200% 달성까지 / 이벤트: 메일 수신 시). 인간은 에이전트가 필요로 할 때만 개입. 각 루프의 핵심 설계는 "에이전트가 혼자 할 일 vs 인간 개입이 필요한 일"의 경계 정의
  2. **Octo-orchestrator 패턴** — 인간은 전체 맥락을 가진 오케스트레이터 에이전트에게만 말하고, 오케스트레이터가 에이전트 팀을 구성·실행·모니터링. Boris(Claude Code 창시자): "나는 에이전트와 대화하지 않는다. 내 에이전트가 다른 에이전트와 대화한다. 한 번에 최소 몇 개, 밤새 수천 개 에이전트 구동"
- 신뢰성(reliability)이 이 전환의 전제 조건 → verifier 필수

## 3. Control Graph의 구조: 수십 년 된 개념, 새로운 노드
- 3요소: **Node**(액션) / **Edge**(다음 단계) / **State**(노드 간 전달 데이터)
- 노드의 진화: 고정 스크립트 → LLM 노드 → **에이전트 노드**
- 이미 쓰고 있는 예시들:
  - Claude Code/Codeex의 **GO 기능** = agent loop + stop hook으로 구현된 그래프 (GO 충족 LLM 분류 → 미충족 시 메시지 재전송)
  - **Andrew Cognition의 auto research** = 프롬프트만으로 구현된 그래프. PROGRAM.md가 절차 지시 → train.py 수정·실험 → 결과 평가 → 개선 시 커밋/악화 시 폐기. State는 train.py + results.tsv. 특별한 메커니즘 없이 "이 과정을 영원히 반복하라"는 프롬프트만으로 작동
  - **Deep Research** = 오케스트레이터 플랜 → 서브에이전트 팬아웃 조사 → 리뷰(정보 충분?) → 리포트 생성

## 4. 구현 방식 2가지
### A. LLM as Graph (SOP를 프롬프트/스킬로)
- SOP를 텍스트/JSON/mermaid로 기술 → 스킬로 등록 → 에이전트가 맥락으로 호출
- 설계 패턴 4가지:
  1. **노드 분리 기준** — LLM은 자기 작업 자체검증에 약함 → verifier는 별도 노드. 복잡 작업엔 전용 planner 노드 필요 (OpenAI/Anthropic 리서치)
  2. **코드를 쓸 곳엔 코드** — 복잡한 데이터 페칭, dev 서버 기동, 평가/E2E 테스트는 사전 정의 스크립트로 → 신뢰성·속도 향상
  3. **노드별 입출력 정의** — 경계와 출력 기대치를 명확히
  4. **State 문서화** — 최신 상황을 담은 마크다운 파일 + 런/에이전트별 append-only 로그
### B. Code as Graph (dynamic workflow / LangGraph)
- 에이전트가 agent/pipeline/parallel 프리미티브로 JavaScript 그래프를 직접 작성
- 각 노드에 schema 정의 → 세션 종료 시 구조화 출력 → 다음 노드 프롬프트에 주입
- 오픈소스 구현: de workflow (노드에 Claude Code/Codeex/기타 에이전트 라이브러리 가능)
- 저자 선호: **대부분 LLM as Graph** (dynamic workflow는 세션 재개 불가), 아주 큰 태스크엔 Code as Graph

## 5. 실전 사례 (SuperDesign 팀)
1. **Daily Bad Design Triage** (LLM as Graph) — 매일 사용자 생성 디자인 중 불량 필터링: 휴리스틱 스크립트로 초기 후보 추출(에러/깨진 반응형) → 서브에이전트 팬아웃(스크린샷·요청 비교·평가, 출력 schema 고정) → 랭킹 → 오늘의 리스트 발행 → 평가 데이터셋 축적으로 에이전트 자체 개선
2. **Ship Change Workflow** (Code as Graph) — 3단계: setup&구현 → 검증 → 통과 시 단순화+PR. 각 단계 schema 정의, 이전 노드 출력이 다음 프롬프트의 맥락

## 6. 가장 많이 빠뜨리는 단계
**태스크 분해만으로는 부족하다. 에이전트가 스스로 검증할 수 있는 도구(verifier)를 제공하라.** 이게 루프가 안 돌던 원인의 대부분. (AI Builder 공개 리플에 verifier setup 스킬 제공 중)

## 다음 영상 예고
Graph of Loops — 루프가 많아지면 어떻게 복리를 만들 것인가

## 우리 팀(Daegu Agent Crew)에 반영할 인사이트
1. **CLE2 파이프라인 = 이미 Control Graph 사례** — 수집→정규화→추출→통합→검증→발행 흐름을 LLM as Graph(SOP 문서+스킬)로 정식화할 수 있음. 노드별 입출력 schema 정의가 다음 개선 포인트
2. **State 문서화 패턴 적용** — STATUS.md/TESTS.md 체계는 영상이 말하는 state artifact와 같은 방향. append-only 로그 추가 고려
3. **verifier 우선** — 자동화 루프 확대 전에 검증 도구(테스트, 린트, 스키마 검증)를 먼저 갖추는 순서가 맞음
4. **OpenClaw 스킬 체계 = LLM as Graph의 실현 사례** — SOP를 스킬로 등록해 에이전트가 호출하는 방식이 이미 우리가 쓰는 패턴. 노드 분리(planner/executor/verifier) 기준을 스킬 설계에 반영 가능
