"""Audit the five synthetic exports. Read printed text, independently reconstruct shared years."""
from pathlib import Path
from html import unescape
import re
import sys

root = Path(sys.argv[1])
total = 0
for name, count in [('Tron-Doi',1), ('Duyen-Phan',2), ('Gia-Dinh',3), ('Gia-Dinh-4',4), ('Gia-Dinh-5',5)]:
    raw = (root / ('Sach-' + name + '.fragment')).read_text()
    chapter = raw.split('<article>')[4].split('</article>')[0]
    body = unescape(re.sub('<[^>]+>', ' ', chapter))
    transitions = re.findall(r'Giao vận (\d{4})–(\d{4}) · ', body)
    assert len(transitions) == count * 8
    assert all(int(b) == int(a) + 1 for a,b in transitions)
    assert 'trọng tâm chuyển từ' not in body
    total += len(transitions)
    # The four- and five-person fixtures use dates 7 Jan 1980 and 8 Feb 1981.
    # The January birthday falls before Tết, so the lunar year of birth is 1979.
    if count >= 4:
        births = dict(list(zip(['Bố','Mẹ','An','Bình','Chi'],[1979,1981,2004,2006,2010]))[:count])
        seen = set()
        for line in re.findall(r'<p>(\d{4} · [^<]+)</p>',chapter):
            if 'vào vận ' not in line:
                continue
            y = int(line[:4])
            assert y not in seen
            seen.add(y)
            members = re.findall(r' · (Bố|Mẹ|An|Bình|Chi) (\d+) tuổi mụ, ', line)
            assert 2 <= len(members) <= count
            assert len(dict(members)) == len(members)
            for label,age in members:
                assert int(age) == y - births[label] + 1, (label,y,age)
        assert len(seen) >= 9
        print(name, len(seen), 'distinct shared years')
    print(name, len(transitions), 'boundaries')
assert total == 120
print('PASS')
