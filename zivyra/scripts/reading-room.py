"""Build a self-contained reading copy of the three synthetic A5 editions."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

root = Path(sys.argv[1])
page = """<!doctype html><html lang="vi"><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>Thư phòng · Thiên Thư R57</title>
<style>
*{box-sizing:border-box}html{background:#100f0d;color:#efe7d7;color-scheme:dark;scroll-padding:4.8rem}
body{font:19px/1.75 Georgia,serif;margin:0 auto;max-width:45rem;padding:0 5% 30vh;box-sizing:content-box;overflow-wrap:anywhere}
nav{position:sticky;top:0;background:#100f0df7;display:flex;justify-content:space-between;border-bottom:1px solid #59452e;padding:.8rem 0;z-index:1}
nav a{padding:.3rem 0}a,small{color:#e9c276;text-decoration:none;font:600 .87rem/1.5 system-ui}a:hover,a:focus{text-decoration:underline}
h1,h2,h3,h4{line-height:1.28;color:#fff6e4}h1{font-size:clamp(2rem,7vw,3rem);margin:.4em 0}h3{font-size:1.8em;margin:.35em 0}h4{font:600 1.17em/1.48 system-ui;color:#efd59e;margin-bottom:.6rem}
.cover,article{padding-top:3rem}article,.passage{border-top:1px solid #403322;margin-top:2rem}p{white-space:pre-line;margin:.9em 0}ol{list-style:none;padding:0;border:1px solid #544733;border-radius:12px;overflow:hidden}li a{display:block;padding:.8rem 1rem;background:#1b1814}li+li{border-top:1px solid #403322}
.book-paths{display:flex;flex-wrap:wrap;gap:.4em 1em;font-size:.9em}.hint{font: .89rem/1.65 system-ui;color:#bcaf9a}.crossref{display:inline-block;margin-bottom:.5rem}
@media(max-width:460px){body{font-size:17px}nav a{font-size:.78rem}h3{font-size:1.55em}}
</style><nav><a href="#s0">Trọn Đời</a><a href="#s1">Duyên Phận</a><a href="#s2">Gia Đình</a></nav>"""
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    tab = browser.new_page()
    for i, name in enumerate(['Tron-Doi','Duyen-Phan','Gia-Dinh']):
        tab.set_content((root / ('Sach-'+name+'.fragment')).read_text())
        page += tab.evaluate("""i=>{
          const id='s'+i, list=document.querySelector('ol');
          document.querySelector('.cover').id=id;
          const link=(text,url)=>{let a=document.createElement('a');a.textContent=text;a.href='#'+url;return a};
          const chapters=[...document.querySelectorAll('article')];
          list.replaceChildren();
          chapters.forEach((el,j)=>{
            el.id=id+'c'+j;
            let li=document.createElement('li');
            li.append(link(el.firstChild.textContent+' · '+el.querySelector('h3').textContent,el.id));
            list.append(li);
            el.querySelectorAll('section').forEach((sect,n)=>sect.id=el.id+'p'+n);
            el.append(link('↑ Mục lục',id));
          });
          for(const ref of document.querySelectorAll('.crossref')){
            if(ref.dataset.chapter){
              const target=chapters[ref.dataset.chapter].querySelectorAll('section')[ref.dataset.row];
              ref.replaceWith(link(ref.textContent+' →',target.id));
              continue;
            }
            const dest=chapters.find(c=>ref.textContent.startsWith(c.firstChild.textContent+' · '));
            const sect=dest&&[...dest.querySelectorAll('section')].find(s=>ref.textContent.endsWith(' · '+s.firstChild.textContent));
            if(sect)ref.replaceWith(link(ref.textContent+' →',sect.id));
          }
          return document.body.innerHTML
        }""",i)
    tab.set_content(page+'</html>')
    assert tab.locator('article').count()==(24 if "--plain" in sys.argv else 26)
    assert tab.evaluate("[...document.links].every(a=>document.getElementById(a.hash.slice(1)))")
    for w in [360,768,1440]:
        tab.set_viewport_size({'width':w,'height':900})
        assert tab.evaluate("document.documentElement.scrollWidth<=innerWidth")
        print(w,tab.locator("a").count(),"links")
    tab.set_viewport_size({'width':360,'height':900})
    tab.screenshot(path=root/'thu-phong.png')
    (root/'thu-phong.html').write_text(page+'</html>')
    browser.close()
print('PASS')
