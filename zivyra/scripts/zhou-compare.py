"""Compare only public-domain line texts. Input is an offline snapshot of
周易正義 (孔穎達等) on Chinese Wikisource. Do not bundle the HTML or commentary.
"""
from hashlib import sha256
from pathlib import Path
import html
import json
import re
import sys

root = Path(sys.argv[1])
base = json.loads(Path('src/zhou-lines.json').read_text())
records = {}
for record in Path('evidence/r28/zhengyi.sha').read_text().splitlines():
    key, title, digest = record.split()
    ref = base[int(key)-1]
    name = title.split('/')[1]
    assert name[2:] == ref['name']
    raw = (root / (name+'.html')).read_bytes()
    assert sha256(raw).hexdigest() == digest
    paragraphs = []
    for p in re.findall(r'<p(?: [^>]*)?>(.*?)</p>', raw.decode(), re.S):
        plain = re.sub(r'<small.*?</small>', '', p, flags=re.S)
        text = re.sub(r'\s+', '', html.unescape(re.sub(r'<[^>]*>', '', plain)))
        if text:
            paragraphs.append(text)
    lines = []
    for j, paragraph in enumerate(paragraphs):
        if len(lines) == len(ref['lines']):
            break
        if not re.match(r'^(初[六九]|[六九][二三四五]|上[六九]|用[六九])：', paragraph):
            continue
        # 訟 九四 is printed in two pieces separated by commentary.
        if key == '6' and paragraph == '九四：不克訟。':
            tail = next(t for t in paragraphs[j+1:] if t.startswith('復即命渝'))
            assert tail == '復即命渝，安貞吉。'
            paragraph += tail
        assert paragraph[:2] == ref['lines'][len(lines)][:2], paragraph
        assert re.fullmatch('[一-龥：。，、；！？]+', paragraph), paragraph
        lines.append(paragraph)
    assert len(lines) == len(ref['lines'])
    records[key] = dict(chapter=name, lines=lines)
assert list(records) == '1 2 6 44 46 48 53 57'.split()
print(json.dumps(records, ensure_ascii=False, indent=2))
