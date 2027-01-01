"""Compare two sets of fictional samples, including all twelve R51 review cues."""
from importlib import import_module
from pathlib import Path
import re
import sys

audit = import_module('audit-plain')
previous, current = map(Path, sys.argv[1:])
notes = ['# Đọc lại các đoạn cách nhau mười hai năm',
         'Mỗi cặp cùng người, cùng chủ đề ở phần 3. Tỉ lệ là số từ khác nhau có mặt trong cả hai đoạn chia cho số từ khác nhau của hai đoạn gộp lại. Đã bỏ tên, năm, tuổi và chủ đề. Chỉ số giúp tìm chỗ cần đọc, không đánh giá được lời văn hay hay dở.']
cases = [('Bình', y) for y in (2050, 2071, 2076)]
extra = [('Chi', y) for y in (2032, 2039, 2049, 2051, 2075, 2077)]


def compare(path):
    parser = audit.Reader()
    parser.feed(path.read_text())
    records = {}
    for i, text in parser.rows:
        m = audit.HEADER.match(text)
        if m and i == 3:
            name, y, age, theme, body = m.groups()
            records[name, int(y)] = age, theme, body
    return records, [text for _, text in parser.rows]


def similarity(rows):
    a, b = (set(re.findall(r'\w+', row[2].lower())) for row in rows)
    return len(a & b) / len(a | b)


print('Excess sentences >=10 tokens, monthly subset, same sentence across 12 years, Jaccard >=60%, pairs')
count = 0
for n, book in enumerate(['Tron-Doi', 'Duyen-Phan', 'Gia-Dinh', 'Gia-Dinh-4', 'Gia-Dinh-5'], 1):
    rel = Path('pho-thong' if n <= 3 else 'gia-dinh') / ('Sach-' + book + '.fragment')
    paths = [root / rel for root in [previous, current]]
    before, after = [audit.measure(f, n) for f in paths]
    print(book, before, '->', after, flush=True)
    old, _ = compare(paths[0])
    new, lines = compare(paths[1])
    assert len(new) == n * 90 and old.keys() == new.keys()
    assert all(new[k][:2] == old[k][:2] for k in old)
    assert not after[2] and not after[3]
    paragraphs = [s for s in lines if len(s.split()) >= 25]
    assert len(set(paragraphs)) == len(paragraphs)
    for line in lines:
        assert not re.search(r'\b(thử|biết|tập|tự|để|nên|hãy) \1\b|\?|undefined|NaN', line, re.I), line
    if n < 4:
        continue
    notes.append(f'## [Gia Đình {n} người]({rel.with_suffix(".pdf")})')
    for who, y in cases + (extra if n == 5 else []):
        count += 1
        a, b = ([edition[who, year] for year in [y, y+12]] for edition in (old, new))
        notes.append(f'### {count}. {who} · {b[0][1]} · {similarity(a):.0%} → {similarity(b):.0%}')
        for j, year in enumerate((y, y+12)):
            notes.append(f'**{year} · {b[j][0]} tuổi mụ**')
            notes.append(f'- {previous.parent.name} · ' + a[j][2] + f'\n- {current.parent.name} · ' + b[j][2])
assert count == 12
(current / 'ra-soat.md').write_text('\n\n'.join(notes) + '\n')
print('PASS 12 review positions, 1350 annual entries, 1170 comparisons')
