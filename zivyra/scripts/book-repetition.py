"""Compare five synthetic PDFs locally. Report counts only, never reader text."""
from pathlib import Path
from collections import Counter
import subprocess, re, sys

def counts(path):
    raw = subprocess.check_output(['pdftotext', str(path), '-'],text=True)
    text = ' '.join(raw.split())
    phrases = Counter(x for x in re.split(r'[.!?] ', text) if len(x)>55 and 'Căn cứ' not in x)
    return sum(n-1 for n in phrases.values()), text.count('Tứ Hóa đại hạn · Can')

prior, current = map(Path,sys.argv[1:])
print('sample,repeatedBefore,repeatedAfter,decadeBefore,decadeAfter')
for name in ['Duyen-Phan','Gia-Dinh','Gia-Dinh-4','Gia-Dinh-5','Tron-Doi']:
    file = 'Sach-'+name+'.pdf'
    a,b = counts(prior/file)
    c,d = counts(current/file)
    print(name,a,c,b,d,sep=',')
