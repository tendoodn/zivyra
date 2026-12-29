"""Read only the two Python exports. Count observations, never fill an empty grade."""
from collections import Counter
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1] / 'tests' / 'fixtures'
data = json.loads((root / 'year-stars.json').read_text())
rows = data['rows']
assert data['ids'] == [98, 78, 79, 80, 104, 105] and data['annualIds'] == data['ids'][:3]
prior = json.loads((root / 'life-cycle.json').read_text())['rows']
assert [(r['input'], r['lunar']) for r in rows] == [(r['input'], r['lunar']) for r in prior]
assert len({tuple(r['input']) for r in rows}) == len(rows) == 426
assert len({tuple(r['input'][:3]) for r in rows}) == 213
assert {r['input'][3] for r in rows} == {-1, 1}
assert len({r['lunar'][0] % 60 for r in rows}) == 60
assert len({tuple(r['lunar'][:2]) for r in rows if r['lunar'][3]}) == 28
names = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split()
counts, patterns, annual = Counter(), {}, {}
for r in rows:
    y, _, _, leap = r['lunar']
    key = (y - 4) % 12
    a, b = r['origin'], r['reference']
    assert ('next' in r) == bool(leap) and (not leap or r['next'] == a)
    assert len(a) == len(b) == 12 and a[:6] == b[:6]
    assert patterns.setdefault(key, (a, b)) == (a, b)
    horse, peach, loan, joy, loss, canopy = (int(x, 12) for x in a[:6])
    assert (peach, joy, loss, canopy) == ((horse+7)%12, (loan+6)%12, (horse+3)%12, (horse+2)%12)
    assert a[7:] == b[7:] == '-----'
    assert (a[6], b[6]) == (('Đ', 'Đ') if horse in (2, 5) else ('-', 'H'))
    counts[key] += 12
    assert [t-y+1 for t, _ in r['annual']] == [*range(1, 14), 120]
    for target, code in r['annual']:
        assert annual.setdefault((target-4)%12, code) == code
assert len(annual) == len(patterns) == 12
print('chi,hours,ma,dao,loan,hy,kiep,cai,maLasotuvi,maHoroscope,luuMa,luuDao,luuLoan')
for i, name in enumerate(names):
    a, b = patterns[i]
    assert annual[i] == b[:3]
    def branches(code):
        return [names[int(x, 12)] for x in code]
    print(name, counts[i], *branches(a[:6]), a[6], b[6], *branches(annual[i]), sep=',')
