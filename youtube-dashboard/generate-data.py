#!/usr/bin/env python3
"""
youtube-dashboard용 data.json + articles/ 생성.

team-memory/context/records/ 의 마크다운 파일들을 스캔하여
영상 요약/분석 메타데이터를 추출하고(data.json),
각 편의 본문을 공개용 articles/<slug>.md 로 내보낸다.

`📄 분석 보기`는 더 이상 비공개 team-memory 링크가 아니라
공개 상세 페이지 view.html?id=<slug> 를 가리킨다.

Usage:
  python3 generate-data.py                       # 기본 경로 사용
  RECORDS_DIR=/path/to/records python3 generate-data.py
  python3 generate-data.py --records /path/to/records --no-articles
"""
import argparse
import json
import os
import re
import sys
from datetime import date
from pathlib import Path

BASE = Path(__file__).parent
DEFAULT_RECORDS = Path(os.environ.get(
    "RECORDS_DIR",
    os.path.expanduser("~/.openclaw/workspace/team-memory/context/records"),
))

ARTICLES_DIR = BASE / "articles"


# --------------------------------------------------------------------------
# 민감 문자열 마스킹
#   - 발급 토큰/키, Discord 웹훅 URL, 전화번호, 이메일
#   - 카드/주민번호 형태
# 원문은 team-memory(비공개)에 그대로 남고, 공개 사본에서만 가린다.
# --------------------------------------------------------------------------
MASK_RULES = [
    ("github_pat", re.compile(r"github_pat_[A-Za-z0-9_]{20,}")),
    ("github_token", re.compile(r"gh[pousr]_[A-Za-z0-9]{20,}")),
    ("openai_key", re.compile(r"sk-[A-Za-z0-9_\-]{20,}")),
    ("aws_key", re.compile(r"AKIA[0-9A-Z]{16}")),
    ("google_key", re.compile(r"AIza[0-9A-Za-z_\-]{30,}")),
    ("discord_webhook", re.compile(
        r"https://(?:ptb\.|canary\.)?discord(?:app)?\.com/api/webhooks/\S+")),
    ("slack_webhook", re.compile(r"https://hooks\.slack\.com/services/\S+")),
    ("bearer", re.compile(r"(?i)\bbearer\s+[A-Za-z0-9._\-]{16,}")),
    ("phone_kr", re.compile(r"\b01[016789][-. ]?\d{3,4}[-. ]?\d{4}\b")),
    ("rrn", re.compile(r"\b\d{6}-\d{7}\b")),
    ("card", re.compile(r"\b(?:\d{4}[- ]){3}\d{4}\b")),
]

MASK_HITS = {}


def mask_sensitive(text, where):
    """공개 사본에서만 민감 문자열을 [MASKED:종류] 로 치환."""
    for name, pat in MASK_RULES:
        def _sub(m):
            MASK_HITS.setdefault(name, []).append(where)
            return f"[MASKED:{name}]"
        text = pat.sub(_sub, text)
    return text


def slug_of(filename):
    return filename[:-3] if filename.endswith(".md") else filename


