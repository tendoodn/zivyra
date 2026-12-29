"""Print locally with fictional inputs. Cover, reading and citations must survive export."""
import os, subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.environ['QA_DIR'])
root.mkdir(parents=True,exist_ok=True)
base=os.environ.get('QA_URL','http://127.0.0.1:3000/')
assert base in ('http://127.0.0.1:3000/','http://127.0.0.1:3001/')
with sync_playwright() as driver:
    browser=driver.chromium.launch(executable_path='/usr/bin/chromium',args=['--disable-gpu'])
    for key,name,last in [('duyen-phan','Sach-Duyen-Phan','một lời hẹn'),('gia-dinh','Sach-Gia-Dinh','bữa cơm'),('lap-la-so','Sach-Tron-Doi','Danh tự')]:
        page=browser.new_page(viewport={'width':1440,'height':950},reduced_motion='reduce')
        page.set_default_timeout(180000)
        errors=[]
        page.on('pageerror',lambda err:errors.append(str(err)))
        page.on('request',lambda r:errors.append('network') if not (r.url.startswith(base) and r.method=='GET' and '?' not in r.url) else None)
        page.goto(base+'#'+key)
        f=page.locator
        if key=='lap-la-so':
            for k,v in {'fullName':'Nguyễn Minh An','story':'Mong con sống an hòa.','place':'Đà Nẵng','year':'2007','month':'2','day':'17'}.items():
                f(f'#birth [name={k}]').fill(v)
            f('#birth [name=genderForChart]').select_option('male')
            f('#birth [name=precision]').select_option('branch')
            f('#birth [name=birthBranch]').select_option('11')
            f('#birth [type=submit]').click()
            book='#book'
        else:
            f('#pair-demo').click()
            book='#group-book'
        f(book+' .book-actions').wait_for()
        toc=f(book+' .toc button')
        assert last in toc.last.inner_text()
        assert toc.count()==(10 if key=='lap-la-so' else 12)
        page.evaluate("()=>{window.print=()=>window.proof=document.querySelector('.volume').cloneNode(true)}")
        f(book+' .book-actions button').last.click()
        assert not f('.volume').count()
        page.evaluate('()=>document.body.append(window.proof)')
        assert f('.volume article').count()==toc.count()
        pdf=root/(name+'.pdf')
        page.pdf(path=str(pdf),prefer_css_page_size=True,print_background=True)
        text=subprocess.check_output(['pdftotext',str(pdf),'-'],text=True)
        assert 'Căn cứ' in text and last in text and 'undefined' not in text and 'NaN' not in text
        assert not errors,errors
        print('PASS',name,toc.count(),'sections',text.count(chr(12)),'pages',len(text.split()),'tokens separated by whitespace')
        page.evaluate('()=>window.proof.remove()')
        page.set_viewport_size({'width':360,'height':820})
        for i in range(toc.count()):
            toc.nth(i).click()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            if i==2:
                f(book+' article').scroll_into_view_if_needed()
                page.evaluate("s=>document.querySelector(s).scrollIntoView()",book+' article')
                page.screenshot(path=root/(name+'-360.png'))
        assert not errors,errors
        page.close()
    browser.close()
print('PASS')
