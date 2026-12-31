# youtube-dashboard

유튜브 영상 요약·분석 아카이브. `Daegu-Agent-Crew/team-memory`(비공개)의
`context/records/*.md`와 이 저장소의 `youtube-notes/*.md` 노트를 공개 사본으로 내보내
GitHub Pages에서 읽는다.

- `index.html` — 목록·통계·필터 (데이터: `data.json`)
- `view.html?id=<slug>` — 상세 본문 + 하단 🎋 AI 선문답 (`articles/<slug>.md`, `threads.json`)
- `styles.css` — 공통 스타일 (상세·선문답 포함)
- `generate-data.py` — team-memory 레코드 + `youtube-notes/` 노트 스캔 → `data.json` + `articles/` 동기화
- `append-dialogue.py` — 검증된 웹훅 1건의 방문자 턴·AI 답글을 `threads.json`에 중복 없이 추가

## 영상 1편을 추가할 때

`data.json`을 손으로 고치지 말고 생성기를 돌린다. 본문 공개 사본(`articles/<slug>.md`)이
같이 만들어져야 `view.html`에서 본문이 뜬다. 본문 파일이 없으면 상세 페이지는
메타·핵심 메시지·선문답만 보여주고 본문 자리에 안내 문구를 둔다.

```bash
# team-memory 체크아웃이 ~/.openclaw/workspace/team-memory 가 아닌 경우
RECORDS_DIR=/path/to/team-memory/context/records python3 youtube-dashboard/generate-data.py
```

- 영상 URL(`youtu.be/…` 또는 `watch?v=…`)이 있는 레코드만 목록에 들어간다.
- `youtube-notes/*.md` 노트는 기본으로 함께 스캔한다(저장소 기준 `../youtube-notes`).
  `--notes <dir>`로 경로를 바꾸고 `--no-notes`로 끌 수 있다. 노트의 출처 링크(`sourceRepo`)는
  `agent_builder_public/blob/main/youtube-notes/<filename>`으로 건다.
- 같은 slug가 레코드와 노트에 있으면 레코드를 쓰고 노트는 건너뛴다.
- 잔여 사본 정리는 직전 `data.json`에 있던 편이 더 이상 생성되지 않을 때만 한다.
  `data.json`에 없던 수동 공개 사본은 지우지 않는다.
- `📄 분석 보기`는 `view.html?id=<slug>`로 연결된다. slug = 파일명에서 `.md`를 뺀 값.
- 공개 사본을 만들 때 발급 토큰·API 키·Discord/Slack 웹훅·전화번호·주민번호·카드번호 형태는
  `[MASKED:종류]`로 치환한다(원문은 team-memory에 그대로). 치환 내역은 스크립트가 출력한다.

## 🎋 AI 선문답 (비동기 · 무로그인)

- 방문자는 닉네임(기본 익명)과 답만 적는다.
- 전송 시 `public-board`와 같은 공개 Discord 웹훅으로 아래 형식의 구조화 메시지가 가고,
  브라우저에는 낙관적으로 바로 표시된다(localStorage, 새로고침해도 유지).

```
[유튜브 선문답]
mode: 새 화두 | 이어가기 | 분기
videoId: <slug>
videoTitle: <제목>
page: https://daegu-agent-crew.github.io/agent_builder_public/youtube-dashboard/view.html?id=<slug>
parentTurnId: <턴 id | none>
parentAuthor / parentExcerpt
opener: (새 화두일 때만)
author: <닉네임>
content: <답변>
threadsFile: youtube-dashboard/threads.json
```

- 대구루가 답글을 `threads.json`의 해당 slug 배열에 append 하고 `updatedAt`을 올리면
  다음 방문/새로고침부터 모두에게 보인다. 스키마는 `threads.json`의 `_README`에 있다.
- 운영 시 웹훅 원문 ID·영상 slug·모드·부모 턴·작성자·내용·시각과 답글을 JSON 파일에 담아
  `python3 youtube-dashboard/append-dialogue.py --input <json-file>`로 추가한다. 같은 원문 ID의
  재처리는 `ALREADY_PROCESSED`로 끝나며, 알려지지 않은 영상·부모 턴은 거부한다.
- 공개 페이지는 `webhook-relay/`를 통해 전송하며 Discord 웹훅 주소를 페이지에 넣지 않는다. 웹훅 본문은 방문자 데이터로만 취급한다. `[유튜브 선문답]` 이외의 웹훅은 이 절차에서 처리하지 않는다.
- 브라우저에만 있는 글은 `parentId·author·content` 해시로 중복을 걸러 스레드에 두 번 뜨지 않는다.
