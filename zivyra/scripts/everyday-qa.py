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
        size=int(os.getenv('HOUSEHOLD_SIZE','3'))
        assert size in (3,4,5)
        member=os.getenv('FAMILY_MEMBER')
        companion=os.getenv('COMPANION_SAMPLE')=='1'
        assert not (member and companion)
        if companion:
            if key!='lap-la-so':continue
            name+='-Hoi'
        if member:
            if key!='lap-la-so':continue
            i=int(member)-1
            assert 0<=i<4
            name+='-'+['Bo','Me','An','Binh'][i]
        if size>3:
            if key!='gia-dinh':continue
            name+='-'+str(size)
        page=browser.new_page(viewport={'width':1440,'height':950},reduced_motion='reduce')
        page.set_default_timeout(180000)
        errors=[]
        page.on('pageerror',lambda err:errors.append(str(err)))
        page.on('request',lambda r:errors.append('network') if not (r.url.startswith(base) and r.method=='GET' and '?' not in r.url) else None)
        page.goto(base+'#'+key)
        f=page.locator
        if key=='lap-la-so':
            if member:
                data={'fullName':['Bố','Mẹ','An','Bình'][i],'year':[1980,1981,2004,2006][i],
                      'month':i+1,'day':i+7,'clockHour':[7,2,18,11][i],'clockMinute':[20,10,50,35][i]}
                for k,v in data.items():f(f'#birth [name={k}]').fill(str(v))
                f('#birth [name=genderForChart]').select_option('female' if i%2 else 'male')
            else:
                for k,v in {'fullName':'Nguyễn Minh An','story':'Mong con sống an hòa.','place':'Đà Nẵng','year':'2007','month':'2','day':'17'}.items():
                    f(f'#birth [name={k}]').fill(v)
                f('#birth [name=genderForChart]').select_option('male')
                f('#birth [name=precision]').select_option('branch')
                f('#birth [name=birthBranch]').select_option('21' if companion else '11')
            f('#birth [type=submit]').click()
            book='#book'
        else:
            if size==3:
                f('#pair-demo').click()
            else:
                for _ in range(size-3):f('#add-person').click()
                page.evaluate('''() => {
                  [...document.querySelectorAll('#people-forms fieldset')].forEach((box,i)=>{
                    const [role,g,,d,m,y,t]=box.elements;
                    role.value=['Bố','Mẹ','An','Bình','Chi'][i];
                    g.value=i%2?'female':'male';
                    d.value=i+7;m.value=i+1;y.value=[1980,1981,2004,2006,2010][i];t.value=['07:20','02:10','18:50','11:35','15:00'][i];
                  });
                  document.querySelector('#people').requestSubmit();
                }''')
            book='#group-book'
        f(book+' .book-actions').first.wait_for()
        toc=f(book+' .toc button')
        last='Lời dặn và hậu vận'
        assert last in toc.last.inner_text()
        assert toc.count()==8
        page.evaluate("()=>{window.print=()=>window.proof=document.querySelector('.volume').cloneNode(true)}")
        assert f(book+' article details').count()==10
        f(book+' article details summary').first.click()
        assert f(book+' article details').first.evaluate('e=>e.open')
        f(book+' .plain-print').first.click()
        assert not f('.volume').count()
        page.evaluate('()=>document.body.append(window.proof)')
        assert f('.volume article').count()==8
        (root/(name+".fragment")).write_text(f(".volume").evaluate("el=>el.outerHTML"))
        pdf=root/(name+'.pdf')
        page.pdf(path=str(pdf),prefer_css_page_size=True,print_background=True)
        text=subprocess.check_output(['pdftotext',str(pdf),'-'],text=True)
        if size>3:
            names=['Bố','Mẹ','An','Bình','Chi'][:size]
            for i,a in enumerate(names):
                for b in names[i+1:]:assert a+' và '+b in ' '.join(text.split())
        assert not any(x in text.lower() for x in ['tiểu hạn','chính tinh','lưu niên','hóa kỵ','tứ hóa','vô chính diệu','tài bạch','phúc đức','điền trạch','thiên di','tật ách','tử tức'])
        assert 'Căn cứ' not in text and last in text and 'undefined' not in text and 'NaN' not in text
        if companion:
            assert 'Giờ Hợi' in ' '.join(text.split())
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
