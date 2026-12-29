"""Offline R18–R21, R25–R32 exporter. See docs/R28-QA.md for input and licenses."""
import json
from pathlib import Path
import subprocess
import sys

import argparse
parser = argparse.ArgumentParser()
parser.add_argument('vn', type=Path)
parser.add_argument('other', type=Path)
profile = parser.add_mutually_exclusive_group()
profile.add_argument('--malefics', action='store_true')
profile.add_argument('--wealth', action='store_true')
profile.add_argument('--thai-tue', action='store_true')
profile.add_argument('--life', action='store_true')
profile.add_argument('--year-stars', action='store_true')
profile.add_argument('--khoc-hu', action='store_true')
profile.add_argument('--phuong', action='store_true')
profile.add_argument('--tai-tho', action='store_true')
profile.add_argument('--quan-phuc', action='store_true')
profile.add_argument('--giai', action='store_true')
profile.add_argument('--duc', action='store_true')
args = parser.parse_args()
ungraded_pair = args.duc or args.giai or args.phuong or args.quan_phuc or args.tai_tho
vn, other = args.vn.resolve(), args.other.resolve()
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
graded = [2, 3]
if args.malefics:
    ids = [53, 54, 52, 51, 56, 55]
    names = 'DiaKhong DiaKiep KinhDuong DaLa HoaTinh LinhTinh'.split()
    graded = list(range(6))
if args.wealth:
    # First is the anchor. Then all 12 members in order. Last is the
    # similarly named star in the Thái Tuế cycle, strictly a control.
    ids = [27, 109, *range(28, 39), 19]
    names = ('LocTon BacSy LucSi ThanhLong TieuHao TuongQuan TauThu PhiLiem '
             'HiThan BenhPhu DaiHao PhucBinh QuanPhur QuanPhuf').split()
if args.thai_tue:
    # QuanPhuf (19) belongs to this cycle. QuanPhur (38) is the control.
    ids = [*range(15, 27), 38]
    names = ('ThaiTue ThieuDuong TangMon ThieuAm QuanPhuf TuPhu TuePha LongDuc '
             'BachHo PhucDuc DieuKhach TrucPhu QuanPhur').split()
if args.life:
    from lasotuvi import Sao as vn_stars
    from lasotuvi.App import timCuc, nguHanh, ngayThangNamCanChi
    from core.tuvi.utils import TuViUtil
    ids = list(range(39, 51))
    names = 'TruongSinh MocDuc QuanDoi LamQuan DeVuong Suy Benh Tu Mo Tuyet Thai Duong'.split()
    local = {obj.saoID: obj.saoTen for obj in vars(vn_stars).values() if isinstance(obj, vn_stars.Sao)}
if args.year_stars or args.khoc_hu or ungraded_pair:
    from lasotuvi import Sao as vn_stars
    if args.tai_tho:
        ids, names = [86, 87], ["ThienTai", "ThienTho"]
    elif args.quan_phuc:
        ids, names = [100, 101], ["ThienQuan", "ThienPhuc"]
    elif args.phuong:
        ids, names = [83, 64], ['GiaiThan', 'PhuongCac']
    elif args.giai:
        ids, names = [81, 82], ['ThienGiai', 'DiaGiai']
    elif args.duc:
        ids, names = [71, 72, 24, 20], ['ThienDuc', 'NguyetDuc', 'PhucDuc', 'TuPhu']
    elif args.khoc_hu:
        ids, names = [69, 70], ['ThienKhoc', 'ThienHu']
    else:
        ids = [98, 78, 79, 80, 104, 105]
        names = 'ThienMa DaoHoa HongLoan ThienHy KiepSat HoaCai'.split()
    local = {obj.saoID: obj.saoTen for obj in vars(vn_stars).values() if isinstance(obj, vn_stars.Sao)}
    annual = [(i, getattr(sao, 'SaoLuu' + name)) for i, name in zip(ids, names)
              if hasattr(sao, 'SaoLuu' + name)]
    if [i for i, _ in annual] != ([] if ungraded_pair else [69, 70] if args.khoc_hu else [98, 78, 79]):
        raise ValueError('Recheck annual coverage')
