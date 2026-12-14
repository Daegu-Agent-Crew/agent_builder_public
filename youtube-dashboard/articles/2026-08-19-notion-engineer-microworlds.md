# 에이전트가 올린 5만 5천 줄 PR — Notion 엔지니어가 말한 "진짜 병목은 리뷰가 아니다" — 영상 요약

## 메타데이터
- **영상 URL**: https://youtu.be/81EIe6h7mnw
- **채널**: AgentOS
- **화자**: Notion 재직 엔지니어 (영상 제목 기준, 자막상 이름 미표기 — 도입부에 한국어 진행 멘트 포함)
- **영상 길이**: 14:42
- **업로드**: 2026-08-04
- **요약 일자**: 2026-08-19
- **요약자**: OpenClaw 에이전트 (대구루)
- **자막 출처**: YouTube 영어 자동자막 (kome.ai 추출 — YouTube timedtext API IP 단위 429로 yt-dlp 직접 추출 불가)

## 핵심 메시지
> 에이전트 시대에 사람의 역할은 '정확성 검증'에서는 줄어들지만, '이해'에서는 줄어들지 않는다. 이유는 정확성이 아니라 **참여(understanding to participate)**다. 이해는 다음 아이디어의 원천이고, AI를 설명 도구·마이크로월드 생성기로 쓰면 예전보다 더 깊이 이해할 수 있다. 병목은 리뷰(검증)가 아니라 이해다.

## 주요 내용

### 1. 정확성 검증은 위임하고, 이해는 남는다
- 검증 루프를 잘 설계하면 사람의 correctness checking 역할은 계속 감소 — 화자도 이건 환영
- 그러나 "에이전트가 똑똑해지니 이해할 필요 없다, 루프에서 빠져라"는 논리 확장이 오류
- 더 깊은 이유: **understanding to participate** — 리뷰하며 얻은 이해가 다음 루프로 누적된다
- 머릿속에 풍부한 개념 구조가 있어야 빠르게 재조합하며 창의적 도약 가능 — "다음 아이디어를 내는 것"이 인간의 몫이며, 이는 더 나은 에이전트로 지워지지 않는다

### 2. explain-diff 스킬 — "최고의 설명"이란 무엇인가
- 생성적 질문: "팀을 1년 보내 이 코드 변경 하나를 설명하는 개인화 커리큘럼을 만든다면 어떤 모습일까?"
- 화자가 매일 쓰는 스킬 `explain-diff` → code explainer 문서 생성 (HTML/마크다운, Notion에 두면 팀 협업·댓글 가능)
- 문서 구조 4단계:
  1. **배경 먼저** — 무엇이 바뀌었는가가 아니라, 이 시스템이 어떻게 작동하는가 (게임 엔진, 좌표계, 하위 시스템)부터
  2. **커밋의 목표** — 잘 쓴 커밋 메시지보다 깊게. 코드를 보여주기 전에 본질과 예시로 essence 전달 (= 좋은 수학 교사의 방식)
  3. **인터랙티브 그림** — 예: 정원 게임의 바위를 드래그하며 좌표·Z-레이어 변화를 체험. Notion HTML 블록 신기능(강연 당일 출시)으로 페이지 내 시뮬레이션 삽입. 단 인터랙티비티는 남발하면 slop가 됨
  4. **Literate code diff** — 파일 목록 순서 나열이 아니라 산문으로, 올바른 순서에 맥락을 담아 파일별 설명
- 화자는 이 문서를 인쇄해 카페에서 읽는다 — IDE에 붙어 있던 개발자가 AI 덕분에 PR을 교과처럼 읽게 된 아이러니

### 3. 퀴즈 = 이해의 스피드 리귤레이터
- 문제 인식: "읽기는 어렵고 나는 게으르다" — 동료가 기초 질문을 했는데 답 못 해, 읽었다고 착각했음을 깨달은 경험
- 착안: Andy Matuschak의 "책은 작동하지 않는다(books don't work)" — Michael Nielsen과 함께 에세이에 간격 반복(spaced repetition) 퀴즈를 삽입한 실험
- 적용: code explainer 맨 아래에 중급 난이도 5문항 퀴즈 → **"내 에이전트가 쓴 코드에 대한 퀴즈를 통과하지 못하면 팀에 리뷰를 요청하지 않는다"** 는 규칙
- 의미: AI가 모든 것을 가속(speed up)하는 시대에 '이해의 속도'를 지키는 장치

