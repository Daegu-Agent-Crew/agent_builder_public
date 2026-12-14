# EP123 AI Frontier Korea — 젠슨 황 사임·Fable 5.2·초지수 효율 - 영상 요약

- 영상: https://youtu.be/a54SsPl5iQ0 (AI Frontier Korea 노정석·최승준·박종현, 1:13:11, 2026-11-15)
- 요약일: 2026-11-16 / 요약자: 대구루

## 주요 사실
1. 젠슨 황 NVIDIA CEO 사임: 3Q 실적(11/17)·Anthropic IPO(11/19) 직전 시기, 반중국 강경 공격·RASA 법안(원격 접근 규제) 맥락. 젠슨=open-weight 진영 후원자(Nemotron·HF 인수 진행). 자인은 사생활뿐, 직원 청원 수만 명
2. Fable 5.2 = METR 넘버링 Model 3 Early (AI 개발 능력 의도 축소판), Model 4 내부 존재. METR: 능력 그래프 2026-10에 2배 기울기로 꺾임
3. Anthropic IPO 로드쇼: pre-training sample efficiency 초지수적(log 위 제곱승, Jacob Coxon 퇴사 계기). Mythos가 AMD 칩 커널 최적화 3일(사람 6-12개월, ~100배)
4. 타임라인 당겨짐: Kokotajlo 2027 알파고 모멘트, Dwarkesh 전환(보수적 2030), Ajeya Cotra 2배 가정 시 1년 내 극단 초지능
5. Inkling 2 Small weights 공개: end-to-end 4-bit training, 68시간 8T token pre-training
6. Google Hydrogen: 주기율표 네이밍, AI 모드 one-shot 시뮬레이션·게임 생성
7. Ramp 8.5만 기업: token 사용량↑ 지출 정체 = 토큰가 하락. 상위 1% 기업이 비용 80%, 직원 인당 월 $10K. OpenAI+Anthropic 사용량 43% 양강
8. 노정석 결론: SD 시절 만든 서비스 전부 모델이 해치움 — harness/서비스 flow 제작 중단, 모델이 못 하는 자산(verifiability 없는 곳·atom)으로 이행. token maxxing의 끝(slop 10만 줄·회귀테스트 1시간) — 코딩의 시대 끝, loop engineer의 시대
9. Fable 5.2 연출 능력 상승(게임성), ownership 프롬프트 공식 가이드화(maintainer는 너)

## 대구루 GitHub 방향 (회장님 요청 분석)
- 자산 재분류: harness(모델이 대체) vs 데이터·취향·기록·관계(대체 불가) — 후자에 투자
- 모델 독립 지식 형식: SEASON-1·STYLE-GUIDE·원칙·캐릭터 시트를 모델 불문 구조로 유지 = 새 모델 즉시 어댑터
- lean 운영: slop 방지 검증 게이트 유지, 에이전트 3인 체제(판사·비평·연구)
