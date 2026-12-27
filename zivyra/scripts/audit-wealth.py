"""Count only the 13 anchor/cycle IDs. The last character is the ID 19 control."""
from collections import defaultdict
from pathlib import Path
import argparse
import csv
import json
import sys

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--stars', action='store_true', help='Inspect coverage per identity, including the control')
args = parser.parse_args()
data = json.loads(Path('tests/fixtures/wealth.json').read_text())
ids, rows = data['ids'], data['rows']
if ids != [27, 109, *range(28, 39), 19]:
    raise ValueError('Unexpected membership')
stems = 'Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split()
branches = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split()
twins = {tuple(r['input']): r for r in rows}
groups = defaultdict(list)


def step(code):
    if code[0] != code[1] or len(code) != 28:
        raise ValueError('Anchor not shared or invalid record')
    deltas = {(int(code[i+1],12)-int(code[i],12))%12 for i in range(1,12)}
    if deltas not in ({1},{11}):
        raise ValueError('Broken cycle')
    return deltas.pop()


for r in rows:
    y,m,d,leap = r['lunar']
    g = r['input'][3]
    sex = 'nam' if g == 1 else 'nữ'
    name = ('Âm ' if y%2 else 'Dương ') + sex
    a,b = r['origin'],r['reference']
    # The exporter checks equality over 12 hours before compacting each record.
    for h in branches:
        for label in ['all',name,'hour '+h,'stem '+stems[(y-4)%10], 'year '+branches[(y-4)%12],
                      'month '+str(m),'leap' if leap else 'ordinary']:
            groups['schools',label].append((a,b))
        for policy, shift in [('origin', False), ('prev', False), ('split', leap and d >= 16), ('next', leap)]:
            effective = m % 12 + 1 if shift else m
            groups[policy, 'effective month '+str(effective)].append((a, r['next'] if shift else a))
        if leap:
            groups['next','all'].append((a,r['next']))
            if d >= 16:
                groups['split','all'].append((a,r['next']))
        if g==1:
            other = twins[(*r['input'][:3],-1)]
            for source in ['origin','reference']:
                groups['gender_'+source,'all'].append((r[source],other[source]))

writer = csv.writer(sys.stdout, lineterminator='\n')
if args.stars:
    writer.writerow(['id', 'role', 'cases', 'position_changes', 'shared_grades', 'grade_changes',
                     'only_lasotuvi', 'only_horoscope', 'neither'])
    entries = groups['schools','all']
    for i, star in enumerate(ids):
        grades = [(a[i+14], b[i+14]) for a,b in entries]
        shared = [(x,y) for x,y in grades if '-' not in (x,y)]
        role = 'anchor' if i == 0 else 'control' if star == 19 else 'cycle'
        writer.writerow([star,role,len(entries),sum(a[i]!=b[i] for a,b in entries),
                         len(shared),sum(x!=y for x,y in shared),
                         sum(x!='-' and y=='-' for x,y in grades),
                         sum(x=='-' and y!='-' for x,y in grades),
                         sum(x==y=='-' for x,y in grades)])
    sys.exit(0)
writer.writerow(['comparison','group','cases','left_forward','left_reverse','direction_changes',
                 'positions','position_changes','shared_grades','grade_changes','only_left','only_right',
                 'neither','left_19_38_same_branch','control_19_changes',*['moved_'+str(i) for i in ids[:-1]]])
for key,entries in groups.items():
    n = len(entries)
    forward = sum(step(a)==1 for a,b in entries)
    changed = sum(step(a)!=step(b) for a,b in entries)
    pos = [sum(a[i]!=b[i] for a,b in entries) for i in range(13)]
    grades = [(a[i],b[i]) for a,b in entries for i in range(14,27)]
    shared = [(x,y) for x,y in grades if '-' not in (x,y)]
    writer.writerow([*key,n,forward,n-forward,changed,n*13,sum(pos),len(shared),
                     sum(x!=y for x,y in shared),sum(x!='-' and y=='-' for x,y in grades),
                     sum(y!='-' and x=='-' for x,y in grades),sum(x==y=='-' for x,y in grades),
                     sum(a[12]==a[13] for a,b in entries),sum(a[13]!=b[13] for a,b in entries),*pos])
