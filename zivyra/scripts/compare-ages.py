"""Offline side-by-side editorial review. Use the five fictional QA exports only."""
import html
import re
import subprocess
import sys
from pathlib import Path

prior,current=map(Path,sys.argv[1:])
def chapters(file):
    text=subprocess.check_output(['pdftotext',file,'-'],text=True)
    text=re.sub(r'Z *I *V *Y *R *A\s*·\s*\d+\s*\f','\n',text)
    text=text.split('\nTừng đại vận,')[-1].split('\nBa năm vừa qua,')[0]
    rows=re.split(r'(?m)^((?:\d{4}–\d{4} · \d+–\d+ tuổi mụ · [^\n]+|Đại vận thứ [1-9]))\n',text)
    assert len(rows)==19,(file,len(rows))
    return [(rows[i], ' '.join(rows[i+1].split())) for i in range(1,len(rows),2)]

print("""<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Chín chặng đời · Zivyra</title>
<style>
body{margin:auto;padding:6vw 4vw;max-width:1140px;background:#110f0e;color:#f3eee5;font:17px/1.7 system-ui}
header,section{margin:0 0 42px}small,a,b{color:#ebc37e}small{letter-spacing:.14em}h1,h2{font-family:Georgia,serif;line-height:1.12;margin:.5em 0}h1{font-size:clamp(36px,6vw,68px)}h2{font-size:30px}p{max-width:68ch;color:#d3cabc}nav{display:flex;gap:8px;flex-wrap:wrap}nav a{background:#292219;padding:9px 14px;border-radius:6px;text-decoration:none;font-size:15px}details{border-top:1px solid #514635}summary{cursor:pointer;padding:17px 0;font-weight:600}summary:hover,details[open] summary{color:#f5d499}div{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding-bottom:22px}article{padding:20px;background:#1b1917;border-radius:8px;color:#c7beb1;overflow-wrap:anywhere}article+article{color:#fff6e6;box-shadow:inset 0 2px #d9b56c;background:#262019}b{display:block;font:600 14px system-ui;margin-bottom:12px}aside{margin-top:14px;font-size:14px;opacity:.78}a:focus-visible,summary:focus-visible{outline:2px solid #ecc371}@media(max-width:740px){div{grid-template-columns:1fr}article{padding:15px}}
</style><header id="top"><small>ZIVYRA　 /　 THIÊN THƯ</small><h1>Chín chặng đời</h1>
<p>Cùng một lá số, lời luận thay đổi thế nào theo tuổi mụ? Mở từng đại vận để đọc hai bản in cạnh nhau. Ở mẫu Trọn Đời, hãy xem cách hiểu cung Quan Lộc khi đã ngoài tám mươi.</p>
<p>Năm hồ sơ sách giả lập. Mốc tuổi là phạm vi luận, không dự báo tuổi thọ. Trong sách chung, mỗi người đi cùng một chặng tuổi ở những năm khác nhau.</p><nav>""")
titles=['Trọn Đời','Duyên Phận','Gia Đình · 3 người','Gia Đình · 4 người','Gia Đình · 5 người']
for i,title in enumerate(titles):
    print(f'<a href="#s{i}">{title}</a>')
print('</nav></header>')
for i,key in enumerate(['Tron-Doi','Duyen-Phan','Gia-Dinh','Gia-Dinh-4','Gia-Dinh-5']):
    file='Sach-'+key+'.pdf'
    print(f'<section id="s{i}"><h2>{titles[i]}</h2>')
    for n,((h,a),(k,b)) in enumerate(zip(chapters(prior/file),chapters(current/file))):
        assert h==k and len(a)>100 and len(b)>100
        expand=' open' if i==0 and n==8 else ''
        print(f'<details{expand}><summary>{html.escape(h)}</summary><div>')
        for tag,words in [('R44',a),('R45',b)]:
            parts=html.escape(words).split('Căn cứ',1)
            print('<article><b>'+tag+'</b>'+re.sub(r'(?<=\. )((?:Người [AB]|Bố|Mẹ|An|Bình|Chi|Con) · )',r'<br><br>\1',parts[0]))
            if len(parts)>1: print('<aside>Căn cứ'+parts[1]+'</aside>')
            print('</article>')
        print('</div></details>')
    print('<a href="#top">↑ Chọn sách khác</a></section>')
print('</html>')
