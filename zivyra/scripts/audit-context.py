"""Compare recorded HOLD cases with local upstream tables. Never an oracle."""
import json
import re
from collections import Counter
from pathlib import Path

lib = Path('../lib/ziwei')
fixtures = Path('tests/fixtures')
tables = (lib/'school-tables.generated.ts').read_text()
defaults = (lib/'algorithm.ts').read_text().split('const DEFAULT_BRIGHTNESS:', 1)[1].split('};', 1)[0]
stems = 'Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split()
branches = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split()


def fixture(name):
    return json.loads((fixtures/(name+'.json')).read_text())


def table(key, size):
    match = re.search(r'^\s*'+key+r': (\[\[.*?\]\])', tables, re.M)
    values = json.loads(match[1])[1:]
    if len(values) != size or any(len(v) != 2 or not all(1 <= i <= 12 for i in v) for v in values):
        raise ValueError('Unexpected upstream table '+key)
    return [tuple(i-1 for i in v) for v in values]


def unique(items):
    data = set(items)
    if len(data) != 1:
        raise ValueError('Uncovered or inconsistent group '+str(data))
    return data.pop()


def show(pair):
    return '/'.join(branches[i] for i in pair)


for name, keys, labels, mod, refs, starts in [
    ('minors', (59,60), stems, 10, ['KY_ARR'+str(i) for i in range(1,5)], False),
    ('malefics', (56,55), branches, 12, ['HL'], True),
]:
    data = fixture(name)
    columns = [table(ref, mod) for ref in refs]
    print(name, 'at Tý' if starts else 'all hours', 'lasotuvi horoscope', *refs)
    for j, label in enumerate(labels):
        group = [r for r in data['rows'] if (r['lunar'][0]-4) % mod == j]
        source = [unique(tuple(int(code[data['ids'].index(i)], 12) for i in keys)
                         for r in group for code in r[side][:1 if starts else 12])
                  for side in ['origin','reference']]
        print(label, *map(show, source), *(show(col[j]) for col in columns))

print('Raw grades by branch. No crosswalk between scales.')
majors = fixture('majors')
minors = fixture('minors')
for star, cn in [(7, '天府'), (57, '文昌'), (58, '文曲')]:
    match = re.search("'"+cn+r"': (\[.*?\])", defaults)
    upstream = json.loads(match[1].replace("'", '"')) if match else None
    for j, label in enumerate(branches):
        def values(side):
            if star == 7:
                return [r[side]['grades'][6] for r in majors if r[side]['major'][6] == j]
            return [code[14+star-57] for r in minors['rows'] for code in r[side]
                    if int(code[minors['ids'].index(star)], 12) == j]
        print(star, label, *(unique(values(s)) for s in ['origin','reference']),
              upstream[(j-2)%12] if upstream else 'no override')

print('R17 birth element -> class. Counts by stem and sex, source labels verbatim.')
conflicts = Counter()
for r in majors:
    a, b = r['origin'], r['reference']
    if a['element']=='Thủy' and a['cuc'].startswith('Hỏa '):
        conflicts[stems[(r['lunar'][0]-4)%10],r['input'][-1],a['relation'],b['relation']] += 1
for k,v in conflicts.items():
    print(*k,v)
print('Total',sum(conflicts.values()))
