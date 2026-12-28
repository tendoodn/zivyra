"""Manual QA on Pages loopback, or on the designated public site after deployment.
Exercise one empty POST per viewport. No personal data or question in requests.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
base = os.getenv('QA_URL', 'http://127.0.0.1:3000/')
out = Path(os.environ['QA_DIR'])
out.mkdir(exist_ok=True,parents=True)
assert base in ('http://127.0.0.1:3000/', 'https://zivyra.pages.dev/')
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    for width in [1440,360,768]:
        page=browser.new_page(viewport={'width':width,'height':960}, timezone_id='America/New_York', reduced_motion='reduce')
        page.set_default_timeout(18000)
        errors, posts=[],[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        def request(r):
            if r.method=='POST':
                posts.append(r.url==base+'api/gieo-que' and r.post_data is None and not r.headers.get('cookie') and not r.headers.get('referer'))
            elif r.method!='GET' or not r.url.startswith(base) or '?' in r.url:
                errors.append('unexpected request')
        page.on('request',request)
        f=page.locator
        def route(key):
            page.goto(base+'#'+key)
            f('#utility').wait_for()
        def snap(name):
            assert not errors,errors
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
            page.screenshot(path=out/f'{name}-{width}.png')
        run=f('#run')
        body=f('#tool-output')
        route('kinh-dich')
        f('#tool-input textarea').fill('Thử một việc')
        with page.expect_response(base+'api/gieo-que') as response:
            run.click()
        r=response.value
        assert r.ok and 'no-store' in r.headers['cache-control'],r.status
        data=r.json()
        assert sorted(data)==['at','coins'] and len(data['coins'])==18 and set(data['coins'])<={2,3}
        received=' · '.join(str(sum(data['coins'][k:k+3])) for k in range(0,18,3))
        expect(body).to_contain_text(received)
        expect(f('.yao')).to_have_count(6)
        f('#tool-input textarea').fill('  THỬ   MỘT VIỆC ')
        run.click()
        expect(body).to_contain_text('Mở lại')
        expect(body).to_contain_text(received)
        assert posts==[True]
        print('PASS',width,'empty POST, no cookies, one receipt, six triples, no-store, normalized question replay')
        def select(name,value):
            f(f'#tool-input [name={name}]').select_option(value)
        select('method','manual')
        select('topic','work')
        f('#tool-input [type=datetime-local]').fill('2026-09-22T09:30')
        f('#tool-input [type=text]').fill('87786')
        run.click()
        expect(body).to_contain_text('Cần sáu số')
        f('#tool-input [type=text]').fill('8 7 7 8 6 8')
        run.click()
        expect(body).to_contain_text('Thăng → Quẻ 48 · Tỉnh')
        expect(f('#oracle-reading')).to_contain_text('ngày Kỷ Hợi')
        expect(f('.focus-line')).to_have_count(2)
        expect(f('#oracle-reading')).to_contain_text('Thế sinh Dụng')
        expect(f('#oracle-reading')).to_contain_text('bước lên từng bậc')
        expect(f('.yao').nth(1)).to_contain_text('hồi đầu khắc')
        with page.expect_download() as pdf:
            f('#slip').click()
        pdf.value.save_as(out/f'Thang-Tinh-{width}.pdf')
        f('#oracle-reading').evaluate('x=>window.scrollBy(0,x.getBoundingClientRect().top-90)')
        snap('thang-tinh')
        f('#oracle-learn summary').click()
        assert f('#oracle-learn option').count()==64
        select('method','time')
        f('#tool-input [type=datetime-local]').fill('2026-09-25T08:00')
        run.click()
        expect(body).to_contain_text('Ký Tế')
        expect(f('#oracle-reading')).to_contain_text('Dụng khắc Thể')
        expect(f('.yao')).to_have_count(0)
        print('PASS',width,'manual, invalid, Thăng to Tỉnh, PDF, 64 lookup, Mai Hoa 15/8 Ngọ')
        route('bien-so')
        f('#tool-input [name=digits]').fill('51K-678.39')
        f('#tool-input [name=birth]').fill('1990')
        run.click()
        expect(body).to_contain_text('Mộc khắc mệnh')
        expect(body).to_contain_text('Gia Nhân')
        snap('plate')
        route('xem-tuoi')
        f('#tool-input [name=birth]').fill('1985')
        f('#tool-input [name=year]').fill('2026')
        run.click()
        expect(body).to_contain_text('Lục Hoang Ốc')
        route('cung-phi')
        f('#tool-input [name=birth]').fill('1990')
        f('#tool-input [name=other]').fill('1992')
        select('gender2','female')
        run.click()
        expect(body).to_contain_text('thành Họa Hại')
        snap('bat-trach')
        route('dong-tho')
        f('#tool-input [type=date]').fill('2026-10-08')
        run.click()
        expect(body).to_contain_text('Minh Đường · Hoàng đạo')
        f('#tool-input [name=solar]').check()
        expect(body).to_contain_text('Câu Trận · Hắc đạo')
        expect(body).to_contain_text('Trực Chấp')
        snap('calendar')
        print('PASS',width,'plate, year, palace pair, split month and Trực')
        page.goto(base+'#lap-la-so')
        f('#demo').click()
        f('#schools summary').click()
        expect(f('#schools')).to_contain_text('Mệnh – Quan Lộc – Tài Bạch')
        expect(f('#schools')).to_contain_text('Phúc Đức ↔ Tài Bạch')
        snap('toan-thu')
        assert posts==[True] and not errors
        print('PASS',width,'Tứ Hóa, axes, private inputs and viewport')
        page.close()
    if base.startswith('http:'):
        page=browser.new_page(service_workers='block')
        page.goto(base+'#kinh-dich')
        count=[]
        def fail(route):
            count.append(1)
            route.fulfill(status=503,body='unavailable')
        page.route('**/api/gieo-que',fail)
        f=page.locator
        f('#run').click()
        expect(f('#tool-output')).to_contain_text('Không tự gieo lại')
        f('[name=method]').select_option('local')
        f('#run').click()
        f('#slip').wait_for()
        assert len(count)==1
        print('PASS controlled 503, explicit on-device only, no auto retry')
    browser.close()
