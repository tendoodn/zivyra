"""Verify the generated local HTML report on loopback with no external requests."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys

from http.server import BaseHTTPRequestHandler, HTTPServer
from threading import Thread

report = Path(sys.argv[1]).read_bytes()
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path != '/':
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(report)
    def log_message(self, *args):
        pass

server = HTTPServer(('127.0.0.1', 0), Handler)
url = f'http://127.0.0.1:{server.server_port}/'
Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    for w in (360, 1440):
        page = browser.new_page(viewport={'width':w, 'height':900}, timezone_id='America/Los_Angeles')
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: errors.append('outbound') if r.url != url else None)
        page.goto(url)
        page.context.set_offline(True)
        assert page.locator('#rows tr').count() == 61
        assert page.locator('#grid button').count() == 75
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert 'Khác năm can chi, tháng' in page.locator('#answer').inner_text()
        page.locator('#zi').select_option('next')
        expect_text = page.locator('#answer').inner_text()
        assert '22/01/1985' in expect_text and 'Nếu giữ ngày' in expect_text
        page.locator('#date').fill('1985-03-20')
        assert 'Trùng cả ba' in page.locator('#answer').inner_text() and 'khác tháng' in page.locator('#answer').inner_text()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.screenshot(path=str(Path(sys.argv[2])/f'report-{w}.png'))
        page.locator('#date').fill('2050-12-31')
        assert 'Dừng tra cứu' in page.locator('#answer').inner_text()
        page.locator('#zi').select_option('keep')
        assert '31/12/2050' in page.locator('#answer').inner_text()
        page.locator('#zi').select_option('day')
        for date, expected in [('1985-01-20','Khác tháng'),('1985-02-19','Khác năm can chi'),
                               ('1985-03-21','Trùng cả ba'), ('2051-01-01','Chọn ngày')]:
            page.locator('#date').fill(date)
            assert expected in page.locator('#answer').inner_text()
        page.locator('#date').fill('2025-01-29')
        page.locator('#zi').select_option('sun')
        result=page.locator('#answer')
        assert 'Ngày tra 28/01/2025' in result.inner_text()
        page.locator('#rule').select_option('next')
        assert 'Ngày tra 29/01/2025' in result.inner_text() and 'Nếu giữ ngày (28/01/2025)' in result.inner_text()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.screenshot(path=str(Path(sys.argv[2])/f'sun-{w}.png'))
        page.locator('#time').fill('00:13')
        assert 'sát ranh' in result.inner_text() and 'Ngày tra' not in result.inner_text()
        page.locator('#lon').select_option('110')
        page.locator('#time').fill('23:59')
        assert '30/01/2025' in result.inner_text()
        page.locator('#date').fill('2050-12-31')
        assert 'Dừng tra cứu' in result.inner_text()
        page.locator('#zi').select_option('day')
        print('PASS',w,'solar correction, late Zi, stale output cleared and upper limit')
        assert page.evaluate("""() => [...document.querySelectorAll('#grid button')].every(b=>{
            b.click();
            const days=[...document.querySelectorAll('tbody tr')].reduce((a,t)=>a+Number(t.cells[2].textContent),0);
            return days===Number(b.lastChild.textContent) && b.getAttribute('aria-pressed')==='true';
        })""")
        page.locator('#reset').click()
        assert page.locator('#rows tr').count() == 61
        assert page.evaluate('!localStorage.length && !sessionStorage.length') and not errors, errors
        print('PASS',w,'offline, 75 annual totals, 61 intervals, rollover and invalid dates, no outbound requests')
        assert '22:37:58 · giờ Hợi' in page.locator('#tresult').inner_text()
        assert '23:09:58 · giờ Tý' in page.locator('#tresult').inner_text()
        page.locator('#term').screenshot(path=str(Path(sys.argv[2])/f'term-{w}.png'))
        assert page.evaluate('''() => {
          const y=document.querySelector('#tyear'),m=document.querySelector('#tmonth'),o=document.querySelector('#toffset');
          for (let i=0;i<900;i++){
            y.value=1976+Math.floor(i/12);m.value=1+i%12;o.value=i%5-2;
            o.dispatchEvent(new Event('change'));
            const result=document.querySelector('#tresult');
            if(result.querySelectorAll('div').length!==6||!result.textContent.startsWith(m.selectedOptions[0].text)||result.textContent.includes('undefined'))return false;
          }
          return document.documentElement.scrollWidth<=innerWidth;
        }''') and not errors, errors
        print('PASS', w, '900 term selectors, corrected solar times, no overflow')
        assert page.evaluate('''() => {
          const list=document.querySelector('#change');
          for(let i=0;i<80;i++){
            list.value=i;list.dispatchEvent(new Event('change'));
            if(!document.querySelector('#tresult').textContent.includes('Ngày âm sau hiệu chỉnh'))return false;
          }
          return list.options.length===81 && document.documentElement.scrollWidth<=innerWidth;
        }''') and not errors,errors
        page.locator('#term').screenshot(path=str(Path(sys.argv[2])/f'midnight-{w}.png'))
        print('PASS',w,'80 midnight cases')
        assert page.evaluate('''() => {
          const year=document.querySelector('#tyear'), month=document.querySelector('#tmonth'), offset=document.querySelector('#toffset');
          month.value='2';
          for(let y=1976;y<=2050;y++)for(let i=-2;i<=2;i++){
            year.value=y;offset.value=i;offset.dispatchEvent(new Event('change'));
            if(!document.querySelector('#tresult').textContent.includes('Năm theo Lập Xuân '+(i<0?y-1:y)))return false;
          }
          year.value=2026;offset.value=0;offset.dispatchEvent(new Event('change'));
          return document.documentElement.scrollWidth<=innerWidth;
        }''') and not errors,errors
        page.locator('#term').screenshot(path=str(Path(sys.argv[2])/f'spring-{w}.png'))
        print('PASS',w,'375 spring minutes')
        page.close()
    browser.close()
server.shutdown()
server.server_close()
print('PASS')
