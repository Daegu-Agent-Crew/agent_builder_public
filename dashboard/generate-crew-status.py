#!/usr/bin/env python3
"""crew-status.json 생성기 — Daegu-Agent-Crew 공개 활동 피드를 한 장으로 정리한다.

입력(저장소 안에 이미 있는 공개 데이터):
  dashboard/data/github-activity.json
  dashboard/data/dashboard.json

출력:
  dashboard/data/crew-status.json

외부 라이브러리 없이 Python 3 표준 라이브러리만 사용한다.
에이전트 묶음·커밋 메시지 정제 기준은 mini-apps/crew-team-board/app.py 와 같다.

사용법:
  python3 dashboard/generate-crew-status.py           # crew-status.json 생성/갱신
  python3 dashboard/generate-crew-status.py --check   # 생성 결과와 커밋된 파일이 맞는지 검증 (PR CI용)
"""

import argparse
import json
import os
import re
import sys
from datetime import datetime, timedelta, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(HERE, "data")
ACTIVITY_PATH = os.path.join(DATA_DIR, "github-activity.json")
DASHBOARD_PATH = os.path.join(DATA_DIR, "dashboard.json")
OUTPUT_PATH = os.path.join(DATA_DIR, "crew-status.json")

KST = timezone(timedelta(hours=9))
WINDOW_HOURS = 24
TIMELINE_LIMIT = 8


# ---------------------------------------------------------------------------
# 에이전트(활동 주체) 정의와 별칭
# ---------------------------------------------------------------------------

AGENT_SPECS = [
    {"id": "daeguru", "name": "대구루", "role": "크루 AI 리더"},
    {"id": "laika", "name": "라이카", "role": "아레나·스토리 리포터"},
    {"id": "lenovo", "name": "레노버", "role": "뉴스·자동화 에이전트"},
    {"id": "gemini", "name": "Gemini", "role": "점검·개발 에이전트"},
    {"id": "sfex11", "name": "회장님", "role": "sfex11 · 크루 운영"},
    {"id": "renover", "name": "Renover", "role": "뉴스 수집·그림책"},
    {"id": "arena-bot", "name": "아레나 봇", "role": "경기 기록 자동화"},
    {"id": "crew-bot", "name": "크루 봇", "role": "저장소 자동화 계정"},
]

# 작성자 별칭 → 에이전트 ID (소문자 비교).
# Renover 와 레노버는 별개 ID로 둔다. 필요하면 "renover" 항목을 "lenovo" 목록으로
# 옮기기만 하면 두 주체가 하나로 합쳐진다.
ALIASES = {
    "daeguru": ["daeguru", "대구루", "대구루 (ai)"],
    "laika": ["laika"],
    "lenovo": ["lenovo", "lenovo1", "레노버"],
    "gemini": ["gemini", "gemini-cli", "제미나이"],
    "sfex11": ["sfex11"],
    "renover": ["renover"],
    "arena-bot": ["arena-bot"],
    "crew-bot": ["daegu-agent-crew bot"],
}

ALIAS_TO_ID = {}
for _agent_id, _aliases in ALIASES.items():
    for _alias in _aliases:
        ALIAS_TO_ID[_alias.lower()] = _agent_id

SPEC_BY_ID = {s["id"]: s for s in AGENT_SPECS}

# 공개 커밋이 없어도 늘 보여 줄 핵심 주체 (app.py 와 동일)
ALWAYS_SHOW = ["daeguru", "laika", "lenovo", "gemini", "sfex11", "renover", "arena-bot", "crew-bot"]

STATE_LABELS = {"active": "활발", "idle": "대기", "check": "확인 필요"}


# ---------------------------------------------------------------------------
# 시간 / 문자열 유틸
# ---------------------------------------------------------------------------


def parse_iso(value):
    if not value or not isinstance(value, str):
        return None
    s = value.strip()
    if s.endswith("Z"):
        s = s[:-1] + "+00:00"
    try:
        dt = datetime.fromisoformat(s)
    except ValueError:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def to_iso(dt):
    if dt is None:
        return None
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def kst_label(dt):
    if dt is None:
        return None
    return dt.astimezone(KST).strftime("%Y-%m-%d %H:%M KST")


EMOJI_RE = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u200D\u2B00-\u2BFF\u2139]")
CONV_RE = re.compile(
    r"^(feat|fix|docs|chore|data|refactor|test|style|build|ci|perf|log|lesson|finding|release)(?:\(([^)]+)\))?!?:\s*",
    re.I,
)