### 4. Seymour Papert의 Mathland → 코드 마이크로월드
- Papert의 발상: 아이들은 프랑스에서 프랑스어를 배운다 — 그렇다면 수학을 직관적으로 배우는 'mathland'는 어디인가? Turtle 로봇의 요점은 로봇이 아니라 **아이가 변화한다는 것**
- 사례 1 — Prolog 인터프리터 학습: Claude가 만든 ephemeral 디버거 UI. 타임라인을 스크럽하며 인터프리터 내부 상태를 단계별 시각화, 타임라인에 자기 코멘트 기능. 버그를 고치는 것 이상으로 기계에 대한 감각(peripheral vision)을 얻음 — 에이전트에게 버그 수정을 맡기면 얻지 못하는 것
- 사례 2 — 개인 웹사이트 프레임워크 마이그레이션: 스크립트를 읽어도 감이 안 잡히자, "내가 직접 포팅하는 비디오게임"을 Claude가 제작 — 왼쪽 구사이트/오른쪽 신사이트, 실행 명령어 표시, 파일 트리 이동 과정이 보이며 next 버튼으로 진행 — 수동 작업의 이점을 고통 없이
- 교훈: 에이전트는 출하용 소프트웨어가 아니라 **이해를 위한 마이크로월드**를 짓는 도구다

### 5. Alan Kay로의 회귀 — 컴퓨팅의 원래 비전
- 50년 전 Alan Kay의 에세이 "A Personal Computer for Children of All Ages" — 게임을 플레이하며 코드를 고쳐 물리를 배우는 아이들의 그림. 컴퓨터의 요점은 컴퓨터가 아니라 인간을 레벨업하는 것
- 이후 컴퓨팅은 그 비전에서 잠시 detour했다는 지적
- "code is free" 시대 — ephemeral UI, 동적 시뮬레이션, 디버거, 플레이그라운드를 마음껏 만들 수 있다는 깨달음은 사실 **원래 목표였던 것**
- 결론 낙관론: 이해는 여전히 중요하며, 올바른 도구·마인드셋·창의성이 있으면 예전보다 덜 이해하는 게 아니라 **더 잘 이해할 수 있다**

## Daegu Agent Crew에 대한 인사이트
1. **AGENTS.md Reasoning Entry Protocol과 정확히 같은 방향** — "무엇을·어떤 기준으로·얼마나 깊이 볼지" 정하는 우리의 습관이 바로 understanding to participate의 실천. 자동화 가속에 밀려나지 않도록 유지
2. **explain-diff 패턴을 팀 PR 관행에 적용** — team-memory-kit PR에 (1) 배경 (2) 목표 (3) 예시 (4) literate diff (5) 이해 확인 질문 5개를 첨부하는 형식. 특히 리뷰어(회장님)가 "승인 전 이해 확인"으로 전환하면 병목 해소
3. **보고서형 산출물에 퀴즈/확인 질문 추가 실험** — CLE2/tm-collab 결과 보고에 5문항 검증 질의를 붙여, "읽은 척" 리스크를 차단하는 speed regulator 도입 가능
4. **마이크로월드 접근법** — election2663 수집 파이프라인, three-body-comic 제작 라인 등 복잡한 자동화를 "실행 상태를 스크럽하며 보는 ephemeral UI"로 시각화하면 유지보수 감각(peripheral vision) 확보에 유리
5. **우리 스킬 제작 후보** — explain-diff는 OpenClaw 스킬로 충분히 구현 가능 (diff + 코드 컨텍스트 → 구조화된 설명 문서 + 퀴즈). 스킬 워크숍 제안으로 검토 가치 있음

## 원문 발췌 (핵심 문장)
> "Your understanding of what's going on is the foundation for you having that next idea and being an active creative participant in a project."
> "I don't send code to others on my team to review unless I can pass the quiz about what my agents wrote."
> "Agents can write code to help us understand code where the point isn't building software to ship. It's building these little micro worlds for us."
