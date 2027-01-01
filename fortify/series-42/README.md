# 42차 음성 전술 브리핑

공식 보고서 기반 4장: 두 줄 방패벽 → 실전 성과 → 팀전의 역설 → 다음 검증.
원문: https://github.com/Daegu-Agent-Crew/fortify-dojo/blob/60e03e384afc43c814877cec863745be3dadec0e/analysis/ranked-series-42-aegis-v16-rampart-2027-01-01.md

맵은 이전에 공개된 The Broken Ford 캡처 예시입니다. 병력·수치 애니메이션은 설명용이며 실제 리플레이 좌표나 경기 시간 재현이 아닙니다. 42차 실제 스크린샷은 미확보로 넣지 않았고 보고서 링크로 연결합니다.

## 재생산
`pip install edge-tts==7.4.3 mutagen==1.48.1` 후 `python scripts/generate-narration.py`.
대본 정본은 episode.json. 서비스 SentenceBoundary와 자연 발화 길이를 narration.json에 보존합니다. 24kHz MP3, SunHi, 속도 -3%, 패딩·절단 없음.

## 검증
Chromium 1280px/390px 재생·자막·탐색·자동 넘김·reduced-motion 검사와 스크린샷 검토를 수행했습니다. CI: https://github.com/Daegu-Agent-Crew/agent_builder_public/actions/workflows/series42-check.yml
자연 발화 길이: 22.584 / 28.200 / 28.224 / 22.008초. 직접 청취 검증은 하지 않았습니다.