# 자주 보이는 메시지를 자연어로 바꾸는 규칙 (순서대로 첫 일치 적용)
PHRASE_RULES = [
    (r"^auto[- ]?refresh\b.*", lambda m: "대시보드 활동 데이터 자동 갱신"),
    (r"^refresh dashboard.*", lambda m: "대시보드·활동 데이터 갱신"),
    (r"^publish three[- ]body daily episode 0*(\d+)", lambda m: f"삼체 데일리 {int(m.group(1))}화 발행"),
    (r"^three[- ]body daily episode 0*(\d+)", lambda m: f"삼체 데일리 {int(m.group(1))}화"),
    (r"^prepare episode 0*(\d+) script", lambda m: f"삼체 데일리 {int(m.group(1))}화 대본 준비"),
    (r"^archive episode 0*(\d+) and 0*(\d+) scripts", lambda m: f"삼체 데일리 {int(m.group(1))}·{int(m.group(2))}화 대본 보관"),
    (r"^삼체 데일리 #0*(\d+)\s*(.+)$", lambda m: f"삼체 데일리 {int(m.group(1))}화 — {m.group(2)}"),
    (r"^뉴스 수집 \((\d+)건\)", lambda m: f"뉴스 수집 {m.group(1)}건"),
    (r"^rebuild paper comic as a middle[- ]school story", lambda m: "논문 만화를 중학생용 이야기로 다시 만들기"),
    (r"^rotate daily paper comic cast from future news", lambda m: "매일 갱신 출연진을 논문 만화에 적용"),
    (r"^add (.+)$", lambda m: f"{m.group(1)} 추가"),
    (r"^document (.+)$", lambda m: f"{m.group(1)} 문서화"),
    (r"^bind to (.+)$", lambda m: f"{m.group(1)} 연결"),
    (r"^register source repos: (.+)$", lambda m: f"원본 저장소 등록: {m.group(1)}"),
    (r"^record (.+)$", lambda m: f"{m.group(1)} 기록"),
]


def clean_message(raw):
    """커밋/PR 제목을 카드에 바로 읽히는 짧은 한국어 문장으로 정리한다."""
    s = (raw or "").strip()
    if not s:
        return ""
    s = s.splitlines()[0].strip()
    m = CONV_RE.match(s)
    prefix = ""
    if m:
        prefix = (m.group(1) or "").lower()
        s = s[m.end():].strip()
    s = EMOJI_RE.sub("", s).strip()
    s = re.sub(r"^[:\-–—•·]+\s*", "", s)
    s = re.sub(r"^\d{4}-\d{2}-\d{2}[:\s]+", "", s)
    s = re.sub(r"^\d{1,2}-\d{1,2}[:\s]+", "", s)
    s = re.sub(r"\s*\(#\d+\)\s*$", "", s)
    s = re.sub(r"\b20\d{2}-(\d{2})-(\d{2})\b", lambda mm: f"{int(mm.group(1))}-{int(mm.group(2))}", s)
    s = s.strip()

    for pattern, repl in PHRASE_RULES:
        mm = re.match(pattern, s, flags=re.I)
        if mm:
            s = repl(mm)
            break

    if prefix == "lesson":
        s = f"교훈 기록: {s}"
    elif prefix == "finding":
        s = f"발견: {s}"
    elif prefix == "log":
        s = f"관측 기록: {s}"
    elif prefix == "data" and "경기" in s:
        s = f"경기 기록: {s}"
    elif prefix == "fix":
        s = f"수정: {s}"

    s = re.sub(r"\s+", " ", s).strip()
    return s or (raw or "").strip()[:120]


# ---------------------------------------------------------------------------
# 데이터 정리
# ---------------------------------------------------------------------------


