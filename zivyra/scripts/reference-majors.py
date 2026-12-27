"""Offline R17 reference exporter. See docs/R17-QA.md for input and licenses."""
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
from lasotuvi.ThienBan import lapThienBan
from lasotuvi.AmDuong import nguHanh
from lasotuvi.Lich_HND import S2L
from core.date import SolarDate
from core.utils import DateUtil
from core.tuvi.utils import TuViUtil as TV
from core.tuvi.stars import sao

names = ('TuVi LiemTrinh ThienDong VuKhuc ThaiDuong ThienCo ThienPhu ThaiAm '
         'ThamLang CuMon ThienTuong ThienLuong ThatSat PhaQuan').split()


def lasotuvi(day, month, year, hour, gender):
    board = lapDiaBan(diaBan, day, month, year, hour+1, gender, False, 7)
    # Only use fields based on the year and the supplied board. In particular
    # never export today, name, or any day pillar for the alternate month.
    sky = lapThienBan(day, month, year, hour+1, gender, '', board, False, 7)
    stars = {}
    for house in board.thapNhiCung[1:]:
        for star in house.cungSao:
            if star['saoID'] <= 14:
                stars[star['saoID']] = (house.cungSo-1, star['saoDacTinh'] or '-')
            star['saoDacTinh'] = None  # shared mutable objects in this source
    pos, grades = zip(*(stars[i] for i in range(1, 15)))
    return dict(major=pos, grades=''.join(grades), element=nguHanh(sky.menh)['tenHanh'],
                cuc=sky.tenCuc, relation=sky.sinhKhac)


def horoscope(birth, gender):
    stars = [getattr(sao, 'Sao'+name) for name in names]
    pos = [star.an_sao(birth, cur_year=2024, gender=gender)-1 for star in stars]
    grades = ''.join(star.trang_thai.value or '-' for star in stars)
    return dict(major=pos, grades=grades, element=TV.tim_menh(birth).split()[-1],
                cuc=TV.tim_cuc(birth), relation=TV.tim_cuc_menh_sinh_khac(birth))


def project(vector):
    y, m, d, h, gender = vector
    day, month, year, leap = S2L(d, m, y, 7)
    birth = SolarDate(y, m, d, h*2, 0)
    lunar = DateUtil.solar_to_lunar(birth.empty_hms(), 7)
    if (year, month, day) != (lunar.year, lunar.month, lunar.day):
        raise ValueError('Different calendar inputs')
    row = dict(input=vector, lunar=[year, month, day, leap],
               origin=lasotuvi(day, month, year, h, gender), reference=horoscope(birth, gender))
    if leap:
        row['next'] = lasotuvi(day, month % 12+1, year+int(month == 12), h, gender)
    return row


# Only read synthetic inputs. The fields calculated in earlier runs are not answers here.
fixtures = Path('tests/fixtures')
inputs = [row['input'][:5] for row in json.loads((fixtures/'horoscope.json').read_text())['charts']]
inputs.extend(row['reference']['input'][:5] for row in json.loads((fixtures/'leaps.json').read_text())['rows'])
if len(set(map(tuple, inputs))) != len(inputs):
    raise ValueError('Duplicate synthetic input')
print('[\n'+',\n'.join(json.dumps(project(v), ensure_ascii=False, separators=(',', ':')) for v in inputs)+'\n]')
