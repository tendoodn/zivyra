"""Read an offline public-domain 周易 index and 64 chapters, never the JS order table."""
import hashlib
import html
from pathlib import Path
import re
import sys
from urllib.parse import unquote

root = Path(sys.argv[1])
def read(key):
    blob = (root / (key + '.html')).read_bytes()
    return blob.decode(), hashlib.sha256(blob).hexdigest()

def clean(s):
    return ' '.join(html.unescape(re.sub('<[^>]+>', ' ', s)).split())

index, sha = read('zhou')
names = re.findall(r'href="/wiki/周易/([^"]+)', unquote(index))[-64:]
assert len(set(names)) == 64
# 分宮卦象次序表, row order as printed. The palace table uses 恆 for 恒.
order = clean(index).split('乾為天 ')[-1].split(' 雷澤歸妹')[0]
table = ['乾為天', *order.replace('恆', '恒').split(), '雷澤歸妹']
assert len(table) == len(set(table)) == 64
print('# https://zh.wikisource.org/wiki/周易', sha)
print('id,name,lower,upper,home,stage,sha256')
images = str.maketrans('乾坤坎離震巽艮兌', '天地水火雷風山澤')
for i, name in enumerate(names, 1):
    page, sha = read(name)
    body = ''.join(clean(p).replace(' ', '') for p in re.findall(r'<p[^>]*>(.*?)</p>', page, re.S))
    [(lo, hi)] = re.findall(r'([乾坤坎離震巽艮兌])下([乾坤坎離震巽艮兌])上', body)
    full = name + '為' + hi.translate(images) if lo == hi else (hi+lo).translate(images) + name
    k = table.index(full)
    print(i, name, lo, hi, table[k//8*8][0], k%8, sha, sep=',')
