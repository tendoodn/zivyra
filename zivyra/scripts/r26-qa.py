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
        page = browser.new_page(viewport={'width': width, 'height': 1000},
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
        group = f('#year-star-comparison')
        group.locator('summary').click()
        expect(group).to_contain_text('6/6 vị trí trùng')
        expect(group).to_contain_text('Thiên Hỷ khác Hỷ Thần')
        expect(group).to_contain_text('giữ nguyên sáu địa chi')
        birth, flow = group.locator('table').first, group.locator('table').last
        expect(birth.locator('tr')).to_have_count(7)
        expect(flow.locator('tr')).to_have_count(4)
        f('#age').fill('22')
        expect(flow).to_contain_text('Lưu 2033')
        stable, first = birth.inner_text(), flow.locator('td:last-child').all_inner_texts()
        f('#age').fill('23')
        expect(flow).to_contain_text('Lưu 2034')
        assert birth.is_visible() and birth.inner_text() == stable
        assert first != flow.locator('td:last-child').all_inner_texts()
        assert 'Thiên Hỷ' not in flow.inner_text()
        # Fit the full table below the sticky header for the evidence image.
        if width == 360:
            page.set_viewport_size({'width': width, 'height': 1250})
            group.evaluate('el => window.scrollBy(0, el.getBoundingClientRect().top - 110)')
        capture(group, 'year-stars')
        if width == 360:
            page.set_viewport_size({'width': width, 'height': 800})
            page.goto(base)
            page.reload()
            page.goto(base+'#lap-la-so')
            for name, value in [('day','15'), ('month','6'), ('year','1990'), ('clockHour','8'), ('clockMinute','0')]:
                f('#birth [name='+name+']').fill(value)
            f('#birth [name=genderForChart]').select_option('female')
            f('#birth [type=submit]').click()
            expect(f('#normalized')).to_contain_text('1990')
            f('#reference > summary').click()
            group.locator('summary').click()
            expect(group).to_contain_text('chỉ horoscope ghi Thiên Mã hãm')
            assert birth.locator('tr').nth(1).locator('td').all_text_contents() == [
                'Thiên Mã','Thân · —','Thân · Hãm']
            capture(birth, 'horse')
            print('PASS', width, 'missing grade on natal chart preserved')
        print('PASS', width, 'six natal, three annual, no invented fourth annual, age toggle')
        def check_gate():
            panel = f('.gate-panel')
            expect(panel).to_contain_text('Lập Xuân')
            expect(panel).to_contain_text('13 giây')
            expect(panel).to_contain_text('chưa thống nhất')
            assert panel.locator('td').all_text_contents() == [
                '03:01:55','03:02','03:02:08','03:03','03:02:08','03:03']
            assert panel.evaluate('x => x.scrollWidth <= x.clientWidth')
        tool('cung-phi')
        field('moment', '2026-02-04T03:02')
        run.click()
        check_gate()
        tool('bat-tu')
        f('#tool-input [type=date]').fill('2026-02-04')
        f('#tool-input [type=time]').fill('03:02')
        run.click()
        check_gate()
        capture(f('.gate-panel'), 'gate')
        f('#tool-input [type=time]').fill('03:08')
        run.click()
        expect(body).to_contain_text('Nhật')
        expect(f('.gate-panel')).to_have_count(0)
        print('PASS', width, 'Lập Xuân · Bát Tự, Cung Phi, warning cleared')
        tool('kinh-dich')
        f('#tool-input [name=method]').select_option('manual')
        f('#tool-input [name=topic]').select_option('money')
        f('#tool-input [type=datetime-local]').fill('2026-02-04T03:02')
        f('#tool-input [type=text]').fill('879777')
        run.click()
        expect(body).to_contain_text('Cấu → Quẻ 6 · Tụng')
        check_gate()
        guide = f('#change-guide')
        guide.locator('summary').click()
        expect(guide).to_contain_text('Thê Tài (Giáp Dần Mộc) phục dưới hào 2')
        expect(guide).to_contain_text('Mậu Ngọ Hỏa (hồi đầu khắc)')
        expect(f('.yao').nth(4)).to_contain_text('Phục thần · Giáp Dần Mộc')
        capture(guide, 'change')
        assert not errors, errors
        print('PASS', width, 'Cấu to Tụng, hidden under 2, return at 3, UTC+7, local GET only')
        page.close()
    browser.close()
