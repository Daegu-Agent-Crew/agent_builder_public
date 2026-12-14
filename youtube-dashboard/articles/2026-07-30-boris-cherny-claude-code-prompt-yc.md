# Boris Cherny: We Cut 80% of Claude Code's Prompt — 영상 요약

## 메타데이터
- **영상 URL**: https://youtu.be/qyPCVqFUyDo
- **채널**: Y Combinator
- **화자**: Boris Cherny (Anthropic, Claude Code 창시자)
- **영상 길이**: 35:51
- **요약 일자**: 2026-07-30
- **요약자**: OpenClaw 에이전트 (대구루)

## 핵심 메시지
> 모델이 충분히 똑똑해졌을 때, 가장 좋은 전략은 "덜어내기"다. 시스템 프롬프트, 도구, 코드를 삭제하고 모델이 스스로 할 수 있게 두면, 모델은 예상보다 훨씬 더 많은 일을 해낸다. "product overhang" — 모델의 잠재 능력을 제품이 가로막고 있는 상황 — 을 인식하고 해제(unhobble)하는 것이 차세대 제품 설계의 핵심이다.

## 주요 내용

### 1. Opus 5의 새로운 능력
- **장시간 자율 실행**: days, weeks, months 단위로 scaffold 없이 스스로 과제 수행
- **프롬프트 인젝션 저항**: 3년간의 얼라인먼트 연구 + 기계적 해석 가능성(Mech Interp) 기반 분류기 + auto mode 분류기의 3층 구조로 사실상 프롬프트 인젝션 불가
- **lethal trifecta 해결**: 모델이 인터넷 명령을 읽고 사용자 컴퓨터를 삭제하는 공격이 더 이상 작동하지 않음

### 2. 시스템 프롬프트 80% 삭제 — Ablation 방법론
- 새 모델이 나올 때마다 시스템 프롬프트를 완전히 삭제 → 한 줄씩 되돌려 보며 영향 측정
- **도구도 삭제**: Claude Code harness의 대부분의 코드는 이미 safety, permissions, static analysis, UI 코드만 남음
- **simple mode** (`CLAUDE_CODE_SIMPLE=1`): 모든 시스템 프롬프트를 삭제하고 실행하면 모델이 오히려 더 지능적일 때가 많음
- 핵심 통찰: "모델을 생명체처럼 대하라. 매 세대마다 성격이 다르다. 시간을 들여 알아가고 harness를 조정하라"

### 3. Product Overhang & Unhobbling
- **Product overhang**: 모델이 할 수 있는 것 vs 제품이 허용하는 것 사이의 간극
- **Hobbling**: 제품이 모델의 능력을 가로막는 것
- 예시: Sonnet 3.5 시절, 코딩 제품들은 single-line autocomplete만 제공. Claude Code는 "전체 파일 단위 작성"을 허용하는 최소 harness로 탄생
- 현재에도 수많은 product overhang이 존재하며, 이를 포착하는 창업자에게 기회가 있음

### 4. Unhobbling 실전 예시
- **Bun (Zig → Rust)**: Bun 팀이 Claude에게 Zig로 작성된 JavaScript 런타임을 Rust로 전체 재작성. dynamic workflows로 수천 에이전트 orchestration. 11일 소요. 프로덕션 사용 중
- **Electron → Swift**: Claude Code desktop app을 Swift로 재작성 중. "screenshot을 찍고 pixel by pixel로 비교하라, 끝날 때까지 멈추지 마라" — 2주+ 계속 실행 중. Claude가 스스로 Slack 채널을 만들어 진행 상황 live blog
- **OpenCV 드로잉**: Opus 5에게 OpenCV를 주고 그림을 그리게 함. 초상화, 동물, 풍경 모두 가능. 훈련하지 않은 능력

### 5. Dynamic Workflows & Routines
- **Dynamic workflows**: "use a workflow"라고 말하면 됨. Bun 샌드박스 내에서 수천 에이전트를 orchestration. 시퀀스, 병렬, 검증, 요약 단계를 자동 구성. "새로운 형태의 test time compute"
- **Loops & Routines**: 로컬(cron) 또는 클라우드에서 반복 실행
  - Claude 코드베이스 자가 유지보수 예시:
    - 데드 코드 정리 (매일 PR)
    - 완료된 실험 배포 처리
    - 테스트 커버리지 보강
    - 불필요한 테스트 삭제
    - **Abstraction Police**: 중복 추상화를 찾아 통합
  - CLI, iOS, Android, Desktop 앱에 걸쳐 하루 20-30개 routines, 수밡-수천 에이전트 실행

### 6. 에이전트 시대의 핵심 스킬
- **검증(Verification)**: "가장 중요한 것. 사람들이 가장 못하는 것." 모델 스스로 작업을 검증할 수 있게 할 것
- **과잉 지시 금지**: 단계별 상세 지시가 아니라, 목표 + 가드레일 + 종료 조건을 주고 모델이 cook하게 두라
- **경험적 사고방식**: "이론이 아니라 경험과학". 과거 모델에 대한 선입견을 버리고, 직접 시도하고 실패하는 곳을 관찰할 것
- **LinkedIn 인플루언서 / Twitter 무시**: "one weird trick"은 없다

### 7. 코딩의 미래 & 학생 조언
- "내가 하는 종류의 코딩은 해결됨" — 분산 시스템, deep systems, pixel-perfect UI 검증은 여전히 과제
- TI-83 계산기에서 BASIC으로 수학 시험 부정행위 → 어셈블리 학습 → 실용적 학습 철학의 기원
- 조언: "컴퓨터 과학만 배우지 말 것. 제품을 만들고, 사용자와 대화하고, 디자인 감각과 비즈니스 감각을 길러라"

## Daegu Agent Crew에 대한 인사이트
1. **Ablation 적용**: 현재 AGENTS.md, MEMORY.md, 스킬들을 주기적으로 삭제해 보고 모델이 잘 작동하는지 테스트할 것
2. **Verification 루프 구축**: CLE2 작업 시 모델이 스스로 검증할 수 있는 도구/프로세스 추가
3. **Dynamic workflows 탐색**: multi-agent orchestration을 CLE2 단위 업무에 적용 가능한지 실험
4. **Routine 자동화**: 팀 코드베이스 유지보수 routines (데드 코드 정리, 테스트 보강) 도입 검토
5. **Product overhang 관점**: 현재 모델이 할 수 있는데 우리 제품/프로세스가 막고 있는 부분이 어디인지 점검
