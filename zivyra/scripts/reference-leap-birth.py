"""Offline fixture exporter. Pass a clean doanguyen/lasotuvi checkout. No ZIVYRA imports."""
import datetime, json, subprocess, sys
from pathlib import Path
root = Path(sys.argv[1]).resolve()
def git(*args):
    return subprocess.check_output(['git',*args],cwd=root,text=True).strip()
if git('rev-parse','HEAD')!='ace8379a3ea033674e8a9096f5b98a9e2041eace' or git('status','--porcelain'):
    raise ValueError('Unexpected reference revision or edits')
sys.path.insert(0,str(root))
from lasotuvi.App import lapDiaBan
from lasotuvi.DiaBan import diaBan
from lasotuvi.AmDuong import diaChi, canChiNgay, nguHanhNapAm, ngayThangNamCanChi
# Use real solar dates in lasotuvi. Do not pre-select a lunar month for the reference.
branches = [v['tenChi'] for v in diaChi[1:]]
for line in Path(sys.argv[2]).read_text().splitlines():
    iso, day, month, year, leap = line.split()
    if leap != '1' or day not in ('15','16'):
        continue
    date = datetime.date.fromisoformat(iso)
    for h in (1, 6, 11):
        for g in (1, -1):
            board = lapDiaBan(diaBan, date.day, date.month, date.year, h+1, g, True, 7)
            minor = [branches.index(p.cungTieuHan) for p in board.thapNhiCung[1:]]
            print(json.dumps([iso, int(day), int(month), int(year), h, g, board.cungMenh-1, minor]))
