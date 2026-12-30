"""R23 browser checks using synthetic data. Local by default, QA_URL for the approved build."""
from pathlib import Path
import os
import subprocess
from playwright.sync_api import sync_playwright

base = os.getenv('QA_URL', 'http://127.0.0.1:3000/')
out = Path(os.environ['QA_DIR'])
out.mkdir(exist_ok=True, parents=True)
with sync_playwright() as engine:
    browser = engine.chromium.launch(executable_path='/usr/bin/chromium')
    for width in [1440, 360, 768]:
        page = browser.new_page(viewport={'width': width, 'height': 990}, reduced_motion='reduce')
        page.set_default_timeout(12000)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('request', lambda r: errors.append('unexpected request') if
                r.method != 'GET' or not r.url.startswith(base) or '?' in r.url else None)
        page.goto(base+'#lap-la-so')
        find = page.locator

        def snap(name):
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), name
            page.screenshot(path=out/f'{name}-{width}.png')

        if width > 1000:
            find('#mini-chart .sample-center').wait_for()
            assert find('#mini-chart > div').count() == 13
        find('#lap-la-so').evaluate('el=>el.scrollIntoView()')
        snap('form')
        for key, value in {'fullName': 'Nguyễn Minh An', 'story': 'Mong con sống an hòa.',
                           'place': 'Đà Nẵng', 'year': '2007', 'month': '2', 'day': '17'}.items():
            find(f'[name={key}]').fill(value)
        page.select_option('[name=genderForChart]', 'male')
        page.select_option('[name=precision]', 'branch')
        assert find('[name=trueSolar]').is_disabled()
        assert find('[name=birthBranch] option').count() == 14
        page.select_option('[name=birthBranch]', '11')
        find('#birth [type=submit]').click()
        find('#name-note h3').wait_for()
        assert find('#board .palace').count() == 12
        for word in ['Nguyễn Minh An', 'Đà Nẵng', 'Ngọ']:
            assert word in find('#board').inner_text(), word
        assert 'Mong con sống an hòa.' in find('#name-note').inner_text()
        find('#name-note').evaluate('el=>el.scrollIntoView()')
        snap('name')
        assert find('#basic h3').all_text_contents()==['Công việc, công danh','Tiền bạc, nhà đất','Tình duyên, gia đạo','Sức khỏe, phúc đức']
        assert find('#basic .verdict .rubric').count()==4
        assert '?' not in find('#basic').inner_text()
        find('#quick').evaluate('el=>el.scrollIntoView()')
        snap('basic')
        for i,chapter in enumerate([5,2]):
            find('#basic .ref-link').nth(i).click()
            assert find('#book').get_attribute('data-chapter')==str(chapter)
        assert 'Khung tuổi dễ thành hôn' in find('#book article').inner_text()
        find('#book .toc button').first.click()
        assert find('#book .toc button').count() == 8
        assert find('#book article .crossref').count() == 10
        find('#book article .crossref').nth(3).click()
        assert find('#book article h4').count() == 12
        assert find('#book').get_attribute('data-chapter') == '2'
        find('#book .book-actions button').nth(1).click()
        assert find('#book article h4').count() == 7
        assert 'Tứ Hóa năm' in find('#book article').inner_text()
        find('#book .appendix button').last.click()
        assert 'Hai tiếng Minh An' in find('#book article').inner_text()
        print('PASS', width, 'form, zodiac hour, name, 12 houses, 10 links, name chapter')
        if width == 1440:
            page.evaluate('''()=>{window.print=()=>{window.proof=document.querySelector('.volume').cloneNode(true)}}''')
            find('#book .book-actions button').last.click()
            assert not find('.volume').count()
            page.evaluate('()=>document.body.append(window.proof)')
            assert find('.volume article').count() == 10
            pdf = out/'Sach-Tron-Doi.pdf'
            page.pdf(path=str(pdf), prefer_css_page_size=True, print_background=True)
            page.evaluate('()=>window.proof.remove()')
            text = subprocess.check_output(['pdftotext', str(pdf), '-'], text=True)
            for phrase in ['Mười lời đúc kết','Mong con sống an hòa.', 'Hai tiếng Minh An', 'Nguyễn Minh An']:
                assert phrase in text, phrase
            print('PASS printed A5 book, chapters 0–9, extracted text, pages', text.count(chr(12)))
        find('#save').click()
        find('#notice').filter(has_text='Đã lưu').wait_for()
        find('#clear').click()
        assert not find('[name=fullName]').input_value()
        assert not find('#name-note').text_content()
        find('#privacy summary').click()
        find('#list').click()
        page.get_by_text('Mở bản 1', exact=True).click()
        find('#result:not([hidden])').wait_for()
        assert find('[name=birthBranch]').input_value() == '11'
        assert find('[name=precision]').input_value() == 'branch'
        assert all(not find(f'[name={k}]').input_value() for k in ['fullName','place','story','clockMinute','clockHour'])
        assert find('#name-note').is_hidden()
        assert find('#book .toc button').count() == 8
        page.get_by_text('Xóa bản 1', exact=True).click()
        page.get_by_text('Chưa có bản lưu.', exact=True).wait_for()
        print('PASS',width,'restore branch, no name, story, place or artificial time in restored form')
        for key in ['ngay-cuoi','nhap-trach','dong-tho','khai-truong','xuat-hanh']:
            if width < 1151:
                find('#menu').click()
            find('#tools').click()
            find(f'#choices a[href="#{key}"]').click()
            find('#tool-input input[type=date]').fill('2026-12-27')
            find('#tool-input select').select_option('weekend')
            find('.dates button').first.wait_for()
            days = find('.dates button').all_inner_texts()
            assert all(int(t.split(' · ')[1]) in (5,6,12,13,19,20,26,27) for t in days), days
            find('.dates button').first.click()
            find('.dates button').first.wait_for()
            assert int(find('#tool-input input[type=date]').input_value()[-2:]) == int(days[0].split(' · ')[1])
        snap('dates')
        page.goto(base+'#bat-tu')
        find('#tool-input [type=date]').fill('1995-06-20')
        find('#tool-input [type=time]').fill('07:40')
        find('#run').click()
        find('#tool-output .passage').first.wait_for()
        report=find('#tool-output').inner_text()
        assert 'Nhật chủ · Nhâm' in report and 'Thương Quan' in report and 'Mộc 32,5%' in report
        find('#tool-input [type=time]').fill('23:10')
        find('#run').click()
        find('#tool-output .passage').first.wait_for()
        assert 'Nhật chủ · Quý' in find('#tool-output').inner_text()
        find('#tool-input select').select_option('midnight')
        find('#run').click()
        find('#tool-output .passage').first.wait_for()
        assert 'Nhật chủ · Nhâm' in find('#tool-output').inner_text()
        assert 'Đẩu Số Tân Biên' in find('#nguon').inner_text()
        assert 'Đẩu Số Toàn Thư' in find('#nguon').inner_text()
        print('PASS',width,'seven steps, four pillars, two Zi policies and references')
        assert not errors, errors
        print('PASS', width, '5 occasions, filter weekend, day drill-down, no external requests')
        page.close()
    browser.close()
