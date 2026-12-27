"""R13, offline. Extract host tables at two fixed revisions and run Python lasotuvi
on the existing synthetic inputs. No ZIVYRA or generated JS result is imported.
MIT and Apache-2.0 sources documented in docs/R13-QA.md.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

vn, other = [Path(p).resolve() for p in sys.argv[1:]]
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


rows = []
for entry in vectors['charts']:
    y, m, d, hour, gender, _ = entry['input']
    day, month, year, leap = S2L(d, m, y, 7)
    item = dict(lunar=[year, month, day, leap], origin=project(day, month, year, hour, gender))
    if leap:
        # A controlled alternate month, not a claim about the school's leap rule.
        item['next'] = project(day, month%12+1, year+int(month == 12), hour, gender)
    rows.append(item)
print('{"hosts":'+json.dumps(hosts, separators=(',', ':'))+',"rows":[')
print(',\n'.join(json.dumps(row, separators=(',', ':')) for row in rows))
print(']}')