classes = [getattr(sao, 'Sao'+name) for name in names]


def encode(values):
    # Each character is a zero-based branch in base 12, followed by grades.
    pos, grades = zip(*values)
    if any(x not in range(12) for x in pos):
        raise ValueError('Invalid branch')
    if args.life:
        if sorted(pos) != list(range(12)) or any(grades):
            raise ValueError('Not a full ungraded life cycle')
        return ''.join('0123456789AB'[i] for i in pos)
    if args.wealth or args.thai_tue or args.year_stars or args.khoc_hu or ungraded_pair:
        if len(values) != len(ids) or any(g and g not in ('Đ','H','M','B','V') for g in grades):
            raise ValueError('Unknown identity or grade')
        return ''.join('0123456789AB'[i] for i in pos) + ''.join(v or '-' for v in grades)
    if [i for i, grade in enumerate(grades) if grade] != graded:
        raise ValueError('Unexpected brightness coverage')
    return ''.join('0123456789AB'[i] for i in pos) + ''.join(grades[i] for i in graded)


def first(day, month, year, h, gender):
    board = lapDiaBan(diaBan, day, month, year, h+1, gender, False, 7)
    stars = {}
    for house in board.thapNhiCung[1:]:
        for star in house.cungSao:
            if (args.thai_tue or args.life or args.year_stars or args.khoc_hu or ungraded_pair) and star['saoID'] in ids and star['saoID'] in stars:
                raise ValueError('Duplicate star identity')
            stars[star['saoID']] = (house.cungSo-1, star['saoDacTinh'])
            star['saoDacTinh'] = None
    code = encode([stars[key] for key in ids])
    if args.life:
        _, can, _ = ngayThangNamCanChi(day, month, year, False, 7)
        number = nguHanh(timCuc(board.cungMenh, can))['cuc']
        code = '0123456789AB'[board.cungMenh-1] + str(number) + code
    return code


def observe(date, h, gender, year, stars):
    birth = SolarDate(*date, 2*h, 0)
    results = []
    for star in stars:
        star.trang_thai = TrangThai.NONE
        branch = star.an_sao(birth, cur_year=year, gender=gender)-1
        results.append((branch, star.trang_thai.value))
    return results