def extract_metadata(filepath):
    """마크다운 파일에서 영상 메타데이터 추출"""
    with open(filepath, "r", encoding="utf-8") as f:
        text = f.read()

    result = {
        "slug": slug_of(filepath.name),
        "filename": filepath.name,
        "title": "",
        "videoUrl": "",
        "channel": "",
        "speaker": "",
        "date": "",
        "summarizer": "",
        "type": "unknown",
        "coreMessage": "",
        "sections": [],
        "source": "",
        "sourceRepo": "",
        "exists": True
    }

    # 제목: 첫 번째 # 헤더
    m = re.search(r'^#\s+(.+)$', text, re.MULTILINE)
    if m:
        title = m.group(1).strip()
        # 제목 끝의 "- 영상 요약" / "- 담화 패턴 분석" 같은 꼬리표 정리
        title = re.sub(
            r'\s*[-–—]\s*(영상 요약|담화 패턴 분석|사고 패턴 분석|참가자 분석)\s*$',
            '', title)
        result["title"] = title.strip()

    # 비디오 URL
    m = re.search(r'https?://youtu\.be/([A-Za-z0-9_-]+)', text)
    if not m:
        m = re.search(r'https?://www\.youtube\.com/watch\?v=([A-Za-z0-9_-]+)', text)
    if m:
        vid = m.group(1)
        result["videoUrl"] = f"https://youtu.be/{vid}"
        result["thumbnail"] = f"https://img.youtube.com/vi/{vid}/mqdefault.jpg"

    # 채널
    m = re.search(r'\*\*채널\*\*[::]\s*(.+)', text)
    if not m:
        m = re.search(r'채널[::]\s*(.+)', text)
    if m:
        result["channel"] = m.group(1).strip().rstrip('|').strip()

    # 화자/게스트/인터뷰 대상
    m = re.search(r'\*\*(?:게스트|인터뷰 대상|분석 대상|대화자)\*\*[::]\s*(.+)', text)
    if not m:
        m = re.search(r'\*\*화자\*\*[::]\s*(.+)', text)
    if m:
        result["speaker"] = m.group(1).strip().rstrip('|').strip()

    # 날짜
    m = re.search(r'(?:요약|분석)\s*일자[::]\s*(\d{4}-\d{2}-\d{2})', text)
    if not m:
        m = re.search(r'\*\*(?:요약|분석)\s*일자\*\*[::]\s*(\d{4}-\d{2}-\d{2})', text)
    if m:
        result["date"] = m.group(1)
    else:
        m_fn = re.match(r'(\d{4}-\d{2}-\d{2})', filepath.name)
        if m_fn:
            result["date"] = m_fn.group(1)

    # 요약자
    m = re.search(r'(?:요약|분석)자[::]\s*(.+)', text)
    if m:
        result["summarizer"] = m.group(1).strip().rstrip('|').strip()

    # 핵심 메시지
    m = re.search(r'(?:핵심\s*메시지|핵심 주장)\s*\n\s*[>:]\s*(.+?)(?:\n\n|\n##|\n---)', text, re.DOTALL)
    if m:
        result["coreMessage"] = m.group(1).strip()

    # 타입 판별
    if "담화 패턴" in text or "패턴 분석" in text or "발화 패턴" in text:
        result["type"] = "담화 패턴 분석"
    elif "사고 패턴" in text:
        result["type"] = "사고 패턴 분석"
    elif "참가자 분석" in text or "participant" in filepath.name.lower():
        result["type"] = "참가자 분석"
    elif "영상 요약" in text or "요약" in filepath.name:
        result["type"] = "영상 요약"
    else:
        result["type"] = "기타"

    # 섹션 제목 추출 (## 헤더)
    sections = re.findall(r'^##\s+(.+)$', text, re.MULTILINE)
    skip = {"메타데이터", "핵심 메시지", "주의사항", "변경 이력", "품질 기준"}
    result["sections"] = [s for s in sections if s.strip() not in skip][:8]

    # 공개 상세 페이지 + (참고용) 비공개 원본 경로
    result["source"] = f"view.html?id={result['slug']}"
    result["sourceRepo"] = (
        "https://github.com/Daegu-Agent-Crew/team-memory/blob/main/context/records/"
        + filepath.name
    )

    result["_body"] = text
    return result


def sync_articles(records):
    """각 편 본문을 공개용 articles/<slug>.md 로 저장 (민감 문자열 마스킹)."""
    ARTICLES_DIR.mkdir(exist_ok=True)
    written = []
    for r in records:
        body = mask_sensitive(r.pop("_body"), r["filename"])
        out = ARTICLES_DIR / f"{r['slug']}.md"
        with open(out, "w", encoding="utf-8") as f:
            f.write(body if body.endswith("\n") else body + "\n")
        written.append(out.name)
        r["exists"] = True

    # 사라진 편의 잔여 사본 정리
    keep = set(written)
    removed = []
    for old in ARTICLES_DIR.glob("*.md"):
        if old.name not in keep:
            old.unlink()
            removed.append(old.name)
    return written, removed


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--records", default=str(DEFAULT_RECORDS))
    ap.add_argument("--no-articles", action="store_true")
    args = ap.parse_args()

    records_dir = Path(args.records)
    records = []

    if not records_dir.exists():
        print(f"⚠️  Records dir not found: {records_dir}")
        sys.exit(1)

    for fpath in sorted(records_dir.glob("*.md")):
        try:
            meta = extract_metadata(fpath)
            if meta["videoUrl"]:          # 영상 URL이 있는 것만 포함
                records.append(meta)
        except Exception as e:
            print(f"  ⚠️  Skip {fpath.name}: {e}")

    records.sort(key=lambda x: x["date"], reverse=True)

    written, removed = ([], [])
    if not args.no_articles:
        written, removed = sync_articles(records)
    else:
        for r in records:
            r.pop("_body", None)

    channels, types, monthly = {}, {}, {}
    for r in records:
        channels[r["channel"] or "미상"] = channels.get(r["channel"] or "미상", 0) + 1
        types[r["type"]] = types.get(r["type"], 0) + 1
        if r["date"]:
            month = r["date"][:7]
            monthly[month] = monthly.get(month, 0) + 1

    data = {
        "meta": {
            "version": 2,
            "generatedAt": date.today().isoformat(),
            "totalVideos": len(records),
            "totalChannels": len(channels),
            "byType": types,
            "byChannel": channels,
            "byMonth": monthly,
            "articleBase": "articles/",
            "viewer": "view.html",
        },
        "videos": records
    }

    out = BASE / "data.json"
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print(f"✅ Generated {out}")
    print(f"   Videos: {len(records)} | Channels: {len(channels)}")
    print(f"   Types: {types}")
    if not args.no_articles:
        print(f"   Articles: {len(written)} → {ARTICLES_DIR}")
        if removed:
            print(f"   Removed stale: {removed}")
    if MASK_HITS:
        print("   🔒 Masked strings:")
        for name, where in MASK_HITS.items():
            print(f"      - {name}: {len(where)}곳 ({', '.join(sorted(set(where))[:3])})")
    else:
        print("   🔒 Masked strings: none")


if __name__ == "__main__":
    main()
