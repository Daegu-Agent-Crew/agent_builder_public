#!/usr/bin/env python3
"""Index only already-public articles; never read private memory sources."""
import argparse
import json
from pathlib import Path

BASE = Path(__file__).resolve().parent

def build():
    videos = json.loads((BASE / 'data.json').read_text())['videos']
    docs = []
    for v in videos:
        slug = v.get('slug') or Path(v['filename']).stem
        if Path(slug).name != slug:
            raise ValueError('Invalid article slug')
        body = (BASE / 'articles' / (slug + '.md')).read_text()
        docs.append({'slug': slug, 'text': body})
    return {'version': 1, 'documents': docs}

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    result = build()
    target = BASE / 'search-index.json'
    if args.check:
        assert json.loads(target.read_text()) == result, 'Search index stale: rebuild required'
    else:
        temp = target.with_suffix('.tmp')
        temp.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
        temp.replace(target)
    print('SEARCH_INDEX_PASS', len(result['documents']), 'documents')
