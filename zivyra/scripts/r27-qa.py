"""Manual Chromium checks using only the local Pages adapter and synthetic inputs."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

out = Path(os.environ['QA_DIR'])
out.mkdir(exist_ok=True, parents=True)
base = os.getenv('QA_URL', 'http://127.0.0.1:3000/')
assert base == 'http://127.0.0.1:3000/'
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
        group = f('#khoc-hu-comparison')
        group.locator('summary').click()
        natal, flow = group.locator('table').first, group.locator('table').last
        expect(natal.locator('tr.different')).to_have_count(2)
        original = natal.inner_text()
        f('#age').fill('4')
        expect(flow).to_contain_text('Lưu 2014')
        expect(group).to_contain_text('hai sao lưu cùng đến Tý')
        capture(group, 'khoc-hu')
        f('#age').fill('5')
        expect(flow).to_contain_text('Lưu 2015')
        expect(group).to_contain_text('hai cung khác nhau')
        assert natal.is_visible() and natal.inner_text() == original
        expect(f('#reference-body li')).to_have_count(17)
        print('PASS', width, 'two natal grade differences, two annual stars together then apart, 17 annual stars')
        tool('bat-tu')
        f('#tool-input [type=date]').fill('2014-03-05')
        f('#tool-input [type=time]').fill('23:02')
        run.click()
        panel, zi = f('.gate-panel'), f('.zi-option')
        expect(panel).to_contain_text('Kinh Trập')
        for phrase in ['Giờ Tý bắt đầu lúc 23:00', 'sau 117 giây', 'sau 136 giây']:
            expect(panel.locator('.hour-boundary')).to_contain_text(phrase)
        expect(zi.locator('p').first).to_contain_text('Đang dùng')
        cols = body.locator('.pillars > div')
        before = cols.all_inner_texts()
        capture(panel, 'gate-zi')
        f('#tool-input [name=rollover]').select_option('midnight')
        run.click()
        expect(zi.locator('p').nth(1)).to_contain_text('Đang dùng')
        after = cols.all_inner_texts()
        assert len(before) == len(after) == 4
        assert [i for i in range(4) if before[i] != after[i]] == [2]
        capture(zi, 'zi')
        print('PASS', width, 'Kinh Trập near Tý, only day pillar changes with rollover')
        tool('kinh-dich')
        f('#oracle-learn summary').first.click()
        pick = f('#oracle-learn select')
        pick.select_option('46')
        study = f('#zhou-study')
        buttons = study.locator('button')
        expect(buttons).to_have_count(7)
        buttons.nth(5).press('Enter')
        expect(buttons.nth(5)).to_have_attribute('aria-pressed', 'true')
        expect(study.locator('blockquote[lang=zh-Hant]')).to_contain_text('升階')
        expect(study).to_contain_text('Lên thềm')
        capture(study, 'zhou')
        for q, label in [('1','Dụng Cửu'), ('2','Dụng Lục')]:
            pick.select_option(q)
            expect(buttons).to_have_count(8)
            buttons.last.click()
            expect(study.locator('h4')).to_have_text(label)
        f('#tool-input [name=method]').select_option('manual')
        f('#tool-input [type=datetime-local]').fill('2026-09-22T09:30')
        f('#tool-input [type=text]').fill('879777')
        run.click()
        expect(body).to_contain_text('Cấu → Quẻ 6 · Tụng')
        reading = f('#zhou-reading')
        reading.locator(':scope > summary').click()
        detail = reading.locator('[data-hexagram="44"][data-line="3"]')
        expect(detail).to_contain_text('其行次且')
        expect(detail).to_contain_text('Ngồi thì đau')
        capture(reading, 'zhou-reading')
        assert not errors, errors
        print('PASS', width, 'Thăng 5 by keyboard, Càn and Khôn uses, Cấu 3, local GET only')
        page.close()
    browser.close()
