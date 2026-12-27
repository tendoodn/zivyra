"""Offline R18 reference exporter. See docs/R18-QA.md for input and licenses."""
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

from lasotuvi.App import lapDiaBan
from lasotuvi.DiaBan import diaBan
from lasotuvi.Lich_HND import S2L
from core.date import SolarDate
from core.utils import DateUtil
from core.tuvi.stars import sao
from core.tuvi.elements.trangthai import TrangThai

ids = [61, 62, 57, 58, 59, 60, 63, 64, 65, 66, 67, 68, 84, 85]
names = ('TaPhu HuuBat VanXuong VanKhuc ThienKhoi ThienViet LongTri PhuongCac '
         'TamThai BatToa AnQuang ThienQuy ThaiPhu PhongCao').split()
classes = [getattr(sao, 'Sao'+name) for name in names]


def encode(values):
    # Each character is a zero-based branch in base 12, then two grades.
    pos, grades = zip(*values)
    if any(x not in range(12) for x in pos):
        raise ValueError('Invalid branch')
    if [i for i, grade in enumerate(grades) if grade] != [2, 3]:
        raise ValueError('Unexpected brightness coverage')
    return ''.join('0123456789AB'[i] for i in pos) + grades[2] + grades[3]


def first(day, month, year, h, gender):
    board = lapDiaBan(diaBan, day, month, year, h+1, gender, False, 7)
    stars = {}
    for house in board.thapNhiCung[1:]:
        for star in house.cungSao:
            stars[star['saoID']] = (house.cungSo-1, star['saoDacTinh'])
            star['saoDacTinh'] = None
    return encode([stars[key] for key in ids])


def second(date, h, gender):
    birth = SolarDate(*date, 2*h, 0)
    results = []
    for star in classes:
        star.trang_thai = TrangThai.NONE
        branch = star.an_sao(birth, cur_year=2024, gender=gender)-1
        results.append((branch, star.trang_thai.value))
    return encode(results)


def project(vector):
    y, m, d, gender = vector
    day, month, year, leap = S2L(d, m, y, 7)
    lunar = DateUtil.solar_to_lunar(SolarDate(y, m, d, 0, 0), 7)
    if (year, month, day) != (lunar.year, lunar.month, lunar.day):
        raise ValueError('Calendar mismatch')
    result = dict(input=vector, lunar=[year, month, day, leap],
                  origin=[first(day, month, year, h, gender) for h in range(12)],
                  reference=[second((y, m, d), h, gender) for h in range(12)])
    if leap:
        result['next'] = [first(day, month % 12+1, year+int(month == 12), h, gender) for h in range(12)]
    return result


# Expand every unique day/gender in R17 across all 12 branches.
inputs = json.loads(Path('tests/fixtures/majors.json').read_text())
vectors = dict.fromkeys((y, m, d, g) for y, m, d, _, g in (row['input'] for row in inputs))
# Month 12 is absent from R17. Four solar anchors in published.mjs, with synthetic genders.
vectors.update(dict.fromkeys([(2026, 1, 19, 1), (2026, 2, 2, -1), (2027, 1, 8, 1), (2027, 1, 22, -1)]))
print('{"ids":'+json.dumps(ids)+',"rows":[')
print(',\n'.join(json.dumps(project(v), ensure_ascii=False, separators=(',', ':')) for v in vectors))
print(']}')
