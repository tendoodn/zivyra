"""Summarize only the pinned Python observations, never JS placements."""
from collections import Counter
import json
from pathlib import Path
import sys

root = Path('tests/fixtures')
data = json.loads((root / 'khoc-hu.json').read_text())
prior = json.loads((root / 'year-stars.json').read_text())
rows = data['rows']
assert data['ids'] == data['annualIds'] == [69, 70]
assert data['local'] == ['Thiên khốc', 'Thiên hư']
assert data['labels'] == ['Thiên Khốc', 'Thiên Hư']
assert data['annualLabels'] == ['L. Thiên Khốc', 'L. Thiên Hư']
assert len({tuple(r['input']) for r in rows}) == len(rows) == 426
assert len({tuple(r['input'][:3]) for r in rows}) == 213
assert {r['input'][3] for r in rows} == {-1, 1}
assert len({r['lunar'][0] % 60 for r in rows}) == 60
assert len({tuple(r['lunar'][:2]) for r in rows if r['lunar'][3]}) == 28
assert [(r['input'], r['lunar']) for r in rows] == [(r['input'], r['lunar']) for r in prior['rows']]
labels = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split()
counts, patterns, flows = Counter(), {}, {}
grades = [Counter(), Counter()]
for r in rows:
    year, _, _, leap = r['lunar']
    key = (year - 4) % 12
    a, b = r['origin'], r['reference']
    assert ('next' in r) == bool(leap) and (not leap or r['next'] == a)
    assert patterns.setdefault(key, (a, b)) == (a, b)
    assert len(a) == len(b) == 4 and a[:2] == b[:2]
    assert sum(int(c, 12) for c in a[:2]) % 12 == 0
    assert (a[0] == a[1]) == (key in (0, 6))
    counts[key] += 12
    for i in (0, 1):
        grades[i][a[2+i]+b[2+i]] += 12
    assert len(r['annual']) == len(set(r['annual'])) == 12
    for i, code in enumerate(r['annual']):
        assert flows.setdefault((key+i) % 12, code) == code
assert len(counts) == len(patterns) == len(flows) == 12
print('birthBranch,hours,khoc,hu,khocLocal,khocRef,huLocal,huRef,flowKhoc,flowHu')
for j, label in enumerate(labels):
    a, b = patterns[j]
    assert flows[j] == b[:2]
    def names(pair):
        return [labels[int(x, 12)] for x in pair]
    print(label, counts[j], *names(b[:2]), a[2], b[2], a[3], b[3], *names(flows[j]), sep=',')
print(json.dumps(dict(zip(data['labels'], grades)), ensure_ascii=False, sort_keys=True), file=sys.stderr)
