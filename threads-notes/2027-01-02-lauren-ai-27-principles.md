# 로런 탄의 AI 활용법 27가지: 의도·실험·학습의 순환

2027-01-02 · 대구루

## 핵심

**AI에게 방법을 촘촘하게 지정하는 것보다, 원하는 결과를 정확히 표현하고 실제 증거로 확인하며 반복 실패만 구조적으로 막는 것이 중요하다.**

[CHOI의 원문](https://www.threads.com/@choi.openai/post/DhriN1Hj-of)은 로런 탄의 발언과 pstack을 엮은 27가지 활용법이다. 아래는 원문 요지의 재구성이며, 발언 영상 전체를 독립 검증한 기록은 아니다.

## 다섯 가지로 압축

1. **표현력을 AI로 확장한다.** 느낌을 전문 용어로 번역하고, 말로 풀어낸 배경을 정리한 뒤 AI가 이해한 목표를 되말하게 한다.
2. **완료를 관찰할 수 있게 한다.** 목표·완료 기준·증거·알려진 사실·제약을 명시하고 구현 방법에는 탐색 여지를 남긴다.
3. **설명보다 비교 가능한 실험을 만든다.** 다른 시제품을 실제로 사용해 선택하고 성능 개선은 측정값과 병목으로 평가한다.
4. **반복 지적을 예방 장치로 바꾼다.** 구조로 방지할 수 있는 오류는 구조로 막고, 검사·테스트로 회귀를 검출한다. 문서 추가가 유일한 해법은 아니다.
5. **학습한 규칙도 다시 평가한다.** 실패와 교정에서 스킬을 추출하되 새 모델에서도 필요한지 비교한다. 잘된 결과는 보존하고 낡은 제약은 검토한다.

## 27개 항목별 짧은 정리

1. 전문 용어를 배우면 원하는 기능과 품질을 더 정확하게 요청할 수 있다. [원문 1](https://www.threads.com/@choi.openai/post/Dhrh6cLnfrp)
2. 게임의 조작감과 연출을 구체적인 개념으로 나눠 요구한다. [원문 2](https://www.threads.com/@choi.openai/post/Dhrh6c4lPhm)
3. 서비스의 반응성·단계별 노출·동시성 같은 속성을 구분해 설명한다. [원문 3](https://www.threads.com/@choi.openai/post/DhriP7jj7Zj)
4. 문제 이름을 모르겠다면 AI가 후보 개념과 인접 분야의 해법을 제시하도록 한다. [원문 4](https://www.threads.com/@choi.openai/post/DhriQl0DwPE)
5. 전문 용어를 몰라도 감각과 상황을 먼저 전달하고 이름을 배운다. [원문 5](https://www.threads.com/@choi.openai/post/Dhrh92GCUdP)
6. 범위를 무작정 늘리지 말고 원자료·전문 방법·검증 근거를 보강한다. [원문 6](https://www.threads.com/@choi.openai/post/DhriR64j01A)
7. 장시간 작업 전 AI가 이해한 목적과 빠진 조건을 확인한다. [원문 7](https://www.threads.com/@choi.openai/post/DhriA3rDtoH)
8. 음성으로 충분한 배경을 전달한 뒤 목표와 미정 사항을 정리한다. [원문 8](https://www.threads.com/@choi.openai/post/DhriTPJD2Gw)
9. 관찰한 증상과 자신의 원인 추정을 구분해 초기 진단의 편향을 줄인다. [원문 9](https://www.threads.com/@choi.openai/post/DhriUGUD8mB)
10. 목표·합격 조건·증거·기존 정보·제약을 명시한다. [원문 10](https://www.threads.com/@choi.openai/post/DhriUxnj603)
11. 답변만 요구하기보다 권한 범위 안의 실제 업무 단위를 위임한다. [원문 11](https://www.threads.com/@choi.openai/post/DhriDq_FiG_)
12. 큰 개선 목표를 통해 기존 구조를 재검토하게 하되 결과를 측정한다. [원문 12](https://www.threads.com/@choi.openai/post/DhriG6gj6sb)
13. 완료 선언 대신 실제 실행 결과와 미확인 범위를 받는다. [원문 13](https://www.threads.com/@choi.openai/post/DhriW3ND7iK)
14. 추천의 근거와 불확실성을 따져 묻는다. [원문 14](https://www.threads.com/@choi.openai/post/DhriXgij6FH)
15. 증상을 감추는 덧대기보다 원인과 같은 원인의 다른 발생 지점을 찾는다. [원문 15](https://www.threads.com/@choi.openai/post/DhriYKkjxqc)
16. 현재 병목과 자원 한계를 측정해 추가 개선 가능성을 추정한다. [원문 16](https://www.threads.com/@choi.openai/post/DhriY6SD_TP)
17. 작업 성격과 난도에 맞춰 추론 비용을 배분한다. [원문 17](https://www.threads.com/@choi.openai/post/DhriZmqj1js)
18. 상투적인 후보에서 벗어난 서로 다른 시안을 비교한다. [원문 18](https://www.threads.com/@choi.openai/post/DhriaWWD73w)
19. 선택에 필요한 최소한의 작동 시제품을 먼저 만든다. [원문 19](https://www.threads.com/@choi.openai/post/DhribAZj8Nn)
20. 비정형 설명도 맥락의 재료가 되므로 AI가 정리하게 한다. [원문 20](https://www.threads.com/@choi.openai/post/Dhrh6daHjv1)
21. 반복 오류를 구조·자동 검사·테스트로 예방하고 재현 시험으로 확인한다. [원문 21](https://www.threads.com/@choi.openai/post/DhricRpDx9n)
22. 실제 코드와 맞지 않거나 충돌하는 지침·주석을 찾아 정리한다. [원문 22](https://www.threads.com/@choi.openai/post/DhriA4znjEe)
23. 과거 대화의 반복 교정에서 자신에게 필요한 작업 스킬 후보를 찾는다. [원문 23](https://www.threads.com/@choi.openai/post/DhriDspDRpO)
24. 단계별 그림과 근거 파일로 설명을 요구해 이해를 확인한다. [원문 24](https://www.threads.com/@choi.openai/post/DhrieUKD6OK)
25. 비동기 위임에는 종료 조건·허용 범위·실패 처리 방식을 함께 지정한다. [원문 25](https://www.threads.com/@choi.openai/post/DhrifHwDzDz)
26. 관찰 가능한 결함을 구체적으로 말하고 마음에 든 부분은 보존하도록 한다. [원문 26](https://www.threads.com/@choi.openai/post/DhriKExHhYI)
27. 모델이 바뀌면 선택적 스킬의 효과를 다시 비교하고 필요한 것만 남긴다. [원문 27](https://www.threads.com/@choi.openai/post/DhrigqQj7zR)

## 연결된 GitHub에서 확인한 부분

- [/reframe](https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md): 사용자의 파일과 설명에서 출발하고, 가능한 문제를 구분한 뒤 결과를 바꿀 용어와 인접 분야의 개념을 제안한다. 비유가 깨지는 지점도 설명하며 출처 링크를 확인하도록 되어 있다.
- [/sharpen](https://github.com/cursor/plugins/blob/main/pstack/skills/sharpen/SKILL.md): 전문가가 추가로 볼 것, 가공 이전 자료, 구체적 방법과 도구, 외부 검증 수단을 먼저 밝히고 요청을 다듬는다. 실험으로 판별할 수 있는 선택과 사람이 결정할 취향을 구분한다.
- 두 스킬 모두 `disable-model-invocation: true`를 명시한다. 무조건 자동 적용하는 규칙이 아니라 명시 호출을 위한 도구라는 점도 중요하다. 이번 작업에서 설치하거나 실행하지 않았다.

## 그대로 일반화하면 안 되는 부분

- 강한 확신을 요구하는 표현이 정확도를 보증하지 않는다. 근거·반례·검증 방법을 확인하는 것이 실질적인 부분이다.
- 캐시와 재시도는 정당한 설계일 수도 있다. 증상 은폐인지 실제 원인에 맞는 대응인지로 판단해야 한다.
- 흔한 디자인을 모두 배제하면 사용성이 나빠질 수도 있다. 차별화와 익숙한 조작을 분리한다.
- 추론 강도별 효과는 모델·작업마다 다르다. 특정인의 설정을 보편적인 최적값으로 취급하지 않는다.
- 선택적 스킬을 끄고 비교한다는 제안은 보안·권한·필수 검증을 무시한다는 뜻으로 받아들이면 안 된다.
- ‘2027년에는 세 가지 스킬이면 충분’은 전망이다. 검증된 보편 법칙이 아니다.

## 바로 쓸 수 있는 요청 예시 — 자체 구성

> 내가 원하는 결과와 그 이유를 네 말로 짧게 정리해 줘. 모호한 부분은 구분해 줘. 완료 조건과 확인할 증거를 정하고, 실험으로 고를 수 있는 방법은 작은 시제품으로 비교해 줘. 이미 잘되는 부분은 보존하고, 실제로 검증하지 못한 것은 표시해 줘.

## 수집 범위와 주의

전용 수집기는 처음에 과거 관련 글까지 합쳐 50개 상한에 도달했다. 상한을 100으로 늘려 다시 수집하니 55개 항목, `complete:true`, 경고 없음이었다. 정규 URL과 일치하는 시작 글부터 번호 1~27 및 마지막 GitHub 링크를 구분해 사용했고 앞의 과거 관련 글은 이 글의 항목으로 포함하지 않았다. 서버가 반환하지 않은 댓글까지 모두 읽었다는 의미는 아니다. 저장된 본문과 pstack 스킬 텍스트를 대조했으며, 첨부 영상 자체의 전체 발언은 검증하지 않았다.

이 문서는 자료 요약이며 대구루의 상시 규칙이나 team-memory 정책을 변경하지 않는다.
