"""Audit element reciprocity using two pinned sources and the frozen R17 sample."""
import json
from pathlib import Path
import subprocess
import sys

vn, other = (Path(arg).resolve() for arg in sys.argv[1:])
for root, rev in [(vn, 'ace8379a3ea033674e8a9096f5b98a9e2041eace'),
                  (other, '16b26221bd385c970f6dc17b55841da202c69216')]:
    def git(*args):
        return subprocess.check_output(['git', *args], cwd=root, text=True).strip()
    if git('rev-parse', 'HEAD') != rev or git('status', '--porcelain'):
        raise ValueError('Wrong reference revision or modified checkout')
    sys.path.insert(0, str(root))

from collections import Counter
from lasotuvi.AmDuong import sinhKhac
from core.tuvi.elements.nguhanh import NguHanh
from core.utils import NguHanhUtil as E

names = ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ']
opposite = {0: 0, 1: 1j, 1j: 1, -1: -1j, -1j: -1}
meaning = {0: 'equal', 1: 'generates', 1j: 'generated-by', -1: 'controls', -1j: 'controlled-by'}


def horoscope(a, b):
    x, y = NguHanh(a), NguHanh(b)
    if E.check_tuong_sinh(x, y):
        return 1 if x == E.get_ngu_hanh_sinh_cho(y) else 1j
    if E.check_tuong_khac(x, y):
        return -1 if x == E.get_ngu_hanh_khac_che(y) else -1j
    return 0


# "a" is natal, "b" is the class. Use the element labels agreed by both sources.
data = json.loads(Path('tests/fixtures/majors.json').read_text())
pairs = Counter()
for i, row in enumerate(data):
    def labels(board):
        raw = [board['element'], board['cuc'].split()[0]]
        return tuple(names.index(name.replace('Thuỷ','Thủy').replace('Hoả','Hỏa'))+1 for name in raw)
    a, b = labels(row['origin'])
    if (a,b) != labels(row['reference']):
        raise ValueError('Input disagreement')
    pairs[a,b] += 1
    if sinhKhac(a,b) != horoscope(a,b):
        print('HOLD R17 row (zero-based)', i, row['origin']['relation'], '/', row['reference']['relation'])
print('natal class cases lasotuvi horoscope')
for a in range(1,6):
    for b in range(1,6):
        print(names[a-1],names[b-1],pairs[a,b],meaning[sinhKhac(a,b)],meaning[horoscope(a,b)])
for fn in (sinhKhac, horoscope):
    conflicts = [(names[a-1],names[b-1]) for a in range(1,6) for b in range(a+1,6)
                 if fn(b,a) != opposite[fn(a,b)]]
    print(fn.__name__, 'non-reciprocal unordered pairs', conflicts)
print('distinct pairs',len(pairs),'cases',sum(pairs.values()),'HOLD',
      sum(n for (a,b),n in pairs.items() if sinhKhac(a,b) != horoscope(a,b)))
