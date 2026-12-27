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


def labels(board):
    raw = [board['element'], board['cuc'].split()[0]]
    return tuple(names.index(name.replace('Thuỷ','Thủy').replace('Hoả','Hỏa'))+1 for name in raw)


# "a" is natal, "b" is the class. Use the element labels agreed by both sources.
data = json.loads(Path('tests/fixtures/majors.json').read_text())
pairs = Counter()
for i, row in enumerate(data):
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


def expanded():
    """Cross-check all 213 R19 civil dates without importing application code."""
    from lasotuvi.App import lapDiaBan
    from lasotuvi.DiaBan import diaBan
    from lasotuvi.ThienBan import lapThienBan
    from lasotuvi.AmDuong import nguHanh
    from lasotuvi.Lich_HND import S2L
    from core.tuvi.utils import TuViUtil
    from core.tuvi.stars import sao
    from core.tuvi.elements.trangthai import TrangThai
    from core.date import SolarDate
    from core.utils import DateUtil

    def positions(board):
        values = {}
        for house in board.thapNhiCung[1:]:
            for star in house.cungSao:
                values[star['saoID']] = (house.cungSo-1, star['saoDacTinh'] or '-')
                star['saoDacTinh'] = None
        return values

    def observed(date, gender):
        result = {}
        for key, name in [(7,'ThienPhu'), (55,'LinhTinh'), (56,'HoaTinh'), (57,'VanXuong'),
                          (58,'VanKhuc'), (59,'ThienKhoi'), (60,'ThienViet')]:
            star = getattr(sao, 'Sao'+name)
            star.trang_thai = TrangThai.NONE
            branch = star.an_sao(date, cur_year=2024, gender=gender)-1
            result[key] = (branch, star.trang_thai.value or '-')
        return result

    counts = Counter()
    changes = Counter()
    old = {tuple(r['input']):r for r in data}
    inputs = json.loads(Path('tests/fixtures/malefics.json').read_text())['rows']
    for row in inputs:
        y,m,d,g = row['input']
        day,month,year,leap = S2L(d,m,y,7)
        lunar = DateUtil.solar_to_lunar(SolarDate(y,m,d,0,0),7)
        if (year,month,day) != (lunar.year,lunar.month,lunar.day):
            raise ValueError('Calendar mismatch')
        for h in range(12):
            date = SolarDate(y,m,d,h*2,0)
            board = lapDiaBan(diaBan,day,month,year,h+1,g,False,7)
            sky = lapThienBan(day,month,year,h+1,g,'',board,False,7)
            a = positions(board)
            b = observed(date,g)
            left = labels(dict(element=nguHanh(sky.menh)['tenHanh'],cuc=sky.tenCuc))
            right = labels(dict(element=TuViUtil.tim_menh(date).split()[-1],cuc=TuViUtil.tim_cuc(date)))
            if left != right:
                raise ValueError('Different element inputs')
            conflict = sinhKhac(*left) != horoscope(*right)
            counts['cases'] += 1
            counts['element_conflict'] += conflict
            if conflict:
                counts['pair_'+names[left[0]-1]+'_'+names[left[1]-1]] += 1
            key = (y,m,d,h,g)
            if key in old:
                counts['R17_unique_inputs'] += 1
                counts['R17_conflict'] += conflict
            for star in b:
                counts[f'pos_diff_{star}'] += a[star][0] != b[star][0]
                counts[f'one_missing_{star}'] += (a[star][1]=='-') != (b[star][1]=='-')
                if '-' not in [a[star][1],b[star][1]]:
                    counts[f'grade_diff_{star}'] += a[star][1] != b[star][1]
            if a[59][0] != b[59][0]:
                swapped = a[59][0]==b[60][0] and a[60][0]==b[59][0]
                counts['khoi_viet_swapped' if swapped else 'khoi_viet_other'] += 1
            if leap:
                nxt = lapDiaBan(diaBan,day,month%12+1,year+int(month==12),h+1,g,False,7)
                sky2 = lapThienBan(day,month%12+1,year+int(month==12),h+1,g,'',nxt,False,7)
                c = positions(nxt)
                pair2 = labels(dict(element=nguHanh(sky2.menh)['tenHanh'],cuc=sky2.tenCuc))
                risk = sinhKhac(*pair2) != horoscope(*pair2)
                for policy in (['next','split'] if day>=16 else ['next']):
                    changes[policy,conflict,risk] += 1
                for star in b:
                    counts[f'next_month_diff_{star}'] += a[star][0] != c[star][0]
    print('Expanded UTC+7 origin · two pinned Python sources')
    for k,n in sorted(counts.items()):
        print(k,n)
    print('Same lasotuvi input pair evaluated by both relation functions, no horoscope month override')
    print('policy origin_conflict effective_conflict cases')
    for k,n in sorted(changes.items()):
        print(*k,n)


if __name__ == '__main__':
    expanded()
