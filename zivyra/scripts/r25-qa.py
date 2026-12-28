"""Manual Chromium checks using only the local Pages adapter and synthetic inputs."""
import os
from pathlib import Path
from urllib.parse import unquote
from playwright.sync_api import sync_playwright, expect

out = Path(os.environ['QA_DIR'])
out.mkdir(exist_ok=True, parents=True)
base = os.getenv('QA_URL', 'http://127.0.0.1:3000/')
assert base == 'http://127.0.0.1:3000/'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    for width in [1440, 360, 768]:
        page = browser.new_page(viewport={'width': width, 'height': 1000},
                                timezone_id='America/New_York', reduced_motion='reduce')
        page.set_default_timeout(25000)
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
            locator.screenshot(path=out/f'{name}-{width}.png')
        def tool(key):
            page.goto(base+'#'+key)
            f('#utility').wait_for()
        def field(name, val):
            f('#tool-input [name='+name+']').fill(val)
        page.goto(base+'#lap-la-so')
        for name, value in [('day','15'), ('month','6'), ('year','2012'), ('clockHour','8'), ('clockMinute','0')]:
            f('#birth [name='+name+']').fill(value)
        f('#birth [name=genderForChart]').select_option('male')
        f('#birth summary').click()
        f('#birth [name=leapPolicy]').select_option('split')
        f('#birth [type=submit]').click()
        expect(f('#normalized')).to_contain_text('Tháng an sao 5', timeout=20000)
        f('#reference > summary').click()
        cycle = f('#life-comparison')
        cycle.locator('summary').click()
        expect(cycle).to_contain_text('10/12 vị trí')
        expect(cycle).to_contain_text('Khi đổi tháng')
        natal = cycle.locator('table').first
        assert natal.locator('tr').count() == 13
        assert natal.locator('tr.different td:first-child').all_text_contents() == ['Thai', 'Dưỡng']
        before = natal.inner_text()
        f('#age').fill('22')
        assert natal.is_visible() and before == natal.inner_text()
        capture(cycle, 'life')
        print('PASS',width,'leap month, life positions, source differences, retained after age change')
        tool('kinh-dich')
        f('#oracle-learn summary').click()
        choose = f('#oracle-learn select')
        source = f('#oracle-learn a[href*="wikisource"]')
        for n, glyph in [(1,'乾'),(25,'无妄'),(46,'升'),(64,'未濟')]:
            choose.select_option(str(n))
            assert unquote(source.get_attribute('href')) == 'https://zh.wikisource.org/wiki/周易/'+glyph
            assert 'noreferrer' in source.get_attribute('rel')
        capture(f('#oracle-learn'),'source')
        tool('cung-phi')
        field('moment','1990-02-01T10:15')
        run.click()
        expect(body).to_contain_text('Theo Tết Việt Nam · 1990',timeout=20000)
        expect(body).to_contain_text('Theo Lập Xuân · 1989')
        capture(body, 'phi')
        field('birth','1988')
        run.click()
        expect(body).to_contain_text('kiểm lại năm',timeout=20000)
        field('birth','')
        field('moment','2026-02-04T03:02')
        run.click()
        expect(body).to_contain_text('Sát giờ giao tiết',timeout=20000)
        tool('bat-tu')
        f('#tool-input [type=date]').fill('2026-02-04')
        f('#tool-input [type=time]').fill('03:02')
        run.click()
        expect(body).to_contain_text('Sát giờ giao tiết',timeout=20000)
        tool('xem-tuoi')
        field('birth','1961')
        field('year','2026')
        field('partner','1985')
        run.click()
        expect(body).to_contain_text('66 → 12 → 3')
        expect(body).to_contain_text('42 tuổi mụ')
        tool('dong-tho')
        f('#tool-input [type=date]').fill('2026-10-08')
        run.click()
        layers = f('#day-layers')
        layers.locator('summary').click()
        expect(layers).to_contain_text('Tổng 11 điểm')
        capture(layers, 'layers')
        print('PASS',width,'Zhou references, Tết and Lập Xuân, mismatch, near term, partner, day layers, same origin GET only')
        page.close()
    browser.close()
