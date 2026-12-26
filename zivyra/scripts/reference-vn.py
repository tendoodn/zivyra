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
from lasotuvi.Lich_HND import S2L
if '--calendar' in sys.argv:
    date = datetime.date(1976,1,1)
    while date.year<=2050:
        print(date,*S2L(date.day,date.month,date.year,7))
        date+=datetime.timedelta(days=1)
    sys.exit()
samples = [(1984+i,(i%12)+1,(i*7)%28+1,i%12,1 if i<12 else -1) for i in range(24)]
samples += [(1978,10,1,6,1),(1985,3,21,0,-1),(2025,8,9,9,1),(2025,8,9,9,-1)]
rows=[]
for i,(y,m,d,h,g) in enumerate(samples):
    ld,lm,ly,leap=S2L(d,m,y,7)
    policy='split' if i==27 else 'origin-month'
    # Explicit split fixture uses a preselected effective month 7 (day 16 of leap 6).
    em=7 if policy=='split' else lm
    board=lapDiaBan(diaBan,ld,em,ly,h+1,g,False,7)
    cm,cy,by=ngayThangNamCanChi(ld,em,ly,False)
    # The reference mutates global star objects. Clear optional brightness between cases.
    houses=board.thapNhiCung[1:]
    stars=sorted((s['saoID'],p.cungSo-1,s['saoDacTinh'] or '-') for p in houses for s in p.cungSao)
    assert [a for a,b,c in stars]==list(range(1,110))
    branches=[v['tenChi'] for v in diaChi[1:]]
    rows.append(dict(input=[y,m,d,h,g,policy], lunar=[ly,lm,ld,leap], stems=[cy-1,by-1,cm-1,*[v-1 for v in canChiNgay(d,m,y)]],
        element=nguHanhNapAm(by,cy),menh=board.cungMenh-1,than=board.cungThan-1,
        palaces=[p.cungChu.lower() for p in houses],decades=[p.cungDaiHan for p in houses],
        minor=[branches.index(p.cungTieuHan) for p in houses],
        tuan=[p.cungSo-1 for p in houses if hasattr(p,'tuanTrung')],triet=[p.cungSo-1 for p in houses if hasattr(p,'trietLo')],
        positions=[b for a,b,c in stars],brightness=''.join(c for a,b,c in stars)))
    for p in houses:
        for star in p.cungSao:
            star['saoDacTinh']=None
print('[\n'+',\n'.join(json.dumps(row,ensure_ascii=False) for row in rows)+'\n]')
