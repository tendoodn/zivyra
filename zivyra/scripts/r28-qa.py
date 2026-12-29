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
        for name, val in [('day','15'),('month','6'),('year','2011'),('clockHour','8'),('clockMinute','0')]:
            f('#birth [name='+name+']').fill(val)
        f('#birth [name=genderForChart]').select_option('male')
        f('#birth [type=submit]').click()
        expect(f('#normalized')).to_contain_text('2011')
        f('#reference > summary').click()
        group = f('#duc-comparison')
        group.locator('summary').press('Enter')
        expect(group).to_contain_text('Thiên Đức tại Tý')
        expect(group).to_contain_text('Nguyệt Đức tại Thân')
        expect(group).to_contain_text('Tử Phù được ghi là Tử Phủ')
        assert group.locator('td').all_text_contents() == [
            'Thiên Đức','Tý · —','Tý · —','Nguyệt Đức','Thân · —','Thân · —']
        old = group.inner_text()
        f('#age').fill('120')
        expect(f('#reference-body li')).to_have_count(17)
        expect(group.locator('table')).to_be_visible()
        assert group.inner_text() == old
        capture(group, 'duc')
        print('PASS', width, 'both ungraded, two companion names and 17 flows at age 120')
        tool('bat-tu')
        status = f('.gate-choice')
        def moment(day, clock):
            f('#tool-input [type=date]').fill(day)
            f('#tool-input [type=time]').fill(clock)
            run.click()
            expect(status).to_contain_text(clock + ':00')
        moment('2015-11-08', '00:59')
        expect(status).to_contain_text('Chưa sang Lập Đông')
        expect(status).to_contain_text('Lunar JS và ERFA đã qua')
        expect(status).to_contain_text('00:58 và 01:00')
        capture(f('.gate-panel'), 'dong')
        moment('2015-11-08', '01:00')
        expect(status).to_contain_text('Đã sang Lập Đông')
        expect(status).to_contain_text('Cả ba nguồn')
        moment('2026-02-04', '03:02')
        expect(status).to_contain_text('Đã sang Lập Xuân')
        expect(status).to_contain_text('trụ năm và tháng')
        capture(f('.gate-panel'), 'xuan')
        print('PASS', width, 'disputed minute before 01:00, then agreement, both spring pillars')
        tool('kinh-dich')
        f('#oracle-learn > summary').click()
        pick = f('#oracle-learn select')
        study = f('#zhou-study')
        for q,n,phrase in [('46',4,'享 / 亨'), ('1',7,'bầy rồng'), ('2',7,'Dụng Lục quý')]:
            pick.select_option(q)
            study.locator('button').nth(n).press('Enter')
            study.locator('.zhou-compare summary').press('Enter')
            expect(study).to_contain_text(phrase)
            assert study.locator('.zhou-compare .zhou-original').is_visible()
            capture(study,'chapter-'+q)
        assert not errors, errors
        print('PASS',width,'keyboard, alternate edition, Thăng 4 and both exceptional uses')
        page.close()
    browser.close()
