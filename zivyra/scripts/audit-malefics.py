"""R19. Compute deltas from frozen Python data alone. Groups overlap."""
import csv
from collections import defaultdict
import json
from pathlib import Path
import sys

data = json.loads(Path('tests/fixtures/malefics.json').read_text())
ids = data['ids']
hours = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split()
sex = {1: 'nam', -1: 'nữ'}
rows = data['rows']
twins = {tuple(r['input']): r for r in rows}
if len(twins) != len(rows):
    raise ValueError('Duplicate date and gender')
groups = defaultdict(list)
grades = defaultdict(set)
for r in rows:
    year, month, day, leap = r['lunar']
    g = r['input'][3]
    gender = ('Âm ' if year % 2 else 'Dương ') + sex[g]
    branch = hours[(year-4) % 12]
    for h, (a, b) in enumerate(zip(r['origin'], r['reference'], strict=True)):
        for code, source in [(a, 'origin'), (b, 'reference')]:
            for i, star in enumerate(ids):
                grades[star, source, code[i]].add(code[i+6])
        for label in ['all', gender, 'year '+branch, 'year '+branch+' '+sex[g],
                      'hour '+hours[h], 'leap' if leap else 'ordinary', 'month '+str(month)]:
            groups['schools', label].append((a, b))
        if leap:
            groups['next', 'all'].append((a, r['next'][h]))
            if day >= 16:
                groups['split', 'all'].append((a, r['next'][h]))
        if g == 1:
            other = twins[(*r['input'][:3], -1)]
            for source in ['origin', 'reference']:
                groups['gender_'+source, 'all'].append((r[source][h], other[source][h]))

out = csv.writer(sys.stdout, lineterminator='\n')
out.writerow(['comparison','group','cases','positions','moved','grades_changed','grades_changed_in_place',
              *['pos_'+str(i) for i in ids], *['grade_'+str(i) for i in ids]])
for key, entries in groups.items():
    delta = [sum(a[i] != b[i] for a,b in entries) for i in range(12)]
    in_place = sum(a[i] == b[i] and a[i+6] != b[i+6] for a,b in entries for i in range(6))
    out.writerow([*key,len(entries),6*len(entries),sum(delta[:6]),sum(delta[6:]),in_place,*delta])
for star in ids:
    for source in ('origin', 'reference'):
        by_branch = [grades[star,source,key] for key in '0123456789AB']
        if any(len(cell)>1 for cell in by_branch):
            raise ValueError('Unstable grade at same branch')
        print(star, source, ''.join(next(iter(cell), '-') for cell in by_branch), file=sys.stderr)
