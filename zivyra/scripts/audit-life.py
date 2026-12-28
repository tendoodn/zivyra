"""Offline comparison of pinned Python data, independent of the JS engine."""
import json
from collections import Counter, defaultdict
from pathlib import Path

fixture = json.loads(Path('tests/fixtures/life-cycle.json').read_text())
rows = fixture['rows']
assert fixture['ids'] == list(range(39, 51))
assert len(rows) == len({tuple(r['input']) for r in rows}) == 426
assert len({tuple(r['input'][:3]) for r in rows}) == 213
assert all({r['lunar'][0] % 60 for r in rows if r['input'][3] == g} == set(range(60))
           for g in (1, -1))

groups = defaultdict(Counter)
def read(code, direction, local):
    menh, cuc, *positions = (int(c, 12) for c in code)
    assert sorted(positions) == list(range(12))
    start = {2: 8, 3: 11, 4: 5, 5: 8, 6: 2}[cuc]
    order = [*range(10), 11, 10] if local else range(12)
    assert positions == [(start + direction * step) % 12 for step in order]
    return menh, cuc, positions

for row in rows:
    y, m, day, leap = row['lunar']
    sex = row['input'][3]
    direction = -sex if y % 2 else sex
    assert bool(row.get('next')) == bool(leap)
    for h in range(12):
        a, b, original = read(row['origin'][h], direction, True)
        c, d, ref = read(row['reference'][h], direction, False)
        assert a == c == (m + 1 - h) % 12 and b == d
        for i, (l, r) in enumerate(zip(original, ref)):
            groups['id ' + str(i+39)].update(samples=1, schoolMoved=int(l != r))
        for group in ('all', f'cuc {b}', f'gender {sex} parity {y%2}', f'hour {h}',
                      f'origin month {m}', f'year {(y-4)%60}', f'stem {(y-4)%10}',
                      f'branch {(y-4)%12}', f'leap {leap} after15 {int(day>=16)}'):
            groups[group].update(samples=1, schoolMoved=sum(x!=z for x,z in zip(original,ref)))
        for policy in ('origin-month','prev-month','split','next-month'):
            move = bool(leap and (policy == 'next-month' or (policy == 'split' and day >= 16)))
            effective = m % 12 + 1 if move else m
            e, f, main = read(row['next' if move else 'origin'][h], direction, True)
            assert e == (effective + 1 - h) % 12
            for group in (f'policy {policy}', f'effective month {effective}', f'cuc {b} to {f}'):
                groups[group].update(samples=1, menhMoved=int(a!=e), cucMoved=int(b!=f),
                    startMoved=int(original[0]!=main[0]), monthPositions=sum(x!=z for x,z in zip(main,original)),
                    combinedPositions=sum(x!=z for x,z in zip(main,ref)))
assert groups['all'] == {'samples':5112, 'schoolMoved':10224}
print('group,samples,schoolMoved,menhMoved,cucMoved,startMoved,monthPositions,combinedPositions')
for key, counts in groups.items():
    print(key, *(counts.get(k, '') for k in ['samples','schoolMoved','menhMoved','cucMoved','startMoved',
                                              'monthPositions','combinedPositions']), sep=',')
