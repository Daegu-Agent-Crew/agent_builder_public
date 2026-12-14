#!/usr/bin/env python3
"""Append one Discord guest turn and its AI reply to threads.json, idempotently."""

import argparse
import json
import os
import re
import tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

BASE = Path(__file__).resolve().parent
MODES = {"새 화두", "이어가기", "분기"}
KST = timezone(timedelta(hours=9))


def iso(value):
    parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if parsed.tzinfo is None:
        raise ValueError("timestamp must include a timezone")
    return parsed.isoformat()


def next_id(turns):
    numbers = [int(m.group(1)) for turn in turns if (m := re.fullmatch(r"t(\d+)", turn.get("id", "")))]
    return f"t{max(numbers, default=0) + 1}"


def append(payload, threads_path):
    source_id = str(payload["sourceMessageId"])
    if not re.fullmatch(r"\d{15,22}", source_id):
        raise ValueError("invalid Discord message id")
    slug = str(payload["videoId"])
    data = json.loads((BASE / "data.json").read_text(encoding="utf-8"))
    if slug not in {video["slug"] for video in data["videos"]}:
        raise ValueError("videoId is not published in data.json")
    if not (BASE / "articles" / f"{slug}.md").is_file():
        raise ValueError("public article is missing")

    mode = payload["mode"]
    if mode not in MODES:
        raise ValueError("invalid mode")
    parent = payload.get("parentTurnId")
    if parent in ("none", "", None):
        parent = None
    if (mode == "새 화두") != (parent is None):
        raise ValueError("mode and parentTurnId disagree")
    author = str(payload["author"]).strip()
    content = str(payload["content"]).strip()
    reply = str(payload["reply"]).strip()
    if not author or len(author) > 30 or not content or len(content) > 1200 or not reply or len(reply) > 2500:
        raise ValueError("empty or oversized turn")
    guest_at = iso(payload["guestCreatedAt"])
    reply_at = iso(payload.get("replyCreatedAt") or datetime.now(KST).isoformat())

    doc = json.loads(threads_path.read_text(encoding="utf-8"))
    for other_slug, other_turns in doc["threads"].items():
        if other_slug != slug and any(turn.get("sourceMessageId") == source_id for turn in other_turns):
            raise ValueError("Discord message id belongs to another video")
    turns = doc["threads"].setdefault(slug, [])
    if parent is not None and parent not in {turn["id"] for turn in turns}:
        raise ValueError("parentTurnId not found")
    existing = next((turn for turn in turns if turn.get("role") == "guest" and turn.get("sourceMessageId") == source_id), None)
    if existing:
        if any(existing.get(key) != value for key, value in {"parentId": parent, "author": author, "content": content}.items()):
            raise ValueError("Discord message id conflicts with existing guest turn")
        if any(turn.get("role") == "ai" and turn.get("sourceMessageId") == source_id for turn in turns):
            return "ALREADY_PROCESSED"
        guest_id = existing["id"]
    else:
        guest_id = next_id(turns)
        turns.append({"id": guest_id, "parentId": parent, "role": "guest", "author": author,
                      "mode": mode, "content": content, "createdAt": guest_at, "sourceMessageId": source_id})

    ai_id = next_id(turns)
    turns.append({"id": ai_id, "parentId": guest_id, "role": "ai", "author": "대구루",
                  "mode": "이어가기", "content": reply, "createdAt": reply_at, "sourceMessageId": source_id})
    doc["updatedAt"] = datetime.now(KST).date().isoformat()

    fd, tmp_name = tempfile.mkstemp(prefix=".threads-", suffix=".json", dir=threads_path.parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as out:
            json.dump(doc, out, ensure_ascii=False, indent=2)
            out.write("\n")
        os.replace(tmp_name, threads_path)
    finally:
        if os.path.exists(tmp_name):
            os.unlink(tmp_name)
    return f"ADDED guest={guest_id} ai={ai_id}"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path, help="JSON with sourceMessageId, videoId, mode, parentTurnId, author, content, guestCreatedAt, reply")
    parser.add_argument("--threads-path", type=Path, default=BASE / "threads.json")
    args = parser.parse_args()
    print(append(json.loads(args.input.read_text(encoding="utf-8")), args.threads_path))
