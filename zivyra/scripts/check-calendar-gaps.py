"""Check annual VN totals independently and emit only spans of civil dates, never source keys.
Usage: python -B scripts/check-calendar-gaps.py METADATA_DIR HND_TXT
Generate HND_TXT with scripts/reference-vn.py CHECKOUT --calendar first.
"""
import csv
import datetime as dt
import hashlib
import io
import json
from pathlib import Path
import sys
import zstandard

asset = Path(sys.argv[1]) / 'solar-to-universal-bc4713-ad2099.jsonl.zst'
assert not asset.is_symlink() and asset.stat().st_size == 12865633
compressed = asset.read_bytes()
assert hashlib.sha256(compressed).hexdigest() == '518f7a660ee88772dabea29cc1bb358389f013b16352bd84acd8ea089c26e8a2'
first, last = dt.date(1976, 1, 1), dt.date(2050, 12, 31)
calendar = Path(sys.argv[2]).read_text(encoding='ascii').splitlines()
assert len(calendar) == (last - first).days + 1
policies = ('origin', 'split')
counts = {(p, y): [0] * 8 for p in policies for y in range(1976, 2051)}
spans = []
checked = 0
dec = zstandard.ZstdDecompressor(max_window_size=134217728)
with dec.stream_reader(io.BytesIO(compressed)) as stream:
    for n, line in enumerate(io.BufferedReader(stream), 1):
        # Select just the positive years within the verified support interval.
        if not (b'{"s":"1976-' <= line < b'{"s":"2051-'):
            continue
        source = json.loads(line)
        iso, day, month, year, leap = calendar[checked].split()
        date = first + dt.timedelta(days=checked)
        assert source['s'] == iso == date.isoformat()
        checked += 1
        d, m, y, l = map(int, (day, month, year, leap))
        for policy in policies:
            advanced = policy == 'split' and l and d >= 16
            jz = (y - 1984 + int(advanced and m == 12)) % 60
            eff = (m % 12) + 1 if advanced else m
            diff = [jz != source['jz'], eff != source['lm'], d != source['ld']]
            miss = any(diff)
            vector = (1, not miss, miss, *diff, l, miss and l)
            row = counts[policy, date.year]
            for i, field in enumerate(vector):
                row[i] += field
            if policy == 'split' and miss:
                flags = '+'.join(k for k, flag in zip(('jiazi', 'month', 'day'), diff) if flag)
                if spans and date - spans[-1][1] == dt.timedelta(days=1) and spans[-1][3] == flags:
                    spans[-1][1] = date
                    spans[-1][2] += 1
                else:
                    spans.append([date, date, 1, flags])
assert n == 2488070 and checked == 27394
with open('evidence/r28/calendar.csv', encoding='ascii') as report:
    for record in list(csv.reader(report))[1:]:
        profile, policy, year, *data = record
        if profile == 'VN' and year != 'TOTAL':
            assert counts.pop((policy, int(year))) == list(map(int, data))
assert not counts and sum(row[2] for row in spans) == 929
print('fromInclusive,throughInclusive,days,differingFields')
for row in spans:
    print(*row, sep=',')
