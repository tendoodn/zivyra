"""Local Chromium QA; no external network or user data."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
os.chdir(Path(__file__).resolve().parents[1]/'dist')
class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        for line in Path('_headers').read_text().splitlines()[1:]:
            key,val=line.strip().split(': ',1)
            self.send_header(key,val)
        super().end_headers()
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
Thread(target=server.serve_forever,daemon=True).start()
origin=f'http://127.0.0.1:{server.server_port}'
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'),headless=True)
    print('Chromium',browser.version)
    for width,height in [(1440,1000),(360,800)]:
        context=browser.new_context(viewport={'width':width,'height':height})
        requests=[];errors=[]
        context.route('**/*',lambda route:route.continue_() if route.request.url.startswith(origin+'/') else route.abort())
        page=context.new_page()
        page.on('request',lambda req:requests.append(req.url))
        page.on('pageerror',lambda err:errors.append(str(err)))
        page.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
        page.goto(origin)
        def fill(day='17'):
            for key,val in {'day':day,'month':'2','year':'2007','clockHour':'12','clockMinute':'0'}.items():page.locator(f'[name={key}]').fill(val)
            page.select_option('[name=genderForChart]','male'); page.select_option('[name=utcOffsetMinutes]','420')
        fill(); page.get_by_role('button',name='An sao thử nghiệm').click()
        page.locator('#result:not([hidden])').wait_for(timeout=20000)
        assert page.locator('.palace').count()==12
        assert page.locator('#normalized').inner_text().find('1/1/2007')>=0
        assert page.locator('.palace[aria-pressed=true]').count()==1
        page.locator('.palace').nth(2).click()
        assert page.locator('#detail h3').count()==1
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert all(url.startswith(origin+'/') and '?' not in url for url in requests),requests
        assert page.evaluate('localStorage.length===0 && sessionStorage.length===0')
        assert not errors,errors
        page.screenshot(path=f'../evidence/r02-{width}.png',full_page=True)
        print(f'PASS {width}px chart 12 palaces, detail, CSP, no horizontal page overflow, no external requests, no URL PII or storage')
        page.get_by_role('button',name='Xóa kết quả').click()
        assert page.locator('#result').is_hidden()
        assert page.locator('[name=year]').input_value()==''
        fill('30');page.get_by_role('button',name='An sao thử nghiệm').click()
        page.locator('#error:not([hidden])').wait_for(timeout=20000)
        assert page.locator('#result').is_hidden()
        fill();page.check('[name=unknownTime]');page.get_by_role('button',name='An sao thử nghiệm').click()
        assert 'Chưa biết giờ sinh' in page.locator('#error').inner_text()
        assert page.locator('#result').is_hidden()
        print(f'PASS {width}px clear, invalid date and unknown time')
        context.close()
    browser.close()
server.shutdown()