def second(date, h, gender, year=2024):
    code = encode(observe(date, h, gender, year, classes))
    if args.life:
        birth = SolarDate(*date, 2*h, 0)
        number = ['Thuỷ nhị cục', 'Mộc tam cục', 'Kim tứ cục', 'Thổ ngũ cục',
                  'Hoả lục cục'].index(TuViUtil.tim_cuc(birth)) + 2
        code = '0123456789AB'[TuViUtil.tim_vi_tri_menh(birth)-1] + str(number) + code
    return code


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
    if args.wealth or args.thai_tue or args.year_stars or args.khoc_hu or (ungraded_pair and not args.tai_tho):
        # Lossless only after checking each source across all 12 hours.
        for key in ('origin', 'reference', 'next'):
            if key not in result:
                continue
            series = result[key]
            if len(series) != 12 or len(set(series)) != 1:
                raise ValueError(f'{key}: retain hourly variation before exporting')
            result[key] = series[0]
    if args.thai_tue:
        # Contrast two explicit observation years. No current-clock inputs.
        flow = (sao.SaoLuuThaiTue, sao.SaoLuuTangMon, sao.SaoLuuBachHo)
        result['annual'] = []
        for age in (1, 2):
            target = year + age - 1
            samples = [[branch for branch, _ in observe((y,m,d), h, gender, target, flow)]
                       for h in range(12)]
            if any(value != samples[0] for value in samples):
                raise ValueError('Annual placements depend on hour')
            result['annual'].append([target, *samples[0]])
            if second((y,m,d), 0, gender, target) != result['reference']:
                raise ValueError('Observation year changed a natal placement')
    if ungraded_pair:
        # No explicit annual classes. Vary the observation year without creating a flow.
        for age in (1, 2, 120):
            for h in range(12):
                if second((y, m, d), h, gender, year + age - 1) != (result["reference"][h] if args.tai_tho else result["reference"]):
                    raise ValueError('Natal values changed with observation year')
    if args.year_stars or args.khoc_hu:
        result['annual'] = []
        ages = range(1, 121) if args.khoc_hu else [*range(1, 14), 120]
        for age in ages:
            target = year + age - 1
            codes = set()
            for h in range(12):
                values = observe((y, m, d), h, gender, target, [star for _, star in annual])
                if any(branch not in range(12) or grade for branch, grade in values):
                    raise ValueError('Invalid annual star or unexpected grade')
                codes.add(''.join('0123456789AB'[branch] for branch, _ in values))
            if len(codes) != 1:
                raise ValueError('Annual placements depend on hour')
            result['annual'].append([target, codes.pop()])
            if age in (1, 120) and second((y, m, d), 0, gender, target) != result['reference']:
                raise ValueError('Observation year changed a natal placement')
        if args.khoc_hu:
            # Keep one cycle only after verifying ten cycles of both stars
            # in all 12 birth hours, including both endpoints.
            cycle = [code for _, code in result['annual']]
            if len(cycle) != 120 or cycle != cycle[:12] * 10:
                raise ValueError('Keep full annual series: period is not twelve')
            result['annual'] = cycle[:12]
    return result


# Expand every unique day/gender in R17 across all 12 branches.
inputs = json.loads(Path('tests/fixtures/majors.json').read_text())
vectors = dict.fromkeys((y, m, d, g) for y, m, d, _, g in (row['input'] for row in inputs))
# Month 12 is absent from R17. Four solar anchors in published.mjs, with synthetic genders.
vectors.update(dict.fromkeys([(2026, 1, 19, 1), (2026, 2, 2, -1), (2027, 1, 8, 1), (2027, 1, 22, -1)]))
if args.malefics or args.wealth or args.thai_tue or args.life or args.year_stars or args.khoc_hu or ungraded_pair:
    # Reuse civil dates only. Both genders for each distinct date.
    dates = dict.fromkeys(key[:3] for key in vectors)
    vectors = [(*date, g) for date in dates for g in (1, -1)]
if args.year_stars or args.khoc_hu or ungraded_pair:
    extra = {}
    if args.phuong or args.quan_phuc or args.tai_tho:
        from lasotuvi.AmDuong import nguHanh as element
        extra['elements'] = [[element(obj.saoNguHanh)['tenHanh'] for obj in
                              [getattr(vn_stars, "sao" + name) for name in names]],
                             [c.ngu_hanh.name for c in classes]]
    print(json.dumps({**extra, 'ids': ids, 'local': [local[i] for i in ids],
                      'labels': [c.name for c in classes],
                      'annualIds': [i for i, _ in annual],
                      'annualLabels': [star.name for _, star in annual]},
                     ensure_ascii=False)[:-1]+',"rows":[')
elif args.life:
    print(json.dumps({'ids': ids, 'local': [local[i] for i in ids],
                      'labels': [c.name for c in classes]}, ensure_ascii=False)[:-1]+',"rows":[')
elif args.thai_tue:
    print(json.dumps({'ids': ids, 'labels': [c.name for c in classes],
                      'annualIds': [15,17,23]}, ensure_ascii=False)[:-1]+',"rows":[')
else:
    print('{"ids":'+json.dumps(ids)+',"rows":[')
print(',\n'.join(json.dumps(project(v), ensure_ascii=False, separators=(',', ':')) for v in vectors))
print(']}')
