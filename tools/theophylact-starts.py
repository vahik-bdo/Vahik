"""Apply measured intros to existing Theophylact chapter parts only.

python tools/theophylact-starts.py 55   # cap intro skips at 55 s
python tools/theophylact-starts.py 0    # play from the original start
"""
import json
from pathlib import Path
import sys

DEFAULT_CAP_SEC = 60
root = Path(__file__).resolve().parents[1] / 'audio-v2'
starts = json.loads(Path(__file__).with_suffix('.json').read_text('utf8'))
cap = float(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_CAP_SEC
if not 0 <= cap < float('inf'):
    raise ValueError('Invalid intro limit')

def encode(data):
    return json.dumps(data, ensure_ascii=False, separators=(',', ':'))

pending = {}
seen = set()
for item in json.loads((root / 'manifest.json').read_text('utf8'))['works']:
    if item['collectionKey'] != 'theophylact':
        continue
    path = root / 'works' / (item['id'] + '.json')
    source = path.read_text('utf8')
    detail = json.loads(source)
    work = detail['work']
    if work['collectionKey'] != item['collectionKey'] or source != encode(detail):
        raise ValueError(path)
    parts = [span for u in work['units'].values() if u['role'] == 'chapter_part'
             for span in u['spans']]
    for span in work['queue']:
        key = span['fileId']
        if key not in starts:
            continue
        matches = [p for p in parts if p['fileId'] == key]
        if key in seen or len(matches) != 1 or matches[0] != span or span['endSec'] is not None:
            raise ValueError('Review changed spans for ' + key)
        seen.add(key)
        duration = detail['files'][key]['revision']['durationSec']
        skip = min(cap, starts[key]) if duration >= 90 else 0
        if not 0 <= skip < duration:
            raise ValueError(key)
        span['startSec'] = matches[0]['startSec'] = skip or 0
    result = encode(detail)
    if result != source:
        pending[path] = result
if seen != starts.keys():
    raise ValueError('Missing file IDs, review intro map')
for path, result in pending.items():
    path.write_text(result, 'utf8')
print(len(seen), 'intro markers,', len(pending), 'works updated')
