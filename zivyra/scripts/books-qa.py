"""Run against a served build, only synthetic inputs."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.getenv('QA_URL','http://127.0.0.1:3000/')
out=Path(os.environ['QA_DIR'])
with sync_playwright() as engine:
    b=engine.chromium.launch(executable_path='/usr/bin/chromium')
    for width in [1440,360,768]:
        page=b.new_page(viewport={'width':width,'height':910},reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('request',lambda r:errors.append('unexpected request') if not (r.method=='GET' and r.url.startswith(base) and '?' not in r.url or r.method=='POST' and r.url==base+'api/gieo-que' and r.post_data is None) else None)
        page.goto(base)
        def snap(name):
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),name
            page.screenshot(path=out/f'{name}-{width}.png')
        snap('sky')
        page.locator('#demo').click()
        page.locator('#cards article').first.wait_for()
        assert page.locator('#cards article').count()==3
        assert page.locator('#view-year').input_value() in page.locator('#year-now').inner_text()
        page.locator('#book .toc button').nth(2).click()
        assert page.locator('#book article h4').count()==12
        snap('life')
        print('PASS',width,'cards, book and viewing year')
        for key in ['duyen-phan','gia-dinh','sim','bat-tu','gio-dep','ngay-tot','kinh-dich']:
            if width<1151:page.locator('#menu').click()
            page.locator('#tools').click()
            page.locator(f'#choices a[href="#{key}"]').click()
            if key in ['duyen-phan','gia-dinh']:
                page.locator('#pair-demo').click()
                page.locator('#group-book .toc').wait_for(timeout=12000)
                assert page.locator('#group-book article h4').count()==(1 if key=='duyen-phan' else 3)
                snap(key)
                page.locator('#reset-people').click()
                assert not page.locator('#group-book').inner_text()
            elif key=='sim':
                page.locator('#tool-input input[type=tel]').fill('0900001234')
                page.locator('#run').click()
                assert 'tiến' in page.locator('#tool-output').inner_text()
            elif key=='kinh-dich':
                page.locator('#tool-input textarea').fill('Việc nào cần làm trước?')
                page.locator('#run').click()
                with page.expect_download() as pdf:page.locator('#slip').click()
                pdf.value.save_as(out/f'slip-{width}.pdf')
                assert pdf.value.path().read_bytes().startswith(b'%PDF')
                snap(key)
            else:
                if key=='bat-tu':
                    page.locator('#tool-input input[type=date]').fill('2007-02-17')
                    page.locator('#tool-input input[type=time]').fill('12:00')
                    page.locator('#run').click()
                page.locator('.pillars').wait_for(timeout=12000)
                if key=='gio-dep':assert page.locator('.dates .jade').count()==6
                snap(key)
            assert not errors,errors
            print('PASS',width,key)
        page.close()
    b.close()
