"""Manual Chromium checks using only the local Pages adapter and synthetic inputs."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

out = Path(os.environ['QA_DIR'])
out.mkdir(exist_ok=True, parents=True)
base = os.getenv('QA_URL', 'http://127.0.0.1:3000/')
assert base in ('http://127.0.0.1:3000/', 'http://127.0.0.1:3001/')
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    for width in [1440, 360, 768]:
        page = browser.new_page(viewport={'width': width, 'height': 1280},
                                timezone_id='America/New_York', reduced_motion='reduce')
        page.set_default_timeout(45000)
        expect.set_options(timeout=25000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        def restrict(route):
            r = route.request
            if not r.url.startswith(base) or '?' in r.url or r.method != 'GET':
                errors.append('unexpected network request')
                return route.abort()
            return route.continue_()
        page.route('**/*', restrict)
        f = page.locator
        run = f('#run')
        body = f('#tool-output')
        def capture(locator, name):
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), name
            assert not errors, errors
            locator.evaluate('el => window.scrollBy(0, el.getBoundingClientRect().top - 105)')
            locator.screenshot(path=out/f'{name}-{width}.png')
        def tool(key):
            page.goto(base+'#'+key)
            f('#utility').wait_for()
        page.goto(base+'#lap-la-so')
        for name, val in [('day','15'),('month','7'),('year','1990'),('clockHour','8'),('clockMinute','0')]:
            f('#birth [name='+name+']').fill(val)
        f('#birth [name=genderForChart]').select_option('male')
        f('#birth summary').click()
        f('#birth [name=leapPolicy]').select_option('split')
        f('#birth [type=submit]').click()
        expect(f('#normalized')).to_contain_text('Tháng an sao 6')
        f('#reference > summary').click()
        thai = f('#minor-comparison')
        thai.locator('summary').press('Enter')
        expect(thai).to_contain_text('lasotuvi ghi Mộc và Thủy')
        expect(thai).to_contain_text('horoscope ghi Thủy và Mộc')
        capture(thai,'tam-thai')
        expect(thai).to_contain_text('Lấy ngày mùng hai làm mốc')
        capture(thai,'an-quang')
        thai.locator('summary').press('Enter')
        pair = f('#tai-tho-comparison')
        pair.locator('summary').press('Enter')
        expect(pair).to_contain_text('đếm hai chiều')
        assert pair.locator('td').count()==6
        capture(pair, 'tai-tho')
        pair.locator('summary').press('Enter')
        group = f('#quan-phuc-comparison')
        group.locator('summary').press('Enter')
        expect(group).to_contain_text('can Canh')
        expect(group).to_contain_text('lasotuvi ghi Hỏa, horoscope ghi Thổ')
        assert group.locator('td').all_text_contents() == [
            'Thiên Quan','Hợi · —','Hợi · —','Thiên Phúc','Ngọ · —','Ngọ · —']
        old = group.inner_text()
        f('#age').fill('120')
        expect(f('#reference-body li')).to_have_count(17)
        expect(group.locator('table')).to_be_visible()
        assert group.inner_text() == old
        capture(group, 'quan-phuc')
        print('PASS', width, 'Canh, Hợi and Ngọ, elements, age and keyboard')
        tool('bat-tu')
        f('#tool-input [type=date]').fill('2014-03-05')
        f('#tool-input [type=time]').fill('23:02')
        run.click()
        panel = f('.solar-gate')
        cols = body.locator('.pillars > div')
        expect(panel).to_be_visible()
        before = cols.all_inner_texts()
        panel.locator('summary').press('Enter')
        for part in ['22:37:58 · giờ Hợi','22:49:58 · giờ Hợi','23:09:58 · giờ Tý']:
            expect(panel).to_contain_text(part)
        assert cols.all_inner_texts() == before and len(before)==4
        capture(panel, 'tiet')
        f('#tool-input [type=time]').fill('13:00')
        run.click()
        expect(panel).to_have_count(0)
        assert not errors, errors
        print('PASS', width, 'solar hours and civil pillars, reset outside term')
        page.close()
    browser.close()
