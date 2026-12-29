"""Extract just the public-domain received text. Offline input pinned by R25.
Keep the main reading of a variant, not its tooltip or editorial commentary.
"""
import csv
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys


class Classic(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.stack = []

    def handle_starttag(self, tag, attrs):
        if tag not in ('span', 'style', 'script', 'sup'):
            return
        attr = dict(attrs)
        if not self.stack:
            if tag == 'span' and attr.get('style') == 'color:blue':
                self.parts.append('')
                self.stack.append(True)
            return
        self.stack.append(self.stack[-1] and tag == 'span' and
                          'variant-tooltip' not in attr.get('class', '').split())

    def handle_endtag(self, tag):
        if self.stack and tag in ('span', 'style', 'script', 'sup'):
            self.stack.pop()

    def handle_data(self, data):
        if self.stack and self.stack[-1]:
            self.parts[-1] += ''.join(data.split())


# Independent order from the stored Chinese edition. Lower trigram comes first.
bits = dict(zip('乾坤兌離震坎艮巽', ['999', '666', '996', '969', '966', '696', '669', '699']))
types = {'6': '六', '9': '九'}
root = Path(sys.argv[1])
with Path('evidence/r25/zhou.csv').open(encoding='utf-8') as f:
    next(f)
    sources = list(csv.DictReader(f))
assert len(sources) == 64
out = []
for i, source in enumerate(sources, 1):
    name = source['name']
    raw = (root / (name + '.html')).read_bytes()
    assert int(source['id']) == i and sha256(raw).hexdigest() == source['sha256'], name
    parser = Classic()
    parser.feed(raw.decode())
    parser.close()
    parts = parser.parts
    assert not parser.stack and parts[0] == '易經：', (name, parts[:1])
    count = 7 if i in (1, 2) else 6
    assert len(parts) == count + (4 if i == 2 else 2)
    statement = ''.join(parts[1:-count])
    lines = parts[-count:]
    sequence = bits[source['lower']] + bits[source['upper']]
    for j, pattern in enumerate(['初{}', '{}二', '{}三', '{}四', '{}五', '上{}']):
        expected = pattern.format(types[sequence[j]])
        # Quẻ Bĩ separates the line number with a comma in this edition.
        assert lines[j].startswith(expected + ('，' if i == 12 else '：')), (name, j, lines[j])
    if i <= 2:
        assert lines[6].startswith(('用九' if i == 1 else '用六') + '：')
    # The first image following 象曰 is the Great Image, not the line comments.
    [image] = re.findall(r'<b>象曰：</b>\s*<ul><li>(.*?)</li>', raw.decode(), re.S)
    for text in [statement, image, *lines]:
        assert text and not re.search(r'[a-zA-Z0-9<>]|一作|\[', text), (name, text)
    out.append(dict(name=name, statement=statement, image=image, lines=lines))
print('[\n' + ',\n'.join(json.dumps(item, ensure_ascii=False, separators=(',', ':')) for item in out) + '\n]')