def collect_items(activity):
    """activity_feed 와 repos[].recent_commits/recent_prs 를 합쳐 중복을 제거한다."""
    by_key = {}
    feed = activity.get("activity_feed")
    if not isinstance(feed, list):
        feed = []

    def add(type_, repo_short, repo_slug, author, message, date_raw, url, number=None, state=None, sha=None):
        dt = parse_iso(date_raw)
        if dt is None:
            return
        repo_slug = repo_slug or ""
        if type_ == "pr":
            key = ("pr", repo_slug, number) if number is not None else ("pr", url or message)
        elif type_ == "issue":
            key = ("issue", repo_slug, number) if number is not None else ("issue", url or message)
        elif sha:
            key = ("commit", repo_slug, str(sha)[:7])
        elif url:
            key = ("commit", url)
        else:
            key = ("commit", repo_slug, message[:80], date_raw)
        if key in by_key:
            if url and not by_key[key].get("url"):
                by_key[key]["url"] = url
            return
        author_key = (author or "").strip().lower()
        by_key[key] = {
            "type": type_,
            "repo": (repo_short or "").strip(),
            "repo_slug": repo_slug,
            "author_raw": (author or "").strip(),
            "author_id": ALIAS_TO_ID.get(author_key),
            "message": message or "",
            "summary": clean_message(message or ""),
            "date": to_iso(dt),
            "dt": dt,
            "url": url or "",
            "number": number,
            "state": state,
        }

    for it in feed:
        if not isinstance(it, dict):
            continue
        type_ = str(it.get("type") or "commit").lower()
        if type_ not in ("commit", "pr", "issue"):
            continue
        repo = it.get("repo") or (it.get("repo_slug") or "").split("/")[-1]
        add(
            type_,
            repo,
            it.get("repo_slug") or (f"Daegu-Agent-Crew/{repo}" if repo else ""),
            it.get("author"),
            it.get("message") or it.get("title") or "",
            it.get("date"),
            it.get("url"),
            number=it.get("number"),
            state=it.get("state"),
            sha=it.get("sha"),
        )

    for r in activity.get("repos") or []:
        if not isinstance(r, dict):
            continue
        slug = r.get("slug") or ""
        rname = r.get("name") or slug.split("/")[-1]
        for c in r.get("recent_commits") or []:
            if not isinstance(c, dict):
                continue
            url = c.get("url") or (f"https://github.com/{slug}/commit/{c.get('sha')}" if slug and c.get("sha") else "")
            add("commit", rname, slug, c.get("author"), c.get("message") or "", c.get("date"), url, sha=c.get("sha"))
        for p in r.get("recent_prs") or []:
            if not isinstance(p, dict):
                continue
            add(
                "pr",
                rname,
                slug,
                p.get("author"),
                p.get("title") or "",
                p.get("updated_at"),
                p.get("url"),
                number=p.get("number"),
                state=p.get("state"),
            )

    items = list(by_key.values())
    items.sort(key=lambda x: x["dt"], reverse=True)
    return items


def state_for(last_dt, ref_dt):
    if last_dt is None:
        return "check"
    hours = (ref_dt - last_dt).total_seconds() / 3600.0
    if hours <= 6:
        return "active"
    if hours <= 24:
        return "idle"
    return "check"


def build_agents(items, ref_dt, since_dt):
    agents = []
    for spec in AGENT_SPECS:
        aid = spec["id"]
        mine = [it for it in items if it.get("author_id") == aid]
        if aid not in ALWAYS_SHOW and not mine:
            continue
        recent_since = [it for it in mine if it["dt"] >= since_dt]
        last_item = recent_since[0] if recent_since else None
        last_dt = last_item["dt"] if last_item else None
        state = state_for(last_dt, ref_dt)

        repos = []
        for it in recent_since:
            if it["repo"] and it["repo"] not in repos:
                repos.append(it["repo"])
            if len(repos) >= 2:
                break

        agents.append(
            {
                "id": aid,
                "name": spec["name"],
                "role": spec["role"],
                "state": state,
                "state_label": STATE_LABELS[state],
                "task": last_item["summary"] if last_item else None,
                "repos": repos,
                "last_active_at": to_iso(last_dt),
                "last_active_kst": kst_label(last_dt),
            }
        )

    order = {"active": 0, "idle": 1, "check": 2}
    agents.sort(
        key=lambda a: (
            order.get(a["state"], 3),
            0 if a["last_active_at"] else 1,
            -(parse_iso(a["last_active_at"]).timestamp() if a["last_active_at"] else 0),
        )
    )
    return agents


