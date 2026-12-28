"""Local checks on illustrative cases in the supplied articles. Never submit a personal chart."""
from pathlib import Path
import os
import subprocess
from playwright.sync_api import sync_playwright

out = Path(os.environ['QA_DIR'])
out.mkdir(exist_ok=True, parents=True)
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    page = browser.new_page(viewport={'width': 1366, 'height': 980}, reduced_motion='reduce')
    page.set_default_timeout(15000)
    page.goto('http://127.0.0.1:3000/')
    page.get_by_text('Đã sẵn sàng dùng ngoại tuyến.', exact=True).wait_for()
    page.context.set_offline(True)
    page.reload()
    locate = page.locator
    for (year, month, day, hour, sex) in [(1994,8,12,10,'female'),(1990,7,25,1,'male')]:
        for k,v in zip(['year','month','day','clockHour','clockMinute'],[year,month,day,hour,30]):
            locate(f'#birth [name={k}]').fill(str(v))
        page.select_option('[name=genderForChart]',sex)
        locate('#birth [type=submit]').click()
        locate('#book .book-actions').wait_for()
        locate('#view-year').fill('2026')
        locate('#book .book-actions button').nth(1).click()
        text = locate('#book article').inner_text()
        assert 'undefined' not in text
        if year == 1994:
            for phrase in ['Hỏa lục cục','Thái Âm (hãm)','Thân cư Phu Thê',
                           'LN.Mệnh về Mệnh tại Mão','Liêm Trinh vốn hóa Lộc ở Điền Trạch']:
                assert phrase in text,phrase
        else:
            assert 'Riêng can Canh' in text and 'ngược với bảng đang dùng' in text
        print('PASS offline, year 2026, seven-step example',year)
        page.screenshot(path=out/f'guide-{year}.png')
        if year == 1994:
            page.evaluate('''()=>{window.print=()=>{window.proof=document.querySelector('.volume').cloneNode(true)}}''')
            locate('#book .book-actions button').last.click()
            page.evaluate('()=>document.body.append(window.proof)')
            pdf = out/'Vi-du-Giap-Tuat.pdf'
            page.pdf(path=str(pdf), prefer_css_page_size=True, print_background=True)
            page.evaluate('()=>window.proof.remove()')
            content = subprocess.check_output(['pdftotext',str(pdf),'-'],text=True)
            assert 'LN.Mệnh về Mệnh tại Mão' in ' '.join(content.split())
            assert 'undefined' not in content and 'NaN' not in content
            print('PASS offline A5 Giáp Tuất, pages',content.count(chr(12)))
        locate('#clear').click()
    assert not page.evaluate('async()=> (await indexedDB.databases()).length')
    locate('#demo').click()
    locate('#book .book-actions').wait_for()
    before = locate('#board .palace').all_inner_texts()
    for key in ['fullName','place','story']:
        locate(f'[name={key}]').fill('<i>Thử & kiểm</i>')
    locate('#birth [type=submit]').click()
    locate('#name-note h3').wait_for()
    assert '<i>' in locate('#name-note h3').inner_text()
    assert not locate('#result i').count()
    assert before == locate('#board .palace').all_inner_texts()
    locate('#save').click()
    locate('#notice').filter(has_text='Đã lưu').wait_for()
    keys=page.evaluate("""()=>new Promise((ok,fail)=>{
      const request=indexedDB.open('zivyra-local');
      request.onerror=fail;
      request.onsuccess=()=>{
        const read=request.result.transaction('birth').objectStore('birth').getAll();
        read.onsuccess=()=>ok(Object.keys(read.result[0]));
        read.onerror=fail
      }
    })""")
    assert not set(keys).intersection(['fullName','story','place'])
    print('PASS inert name, place and story, no change to 12 houses, no automatic IDB or identity fields in saved record')
    browser.close()
