"""R21. Inspect the pinned Python sample, without importing the JS engine."""
import csv
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path

data = json.loads(Path('tests/fixtures/thai-tue.json').read_text())
ids = data['ids']
if ids != [*range(15, 27), 38] or data['annualIds'] != [15, 17, 23]:
    raise ValueError('Unexpected cycle or annual members')
rows = data['rows']
by_input = {tuple(r['input']): r for r in rows}
if len(rows) != len(by_input):
    raise ValueError('Duplicate fixture row')
stems = 'Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split()
branches = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split()
groups = defaultdict(Counter)
columns = ('slots position_changes left_grades right_grades both_grades grade_changes '
           'neither right_only left_only').split()


def audit(key, x, y, indices=range(12)):
    counts = groups[key]
    counts['cases'] += 1
    counts['quan_same'] += x[4] == x[12]
    counts['control_moves'] += x[12] != y[12]
    for i in indices:
        left, right = x[13+i], y[13+i]
        counts['slots'] += 1
        counts['position_changes'] += x[i] != y[i]
        counts['left_grades'] += left != '-'
        counts['right_grades'] += right != '-'
        if '-' not in (left, right):
            counts['both_grades'] += 1
            counts['grade_changes'] += left != right
        elif left == right:
            counts['neither'] += 1
        else:
            counts['right_only' if left == '-' else 'left_only'] += 1


for r in rows:
    year, month, day, leap = r['lunar']
    sex = r['input'][3]
    x, y = r['origin'], r['reference']
    stem, branch = stems[(year-4) % 10], branches[(year-4) % 12]
    label = ('Âm ' if year % 2 else 'Dương ') + ('nam' if sex == 1 else 'nữ')
    for code in [x, y, *([r['next']] if leap else [])]:
        if len(code) != 26 or any(int(code[i], 12) != (year-4+i) % 12 for i in range(12)):
            raise ValueError('Unexpected birth anchor or order')
    # reference-minors.py collapses hours only after verifying all twelve.
    for hour in branches:
        for name in ('all', label, 'hour '+hour, 'stem '+stem, 'year '+branch,
                     'pair '+stem+' '+branch, 'month '+str(month), 'leap' if leap else 'ordinary'):
            audit(('schools', name), x, y)
        for i, star in enumerate(ids):
            audit(('star' if i < 12 else 'control', str(star)), x, y, [i])
        if sex == 1:
            other = by_input[(*r['input'][:3], -1)]
            for source in ('origin', 'reference'):
                audit(('gender', source), r[source], other[source])
        for policy, shift in [('origin', False), ('prev', False),
                              ('split', leap and day >= 16), ('next', leap)]:
            selected = r['next'] if shift else x
            effective = month % 12 + 1 if shift else month
            audit((policy, 'effective '+str(effective)), x, selected)
            if shift:
                audit((policy, 'shifted'), x, selected)

out = csv.writer(sys.stdout, lineterminator='\n')
out.writerow(['comparison', 'group', 'cases', *columns, 'quan_same', 'control_moves'])
for key, values in groups.items():
    out.writerow([*key, values['cases'], *(values[c] for c in columns),
                  values['quan_same'], values['control_moves']])
