"""Independent results from littleduckcoding/horoscope, Apache-2.0.
Read only the synthetic input vectors from the earlier fixtures. No JS engine calls.
Run with python -B scripts/reference-horoscope.py PATH_TO_CLEAN_REFERENCE
"""
import json
import subprocess
import sys
from pathlib import Path

root = Path(sys.argv[1]).resolve()
revision = '16b26221bd385c970f6dc17b55841da202c69216'


def git(*args):
    return subprocess.check_output(['git', *args], cwd=root, text=True).strip()


if git('rev-parse', 'HEAD') != revision or git('status', '--porcelain'):
    raise ValueError('Wrong reference revision or local edits')
sys.path.insert(0, str(root))
from core.date import SolarDate
from core.utils import DateUtil
from core.tuvi.utils import TuViUtil as TV
from core.tuvi.stars import sao

major = 'TuVi LiemTrinh ThienDong VuKhuc ThaiDuong ThienCo ThienPhu ThaiAm ThamLang CuMon ThienTuong ThienLuong ThatSat PhaQuan'.split()
annual = 'ThaiTue TangMon BachHo ThienHu ThienKhoc ThienMa DaoHoa HongLoan LocTon KinhDuong DaLa ThienKhoi ThienViet'.split()


def result(vector):
    y, m, d, h, gender, _ = vector
    birth = SolarDate(y, m, d, 2*h, 0)
    lunar = DateUtil.solar_to_lunar(birth.empty_hms(), 7)

    def position(star):
        return getattr(sao, 'Sao'+star).an_sao(birth, cur_year=2024, gender=gender)-1

    stars = [position(name) for name in major]
    grades = ''.join(getattr(sao, 'Sao'+name).trang_thai.value or '-' for name in major)
    return dict(input=vector, lunar=[lunar.year,lunar.month,lunar.day],
                menh=TV.tim_vi_tri_menh(birth)-1, than=TV.tim_vi_tri_than(birth)-1,
                cuc=TV.tim_cuc(birth), napAm=TV.tim_menh(birth),
                relation=TV.tim_cuc_menh_sinh_khac(birth), soul=TV.tim_chu_menh(birth),
                body=TV.tim_chu_than(birth), thai=position('Thai'), duong=position('Duong'),
                major=stars, grades=grades, hoa=[position('Hoa'+k) for k in ['Loc','Quyen','Khoa','Ky']])


base = Path(__file__).resolve().parents[1]/'tests/fixtures/vn.json'
vectors = [row['input'] for row in json.loads(base.read_text())]
vectors.extend([2007, 2, d, 6, 1, 'origin-month'] for d in range(17,29))
cycle = []
for year in range(1984, 2044):
    birth = SolarDate(year, 6, 15, 12, 0)
    flow = [getattr(sao, 'SaoLuu'+s).an_sao(birth, cur_year=year, gender=1)-1
            for s in annual+['HoaLoc','HoaQuyen','HoaKhoa','HoaKy']]
    fixed = [getattr(sao, 'SaoLuu'+s).an_sao(SolarDate(1984, 6, 15, 12, 0), cur_year=year, gender=1)-1
             for s in annual+['HoaLoc','HoaQuyen','HoaKhoa','HoaKy']]
    cycle.append(dict(year=year, napAm=TV.tim_menh(birth), stars=flow, fixed=fixed))
    # Same civil month across the cycle, all 12 hour branches.
    vectors.append([year, 6, 15, (year-1984)%12, 1 if year%3 else -1, 'origin-month'])
def rows(values):
    return ',\n'.join(json.dumps(item, ensure_ascii=False, separators=(',', ':')) for item in values)


print('{"revision":"'+revision+'","charts":[')
print(rows(result(v) for v in vectors))
print('],"cycle":[')
print(rows(cycle))
print(']}')
