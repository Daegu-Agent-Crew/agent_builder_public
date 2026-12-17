# Moon Dev의 Skydive 트레이딩 실험과 제품 출시 - 영상 요약

- 영상: [openai launched unreal skydive ai, but can it trade?](https://www.youtube.com/watch?v=JhqE6xMyREY) (Moon Dev, 2026-12-15, 47:33)
- **채널**: Moon Dev
- 확인 자료: [영상 자막](https://www.withtranscript.ai/video/JhqE6xMyREY/transcript.md), [OpenAI 발표](https://openai.com/index/meet-skydive/), [OpenAI 사용 안내](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)
- 요약일: 2026-12-17

## 결론

Skydive는 이 영상에서 **거래 전략을 스스로 찾아 수익을 입증한 AI**가 아니라, 컴퓨터 화면을 보며 여러 AI·터미널·클라우드 GPU를 음성으로 조작하는 **실시간 작업 조정자**로 쓰였다. 실제로 확인된 ML 실험 3개는 모두 손실이었고, 유망해 보이는 두 신호는 표본·재현성이 부족해 신규 실거래 봇으로 배포되지 않았다. 따라서 영상의 제목은 검증된 수익 주장으로 해석하면 안 된다.

## 핵심 원리: 연속 지각·실시간 행동·사람의 개입

**말/타이핑 → 화면·음성 스트림 → GPT-6 계열 모델의 판단 → 마우스·키보드 조작 → 바뀐 화면을 즉시 다시 관찰**하는 반복 루프다. 기존 컴퓨터 사용 기능은 스크린샷을 요청·전송하고 조작한 뒤 다시 스크린샷을 받는 단계적 방식이었다. Skydive는 데스크톱 전체의 **실시간 영상 스트림**을 모델에 보내 동작 중에도 화면을 계속 보게 하고, 음성도 오디오 토큰 스트림으로 곧바로 전달한다. OpenAI는 이를 위해 추론 스택과 컴퓨터 연결 소프트웨어를 속도·실시간 제어 중심으로 다시 설계했다고 설명한다. 따라서 명령을 끝까지 기다렸다가 한 번에 실행하는 것이 아니라, 사용자가 말하는 중 첫 단계를 시작하고 중간 수정도 반영할 수 있다. [OpenAI 기술 설명](https://openai.com/index/meet-skydive/)

이 제품은 별도의 수익 예측 엔진이나 트레이딩 전용 모델이 아니다. **일반 앱 화면을 보는 컴퓨터 조작 계층**이므로 영상에서는 기존 Astra·Neon·터미널·Lambda Labs 위를 오가며 일을 위임·실행·관찰했다. 답변·그림·주석을 화면 위에 표시하고, 사용자는 마우스로 개입하거나 즉시 중단할 수 있다. 메시지 발신이나 영구 삭제 같은 일부 행위는 검토를 요청한다. [OpenAI 작동·안전 설명](https://openai.com/index/meet-skydive/)

속도의 원인은 화면/음성을 **연속적으로 입력**받고 모델–컴퓨터 간 왕복 지연을 줄인 데 있다. 다만 웹사이트 로딩·파일 업로드·외부 GPU 계산 자체가 빨라지는 것은 아니므로 영상에서 긴 업로드와 작업 복구가 병목으로 남았다. [OpenAI 한계 설명](https://openai.com/index/meet-skydive/)

## 영상의 주요 장면

1. **목표와 작업 방식** ([0:56](https://youtu.be/JhqE6xMyREY?t=56)–[9:53](https://youtu.be/JhqE6xMyREY?t=593)): Moon Dev는 운영 중인 봇들의 거래 기록과 지난 며칠간의 PDF 보고서를 읽고, Astra와 Neon에게 각각 세 가지 ML 모델과 대규모 진화 탐색 실험을 제안하게 한다. Skydive는 화면·앱·터미널을 오가며 Lambda Labs A100 실행과 결과 전달을 맡는다. 하루 수백 건의 수익성 있는 거래는 **목표**이지 영상에서 달성한 성과가 아니다.
2. **진행 상황과 마찰** ([15:43](https://youtu.be/JhqE6xMyREY?t=943)–[27:17](https://youtu.be/JhqE6xMyREY?t=1637)): 설정·승인 요청, 데이터 업로드와 전처리 대기, UI의 글자 겹침, 작업 세션 손실이 발생한다. 진행률 표시를 요구한 이유도 실행 상태를 파악하기 어려웠기 때문이다.
3. **실험 결과** ([30:15](https://youtu.be/JhqE6xMyREY?t=1815)): Astra 쪽 세 ML 모델은 모두 손실이었다. Refill +19bp/29건, breakout +5.3bp/26건은 연구 단서일 뿐이고, 전자는 5개 검증 구간 중 2개만 이겼다. 표본이 약해 신규 실거래 봇을 추가하지 않았다. 이 수치는 영상 속 설명이며 독립 재현은 확인되지 않았다.
4. **복구·최종 판정** ([40:42](https://youtu.be/JhqE6xMyREY?t=2442)–[47:08](https://youtu.be/JhqE6xMyREY?t=2828)): 발표자가 앱을 닫은 뒤 Skydive에 터미널·세션을 복구하게 하고, 다음 V11 실험 준비까지 간다. 그러나 화면 조작이 작업을 빠르게 끝냈다고 단정하지 않았고, 발표자는 수동 반복이 오히려 빨랐을 수 있다고 말한다. 최종적으로 유효한 수익 전략이나 재현 가능한 P&L 증거는 제시하지 않는다.

## 2026-12-17 기준 Skydive 소식과 팩트체크

- OpenAI는 **12월 14일 출시**를 발표했다. Skydive는 macOS용 ChatGPT 앱에서 화면을 보고 클릭·입력·앱 이동을 수행하고, 음성·텍스트 지시와 실행 중 수정이 가능하다. [공식 발표](https://openai.com/index/meet-skydive/)
- 현재 안내상 **macOS 26 이상**, Pro 100/200/500(EEA·영국·스위스 제외) 및 Business Premium 대상이다. Plus와 Business Standard에는 포함되지 않고, Windows는 향후 제공 예정이라고만 밝혔다. [사용 안내](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)
- OpenAI 자체 OSWorld 2.1 평가에서 기존 컴퓨터 사용 기능과 **정확도는 유사**, 과제 평균 시간은 약 **11분→2분**이라고 발표했다. 이는 특정 평가 결과이지 모든 실제 작업에서 5배 빠르다는 뜻은 아니다. [공식 발표](https://openai.com/index/meet-skydive/)
- 사용량은 ChatGPT Work·Codex와 공유한다. 안내상 Pro 100 기준 Skydive만 썼을 때 약 **주 5시간**이며, **백그라운드 청취도 사용량에 포함**된다. [공식 발표](https://openai.com/index/meet-skydive/), [사용 안내](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)
- OpenAI는 Skydive의 화면 영상·마이크 음성을 보관하거나 학습에 쓰지 않는다고 밝힌다. 안전 점검에서 문제가 감지되면 프롬프트 전사, 화면의 텍스트 요약, 작업 기록을 보관할 수 있다고도 명시했다. [공식 발표](https://openai.com/index/meet-skydive/)

## 우리 운영에 적용할 점

- 거래 관련 용도라면 Skydive는 **관찰·보고·도구 조정**에 먼저 쓰고, 실주문 판단은 별도 규칙·검증·명시적 승인으로 분리한다. UI 조작 성공과 전략 수익성은 다른 성과다.
- 실험 보고에는 실행 시간, 데이터 기간, 비용·슬리피지, 표본 수, 검증 구간, 실거래 배포 여부를 함께 적는다. 영상의 +bp 숫자만 떼어 성과로 보고하지 않는다.
- 오래 걸리는 작업에는 단계별 진행률과 재시작 후 복구 가능한 상태 기록을 둔다. 영상에서 반복된 막힘은 모델 성능보다 관측 가능성과 작업 지속성의 문제였다.
