"""Read only the independent frozen data, grouping by lunar-year stem and hour."""
from pathlib import Path
import csv
import json
import sys

data = json.loads(Path('tests/fixtures/minors.json').read_text())
stems = 'Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split()
hours = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split()
writer = csv.writer(sys.stdout, lineterminator='\n')
writer.writerow(['comparison', 'group', 'cases', 'positions', 'moved', 'grades', 'grades_changed',
                 *['pos_'+str(v) for v in data['ids']], 'grade_57', 'grade_58'])


def emit(label, entries):
    delta = [sum(a[i] != b[i] for a,b in entries) for i in range(16)]
    writer.writerow([scenario,label,len(entries),14*len(entries),sum(delta[:14]),2*len(entries),
                     sum(delta[14:]),*delta])


for scenario in ('schools_origin', 'lasotuvi_split_shifted', 'lasotuvi_next_shifted'):
    groups = {name: [] for name in [*stems, *hours, 'TOTAL']}
    for row in data['rows']:
        year, _, day, leap = row['lunar']
        if scenario == 'schools_origin':
            other = row['reference']
        elif leap and (scenario == 'lasotuvi_next_shifted' or day >= 16):
            other = row['next']
        else:
            continue
        for h, pair in enumerate(zip(row['origin'], other, strict=True)):
            for name in (stems[(year-4)%10], hours[h], 'TOTAL'):
                groups[name].append(pair)
    for name, entries in groups.items():
        emit(name, entries)