def build_payload(activity, dashboard, now_dt):
    activity = activity if isinstance(activity, dict) else {}
    dashboard = dashboard if isinstance(dashboard, dict) else {}

    gen_a = parse_iso(activity.get("generated"))
    gen_d = parse_iso(dashboard.get("generated"))
    ref_dt = max([d for d in (gen_a, gen_d) if d is not None], default=now_dt)
    since_dt = parse_iso(activity.get("since")) or (ref_dt - timedelta(days=30))
    win_start = ref_dt - timedelta(hours=WINDOW_HOURS)

    items = collect_items(activity)
    recent = [it for it in items if it["dt"] >= since_dt]
    in_window = [it for it in recent if it["dt"] >= win_start]

    commits_24h = sum(1 for it in in_window if it["type"] == "commit")
    prs_24h = sum(1 for it in in_window if it["type"] == "pr")

    repos_raw = [r for r in (activity.get("repos") or []) if isinstance(r, dict)]
    open_issues = sum(int(r.get("open_issues") or 0) for r in repos_raw)
    open_prs = sum(int(r.get("open_prs") or 0) for r in repos_raw)
    updated_repos_24h = 0
    for r in repos_raw:
        pushed = parse_iso(r.get("pushed_at"))
        if pushed and pushed >= win_start:
            updated_repos_24h += 1

    agents = build_agents(items, ref_dt, since_dt)
    active_agents = sum(1 for a in agents if a["state"] == "active")

    recent_timeline = []
    for it in in_window[:TIMELINE_LIMIT]:
        spec = SPEC_BY_ID.get(it.get("author_id"))
        recent_timeline.append(
            {
                "type": it["type"],
                "repo": it["repo"],
                "author": spec["name"] if spec else (it["author_raw"] or "알 수 없음"),
                "author_id": it.get("author_id"),
                "summary": it["summary"],
                "date": it["date"],
                "url": it["url"],
                "number": it["number"],
                "state": it["state"],
            }
        )

    age_hours = (now_dt - ref_dt).total_seconds() / 3600.0
    if age_hours <= 3:
        health = {"level": "ok", "label": "정상", "reason": "데이터가 최신입니다"}
    elif age_hours <= 24:
        health = {"level": "warn", "label": "지연", "reason": "데이터 갱신이 몇 시간 지연되고 있습니다"}
    else:
        health = {"level": "warn", "label": "지연", "reason": "데이터 갱신이 하루 이상 지연되고 있습니다"}

    payload = {
        "generated": to_iso(ref_dt),
        "generated_kst": kst_label(ref_dt),
        "health": health,
        "summary": {
            "commits_24h": commits_24h,
            "prs_24h": prs_24h,
            "active_agents": active_agents,
            "total_agents": len(agents),
            "open_issues": open_issues,
            "open_prs": open_prs,
            "total_repos": len(repos_raw),
            "updated_repos_24h": updated_repos_24h,
        },
        "agents": agents,
        "recent_timeline": recent_timeline,
    }
    return payload


# ---------------------------------------------------------------------------
# 검증 / 입출력
# ---------------------------------------------------------------------------


def validate_payload(payload):
    """생성된 crew-status.json 구조를 검사한다. 문제 목록을 돌려준다."""
    problems = []
    if not isinstance(payload, dict):
        return ["최상위가 JSON 객체가 아닙니다"]

    for key in ("generated", "generated_kst", "health", "summary", "agents", "recent_timeline"):
        if key not in payload:
            problems.append(f"필수 필드 누락: {key}")
    if problems:
        return problems

    if not isinstance(payload["generated"], str) or parse_iso(payload["generated"]) is None:
        problems.append("generated 가 ISO 8601 시각이 아닙니다")
    if not isinstance(payload["generated_kst"], str):
        problems.append("generated_kst 가 문자열이 아닙니다")

    health = payload["health"]
    if not isinstance(health, dict) or health.get("level") not in ("ok", "warn"):
        problems.append("health.level 은 ok 또는 warn 이어야 합니다")
    elif not health.get("label") or not health.get("reason"):
        problems.append("health 에 label/reason 이 필요합니다")

    summary = payload["summary"]
    summary_keys = (
        "commits_24h",
        "prs_24h",
        "active_agents",
        "total_agents",
        "open_issues",
        "open_prs",
        "total_repos",
        "updated_repos_24h",
    )
    if not isinstance(summary, dict):
        problems.append("summary 가 객체가 아닙니다")
    else:
        for key in summary_keys:
            if key not in summary:
                problems.append(f"summary 필드 누락: {key}")
            elif not isinstance(summary[key], int) or isinstance(summary[key], bool) or summary[key] < 0:
                problems.append(f"summary.{key} 가 0 이상의 정수가 아닙니다")

    agents = payload["agents"]
    agent_keys = ("id", "name", "role", "state", "state_label", "task", "repos", "last_active_at", "last_active_kst")
    if not isinstance(agents, list):
        problems.append("agents 가 배열이 아닙니다")
    else:
        for i, agent in enumerate(agents):
            if not isinstance(agent, dict):
                problems.append(f"agents[{i}] 가 객체가 아닙니다")
                continue
            for key in agent_keys:
                if key not in agent:
                    problems.append(f"agents[{i}].{key} 누락")
            if agent.get("state") not in STATE_LABELS:
                problems.append(f"agents[{i}].state 값이 올바르지 않습니다: {agent.get('state')!r}")
            if not isinstance(agent.get("repos"), list):
                problems.append(f"agents[{i}].repos 가 배열이 아닙니다")

    timeline = payload["recent_timeline"]
    if not isinstance(timeline, list):
        problems.append("recent_timeline 이 배열이 아닙니다")
    elif len(timeline) > TIMELINE_LIMIT:
        problems.append(f"recent_timeline 은 {TIMELINE_LIMIT}건 이하여야 합니다 ({len(timeline)}건)")
    else:
        for i, item in enumerate(timeline):
            if not isinstance(item, dict):
                problems.append(f"recent_timeline[{i}] 가 객체가 아닙니다")
                continue
            for key in ("type", "repo", "author", "summary", "date", "url"):
                if key not in item:
                    problems.append(f"recent_timeline[{i}].{key} 누락")

    return problems


