"""R13/R16, offline. Extract host tables at two fixed revisions and run Python lasotuvi
on the existing synthetic inputs or on leap-month boundaries (--leaps). No ZIVYRA or generated JS result is imported.
MIT and Apache-2.0 sources documented in docs/R13-QA.md.
"""
from datetime import date, timedelta
import json
import re
import subprocess
import sys
from pathlib import Path

vn, other = [Path(p).resolve() for p in sys.argv[1:3]]
leaps = sys.argv[3:] == ["--leaps"]
if sys.argv[3:] and not leaps:
    raise ValueError("Use --leaps or omit the flag")
rev = 'ace8379a3ea033674e8a9096f5b98a9e2041eace'
vectors = json.loads(Path('tests/fixtures/horoscope.json').read_text())


def pinned(root, commit, file):
    def git(*args):
        return subprocess.check_output(['git', *args], cwd=root, text=True).strip()
    if git('rev-parse', 'HEAD') != commit or git('status', '--porcelain'):
        raise ValueError('Reference is modified or at the wrong revision')
    return git('show', commit + ':' + file)


app = pinned(vn, rev, 'lasotuvi/App.py')
sao = pinned(other, vectors['revision'], 'core/tuvi/stars/sao.py')
sys.path.insert(0, str(vn))
from lasotuvi.App import lapDiaBan
from lasotuvi.DiaBan import diaBan
from lasotuvi.Lich_HND import S2L

# Read host identifiers from both programs, even if two stars share a branch.
order = ('Loc', 'Quyen', 'Khoa', 'Ky')
hosts = {}
for marker in order:
    first = re.findall(r'viTriHoa'+marker+r' = vi[Tt]ri(\w+)', app)
    block = sao.split('class SaoHoa'+marker+'(Sao):')[1].split('\nclass ')[0]
    second = re.findall(r'\d+: Sao(\w+)\.an_sao', block)
    assert len(first) == len(second) == 10
    hosts[marker] = [first, second]


def project(day, month, year, hour, gender):
    board = lapDiaBan(diaBan, day, month, year, hour+1, gender, False, 7)
    positions = {star['saoID']: p.cungSo-1 for p in board.thapNhiCung[1:] for star in p.cungSao}
    return [board.cungMenh-1, board.cungThan-1,
            *[positions[key] for key in (49, 50, 94, 93, 92, 95)]]


def leap_inputs():
    # Scan with Python alone. Hold hour and gender fixed within each leap month.
    current = date(1976, 1, 1)
    step = timedelta(days=1)
    while current.year <= 2050:
        day, month, year, leap = S2L(current.day, current.month, current.year, 7)
        tomorrow = current + step
        if leap and (day in (1, 15, 16) or not S2L(tomorrow.day, tomorrow.month, tomorrow.year, 7)[3]):
            yield dict(input=[current.year, current.month, current.day,
                              (year-1976) % 12, 1 if year%3 else -1, 'origin-month'])
        current = tomorrow


if leaps:
    sys.path.insert(0, str(other))
    from core.date import SolarDate
    from core.utils import DateUtil
    from core.tuvi.utils import TuViUtil as TV
    from core.tuvi.stars import sao

    def horoscope(vector):
        y, m, d, h, gender, _ = vector
        birth = SolarDate(y, m, d, 2*h, 0)
        lunar = DateUtil.solar_to_lunar(birth.empty_hms(), 7)

        def position(star):
            return getattr(sao, 'Sao'+star).an_sao(birth, cur_year=2024, gender=gender)-1

        return dict(input=vector, lunar=[lunar.year, lunar.month, lunar.day],
                    menh=TV.tim_vi_tri_menh(birth)-1, than=TV.tim_vi_tri_than(birth)-1,
                    thai=position('Thai'), duong=position('Duong'),
                    hoa=[position('Hoa'+marker) for marker in order])


rows = []
for entry in leap_inputs() if leaps else vectors['charts']:
    y, m, d, hour, gender, _ = entry['input']
    day, month, year, leap = S2L(d, m, y, 7)
    item = dict(lunar=[year, month, day, leap], origin=project(day, month, year, hour, gender))
    if leap:
        # A controlled alternate month, not a claim about the school's leap rule.
        item['next'] = project(day, month%12+1, year+int(month == 12), hour, gender)
    if leaps:
        item['reference'] = horoscope(entry['input'])
    rows.append(item)
print('{"rows":[' if leaps else '{"hosts":'+json.dumps(hosts, separators=(',', ':'))+',"rows":[')
print(',\n'.join(json.dumps(row, separators=(',', ':')) for row in rows))
print(']}')
