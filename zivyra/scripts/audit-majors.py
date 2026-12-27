"""Compare frozen Python results only. No JS or birth data from the application."""
from collections import Counter
import csv
import json
from pathlib import Path
import sys

rows = json.loads(Path('tests/fixtures/majors.json').read_text())
stems = 'Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split()


def normalize(name):
    return name.replace('Hoả', 'Hỏa').replace('Thuỷ', 'Thủy').replace('Cục', 'cục')


def relation(value):
    return {'Bản Mệnh sinh Cục': 'Mệnh sinh Cục', 'Cục sinh Bản mệnh': 'Cục sinh Mệnh',
            'Bản Mệnh khắc Cục': 'Mệnh khắc Cục', 'Cục khắc Bản Mệnh': 'Cục khắc Mệnh',
            'Cục hòa Bản Mệnh': 'Mệnh Cục bình hòa', 'Mệnh Cục bình hoà': 'Mệnh Cục bình hòa'}.get(value, value)


def compare(a, b):
    positions = list(zip(a['major'], b['major'], strict=True))
    grades = list(zip(a['grades'], b['grades'], strict=True))
    if len(positions) != 14 or len(grades) != 14:
        raise ValueError('Expected 14 major stars')
    moved = sum(x != y for x, y in positions)
    missing = sum('-' in pair for pair in grades)
    changed = sum(x != y for x, y in grades if '-' not in (x, y))
    return Counter(cases=1, positions=len(positions), moved=moved, charts_moved=int(moved > 0),
                   grades=14-missing, missing=missing, grades_changed=changed,
                   element=int(normalize(a['element']) != normalize(b['element'])),
                   cuc=int(normalize(a['cuc']) != normalize(b['cuc'])),
                   relation=int(relation(a['relation']) != relation(b['relation'])))


writer = csv.writer(sys.stdout, lineterminator='\n')
fields = list(compare(rows[0]['origin'], rows[0]['reference']))
writer.writerow(['comparison', 'stem', *fields])
for scenario in ('schools_origin', 'lasotuvi_split_shifted', 'lasotuvi_next_shifted'):
    total = Counter()
    for i, label in enumerate(stems):
        counts = Counter()
        for row in rows:
            year, month, day, leap = row['lunar']
            if (year-4) % 10 != i:
                continue
            if scenario == 'schools_origin':
                second = row['reference']
            elif leap and (scenario == 'lasotuvi_next_shifted' or day >= 16):
                second = row['next']
            else:
                continue
            counts.update(compare(row['origin'], second))
        total.update(counts)
        writer.writerow([scenario, label, *(counts[key] for key in fields)])
    writer.writerow([scenario, 'TOTAL', *(total[key] for key in fields)])