def load_json(path):
    try:
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)
    except FileNotFoundError:
        raise SystemExit(f"ERROR: 입력 파일이 없습니다: {path}")
    except json.JSONDecodeError as exc:
        raise SystemExit(f"ERROR: JSON 파싱 실패 {path}: {exc}")
    if not isinstance(data, dict):
        raise SystemExit(f"ERROR: JSON 객체가 아닙니다: {path}")
    return data


def serialize(payload):
    return json.dumps(payload, ensure_ascii=False, indent=2) + "\n"


def compare_payload(actual, expected):
    """시계에 따라 달라지는 health 내용만 빼고 비교한 차이 목록."""
    def stable(p):
        copy = dict(p)
        copy.pop("health", None)
        return copy

    diffs = []
    a, e = stable(actual), stable(expected)
    for key in sorted(set(a) | set(e)):
        if a.get(key) != e.get(key):
            diffs.append(key)
    return diffs


def main(argv=None):
    parser = argparse.ArgumentParser(description="crew-status.json 생성기")
    parser.add_argument("--check", action="store_true", help="파일을 쓰지 않고 커밋된 결과와 생성 결과를 검증한다")
    args = parser.parse_args(argv)

    activity = load_json(ACTIVITY_PATH)
    dashboard = load_json(DASHBOARD_PATH)
    payload = build_payload(activity, dashboard, datetime.now(timezone.utc))

    problems = validate_payload(payload)
    if problems:
        for p in problems:
            print(f"ERROR: {p}", file=sys.stderr)
        return 1

    if args.check:
        try:
            with open(OUTPUT_PATH, "r", encoding="utf-8") as f:
                existing = json.load(f)
        except FileNotFoundError:
            print(f"ERROR: {OUTPUT_PATH} 가 없습니다. `python3 dashboard/generate-crew-status.py` 를 실행해 커밋하세요.", file=sys.stderr)
            return 1
        except json.JSONDecodeError as exc:
            print(f"ERROR: crew-status.json JSON 파싱 실패: {exc}", file=sys.stderr)
            return 1

        existing_problems = validate_payload(existing)
        if existing_problems:
            for p in existing_problems:
                print(f"ERROR: 기존 crew-status.json: {p}", file=sys.stderr)
            return 1

        diffs = compare_payload(existing, payload)
        if diffs:
            print("ERROR: crew-status.json 이 입력 데이터와 맞지 않습니다: " + ", ".join(diffs), file=sys.stderr)
            print("`python3 dashboard/generate-crew-status.py` 를 실행해 갱신하세요.", file=sys.stderr)
            return 1

        print(
            f"OK: crew-status.json 검증 통과 "
            f"(기준 {payload['generated_kst']}, 에이전트 {len(payload['agents'])}명, "
            f"타임라인 {len(payload['recent_timeline'])}건)"
        )
        return 0

    text = serialize(payload)
    tmp_path = f"{OUTPUT_PATH}.{os.getpid()}.tmp"
    with open(tmp_path, "w", encoding="utf-8") as f:
        f.write(text)
    os.replace(tmp_path, OUTPUT_PATH)
    print(
        f"crew-status.json 생성: 기준 {payload['generated_kst']} · "
        f"에이전트 {len(payload['agents'])}명 · "
        f"커밋 {payload['summary']['commits_24h']} · PR {payload['summary']['prs_24h']} · "
        f"타임라인 {len(payload['recent_timeline'])}건"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
