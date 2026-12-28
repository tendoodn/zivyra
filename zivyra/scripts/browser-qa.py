"""Local Chromium QA; no external network or user data."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
qa=Path(os.environ.get('QA_DIR','evidence/browser-local')).resolve()
qa.mkdir(exist_ok=True,parents=True)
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
    for width,height in [(1440,1000),(768,1024),(360,800)]:
        context=browser.new_context(viewport={'width':width,'height':height})
        requests=[];errors=[];unexpected=[]
        allowed={origin+'/'+name for name in ['','app.js','worker.js','sw.js','styles.css','serif-vi.woff2','index.html','NOTICE.txt','manifest.webmanifest','icon.svg']}
        context.on('request',lambda req:unexpected.append('unexpected path or method') if req.url not in allowed or req.method!='GET' or req.post_data else None)
        context.route('**/*',lambda route:route.continue_() if route.request.url.startswith(origin+'/') else route.abort())
        page=context.new_page()
        page.on('request',lambda req:requests.append(req.url))
        page.on('pageerror',lambda err:errors.append(str(err)))
        page.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
        response=page.goto(origin)
        assert "script-src 'self'" in response.headers['content-security-policy']
        assert "form-action 'none'" in response.headers['content-security-policy']
        def check_typography(theme):
            heading=page.locator('#nguon h2')
            assert heading.text_content()=='Nguồn & phương pháp'
            assert heading.evaluate('''async el=>{
                await document.fonts.ready;
                return getComputedStyle(el).fontFamily.includes('Zivyra Serif') &&
                  [...document.fonts].some(f=>f.family.includes('Zivyra Serif')&&f.status==='loaded') &&
                  el.scrollWidth<=el.clientWidth;
            }''')
            heading.screenshot(path=str(qa/f'heading-{theme}-{width}.png'))
        assert page.locator('html.dark').count()==1
        page.locator('#mode').click()
        assert page.locator('html.dark').count()==0
        check_typography('light')
        def fill(day='17'):
            for key,val in {'day':day,'month':'2','year':'2007','clockHour':'12','clockMinute':'0'}.items():page.locator(f'[name={key}]').fill(val)
            page.select_option('[name=genderForChart]','male'); page.select_option('[name=utcOffsetMinutes]','420')
        fill(); page.get_by_role('button',name='Lập lá số miễn phí').click()
        page.locator('#result:not([hidden])').wait_for(timeout=20000)
        assert page.locator('.palace').count()==12
        assert page.locator('#normalized').inner_text().find('1/1/2007')>=0
        assert page.locator('.palace[aria-pressed=true]').count()==1
        page.locator('.palace[data-branch="6"]').click()
        proof=page.locator('#detail .group-proof')
        proof.locator('summary').click()
        assert 'Tử Vi (Ngọ)' in proof.inner_text() and 'Thiên Phủ (Tuất)' in proof.inner_text()
        assert 'Vũ Khúc (Dần)' in proof.inner_text() and 'Thiên Tướng (Dần)' in proof.inner_text()
        proof.screenshot(path=str(qa/f'group-{width}.png'))
        page.locator('.palace[data-branch="10"]').click()
        proof.locator('summary').click()
        assert 'Giáp cung' in proof.inner_text()
        assert 'Thiên Khôi (Dậu)' in proof.inner_text() and 'Thiên Việt (Hợi)' in proof.inner_text()
        proof.screenshot(path=str(qa/f'flanks-{width}.png'))
        page.locator('.palace').nth(2).click()
        assert page.locator('#detail h3').count()==1
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert all(url.startswith(origin+'/') and '?' not in url for url in requests),requests
        assert page.evaluate('localStorage.length===0 && sessionStorage.length===0')
        assert not errors,errors
        page.screenshot(path=str(qa/f'light-{width}.png'),full_page=True)
        print(f'PASS {width}px chart 12 palaces, detail, CSP, no horizontal page overflow, no external requests, no URL PII or storage')
        page.get_by_text("Đã sẵn sàng dùng ngoại tuyến.",exact=True).wait_for(timeout=5000)
        assert page.evaluate("indexedDB.databases().then(d=>d.length===0)")
        page.locator('#mode').click()
        assert page.locator('html.dark').count()==1
        check_typography('dark')
        print(f'PASS {width}px Nguồn & phương pháp light and dark, bundled Vietnamese font')
        assert page.locator('#decades button').count()==12
        page.locator('#decades button').nth(1).click()
        assert page.locator('#age').input_value()=='15'
        page.locator('#age').fill('19')
        assert '2025' in page.locator('#period').inner_text()
        page.locator('#reference > summary').click()
        page.locator('#reference li').first.wait_for(timeout=5000)
        assert page.locator('#reference li').count()==17
        assert 'Thái Tuế · Tỵ' in page.locator('#reference-body').inner_text()
        assert page.locator('#reference-body > table tr').count()==9
        majors=page.locator('#major-comparison')
        majors.locator('summary').click()
        assert majors.locator('tr').count()==18
        assert 'Thổ ngũ cục' in majors.inner_text()
        missing=majors.locator('tr').filter(has_text='Thiên Phủ').inner_text()
        assert 'Tuất · Chưa có' in missing and 'Tuất · Vượng' in missing
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        majors.screenshot(path=str(qa/f'majors-{width}.png'))
        page.locator('#age').fill('18')
        assert majors.locator('table').is_visible()
        page.locator('#age').fill('19')
        majors.locator('summary').click()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('#reference').screenshot(path=str(qa/f'reference-{width}.png'))
        minors=page.locator('#minor-comparison')
        minors.locator('summary').click()
        assert minors.locator('tr').count()==15
        assert 'Khác vị trí ở Thiên Khôi, Thiên Việt' in minors.inner_text()
        assert 'Khác độ sáng ở Văn Xương.' in minors.inner_text()
        assert 'Thìn · Hãm' in minors.inner_text() and 'Thìn · Đắc' in minors.inner_text()
        assert 'Khôi và Việt đổi chỗ' in minors.inner_text()
        six=page.locator('#malefic-comparison')
        six.locator('summary').click()
        assert six.locator('tr').count()==7
        assert 'Cả 6 vị trí đều khớp.' in six.inner_text()
        wealth=page.locator('#wealth-comparison')
        wealth.locator('summary').click()
        assert wealth.locator('tr').count()==14
        assert 'lasotuvi là nghịch, theo horoscope là nghịch' in wealth.inner_text()
        assert wealth.locator('tr').nth(1).locator('td').all_text_contents()==['Lộc Tồn','Ngọ · —','Ngọ · Miếu']
        assert wealth.locator('tr').nth(2).locator('td').all_text_contents()==['Bác Sĩ','Ngọ · —','Ngọ · —']
        assert 'Quan Phù ở Mão, Quan Phủ ở Mùi' in wealth.inner_text()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        wealth.screenshot(path=str(qa/f'wealth-{width}.png'))
        cycle=page.locator('#thai-tue-comparison')
        cycle.locator('summary').click()
        assert '12/12 vị trí trùng' in cycle.inner_text() and 'Tử Phủ' in cycle.inner_text()
        natal=cycle.locator('table').first
        flow=cycle.locator('table').last
        assert natal.locator('tr').count()==13 and flow.locator('tr').count()==4
        assert natal.locator('tr').nth(5).locator('td').all_text_contents()==['Quan Phù','Mão · —','Mão · —']
        assert flow.locator('tr').nth(1).locator('td').all_text_contents()==['Thái Tuế','Hợi','Tỵ']
        original=natal.inner_text()
        cycle.screenshot(path=str(qa/f'thai-tue-{width}.png'))
        page.locator('#age').fill('20')
        assert natal.inner_text()==original
        assert flow.locator('tr').nth(1).locator('td').all_text_contents()==['Thái Tuế','Hợi','Ngọ']
        minors.screenshot(path=str(qa/f'minors-{width}.png'))
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('#age').fill('121')
        assert page.locator('#reference-body').inner_text()==''
        page.locator('#age').fill('20')
        assert 'Thái Tuế · Ngọ' in page.locator('#reference-body').inner_text()
        page.locator('#reference > summary').click()
        print(f'PASS {width}px separate reference, age bounds and 17 annual stars')
        page.locator('#detail .stars summary').first.click()
        assert page.locator('#detail details[open]').count()==1
        for ext in ['png','pdf']:
            with page.expect_download() as event:
                page.locator('#'+ext).click()
            path=qa/f'chart-{width}.{ext}'
            event.value.save_as(path)
            assert path.read_bytes().startswith(b'%PDF' if ext=='pdf' else b'\x89PNG')
            if ext=='png':
                import struct
                assert struct.unpack('>II',path.read_bytes()[16:24])==(1488,2105)
        page.locator('#save').click()
        page.locator("#notice").filter(has_text="Đã lưu").wait_for(timeout=5000)
        page.locator('#pin').click()
        fill('18')
        assert page.locator('#result').is_hidden()
        assert page.locator('#board').inner_text()=='' and page.locator('#reference-body').inner_text()==''
        assert all(page.locator('#'+x).is_hidden() for x in ['save','png','pdf'])
        assert 'Thông tin đã đổi' in page.locator('#status').inner_text()
        page.locator('#birth [type=submit]').click()
        page.locator('#compare table').wait_for(timeout=10000)
        assert page.locator('#compare tr').count()==13
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path=str(qa/f'dark-{width}.png'),full_page=True)
        print(f'PASS {width}px dark, age, star, PNG/PDF downloads, opt-in save and 12-house comparison')
        context.set_offline(True)
        response=page.reload()
        assert response.from_service_worker
        page.locator('#lexicon summary').first.click()
        page.locator('#matches details').first.wait_for(timeout=5000)
        assert page.locator('#matches details').count()==109
        assert page.locator('#result').is_hidden()
        page.locator('#star-search').fill('quan phu')
        assert page.locator('#matches details').count()==2
        page.locator('#star-search').fill('Quan Phủ')
        assert page.locator('#matches details').count()==1
        page.locator('#matches summary').first.click()
        assert 'Bác Sĩ' in page.locator('#matches').inner_text()
        page.locator('#star-search').fill('<b>test</b>')
        assert page.locator('#matches details').count()==0
        assert page.locator('#lexicon b').count()==0
        page.locator('#star-search').fill('')
        page.select_option('#star-kind',label='Tứ hóa')
        assert page.locator('#matches details').count()==4
        page.locator('#matches summary').first.click()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.select_option('#star-kind',label='Đồng cung')
        assert page.locator('#matches details').count()==32
        page.locator('#star-search').fill('tu vi')
        assert page.locator('#matches details').count()==5
        page.select_option('#star-kind',label='Tam hợp')
        assert page.locator('#matches details').count()==1
        page.locator('#matches summary').first.click()
        assert 'Thiên Tướng' in page.locator('#matches').inner_text()
        assert 'chưa kết luận cách cục' in page.locator('#lexicon-rule').inner_text()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('#lexicon').screenshot(path=str(qa/f'lexicon-{width}.png'))
        page.select_option('#star-kind',label='Giáp cung')
        page.locator('#star-search').fill('van xuong')
        assert page.locator('#matches details').count()==1
        assert 'Văn Khúc' in page.locator('#matches').inner_text()
        page.locator('#star-search').fill('kinh duong')
        assert 'Đà La' in page.locator('#matches').inner_text()
        page.select_option('#star-kind',label='Vòng Bác Sĩ')
        page.locator('#star-search').fill('')
        assert page.locator('#matches details').count()==13
        page.locator('#star-search').fill('bac sy')
        assert 'Bác Sĩ · Vòng Bác Sĩ' in page.locator('#matches').inner_text()
        page.locator('#star-search').fill('quan phu')
        assert page.locator('#matches details').count()==1
        assert 'Quan Phủ' in page.locator('#matches').inner_text()
        page.locator('#star-search').fill('')
        page.select_option('#star-kind',label='Vòng Thái Tuế')
        assert page.locator('#matches details').count()==12
        page.locator('#star-search').fill('quan phu')
        assert page.locator('#matches details').count()==1
        assert 'Quan Phù · Vòng Thái Tuế · 5/12' in page.locator('#matches').inner_text()
        page.locator('#star-search').fill('Tử Phủ')
        page.locator('#matches summary').first.click()
        assert 'Tử Phù' in page.locator('#matches').inner_text()
        page.locator('#star-search').fill('')
        page.select_option('#star-kind',label='Xung chiếu')
        assert page.locator('#matches details').count()==7
        page.locator('#star-search').fill('tieu hao')
        page.locator('#matches summary').first.click()
        assert 'Đại Hao' in page.locator('#matches').inner_text()
        page.locator('#lexicon').screenshot(path=str(qa/f'opposition-{width}.png'))
        page.locator('#lexicon summary').first.click()
        print(f'PASS {width}px offline glossary without chart, accents, groups and markup')
        page.locator('#privacy summary').click()
        page.locator('#list').click()
        page.get_by_text('Mở bản 1',exact=True).click()
        page.locator('#result:not([hidden])').wait_for(timeout=15000)
        assert '1/1/2007' in page.locator('#normalized').inner_text()
        page.get_by_text('Xóa bản 1',exact=True).click()
        page.get_by_text('Chưa có bản lưu.',exact=True).wait_for(timeout=5000)
        assert page.evaluate("""async()=>{const c=await caches.open((await caches.keys()).find(k=>k.startsWith('zivyra-shell-')));
             return (await c.keys()).every(r=>!new URL(r.url).search)&&(await c.keys()).length===9}""")
        print(f'PASS {width}px offline service-worker reload, IndexedDB restore, offline chart and delete')
        page.get_by_role('button',name='Xóa kết quả').click()
        assert page.locator('#result').is_hidden()
        assert page.locator('[name=year]').input_value()==''
        fill('30');page.get_by_role('button',name='Lập lá số miễn phí').click()
        page.locator('#error:not([hidden])').wait_for(timeout=20000)
        assert page.locator('#result').is_hidden()
        fill();page.check('[name=unknownTime]');page.get_by_role('button',name='Lập lá số miễn phí').click()
        assert 'Chưa biết giờ sinh' in page.locator('#error').inner_text()
        assert page.locator('#result').is_hidden()
        print(f'PASS {width}px clear, invalid date and unknown time')
        assert not errors,errors
        assert all(url.startswith(origin+'/') and '?' not in url for url in requests)
        assert not page.evaluate('localStorage.length || sessionStorage.length')
        page.locator('#clear').click()
        fill('1')
        page.locator('[name=month]').fill('10')
        page.locator('[name=year]').fill('1978')
        page.locator('#birth [type=submit]').click()
        page.get_by_text('Âm 30/8/1978',exact=False).wait_for(timeout=8000)
        page.locator('#birth summary').click()
        page.select_option('[name=profile]','iztro')
        page.locator('#birth summary').click()
        assert page.locator('#result').is_hidden()
        page.locator('#birth [type=submit]').click()
        page.locator('#error:not([hidden])').wait_for(timeout=8000)
        assert 'HOLD' in page.locator('#error').inner_text()
        page.select_option('[name=calendar]','lunar-cn-reference')
        fill('1')
        page.locator('[name=month]').fill('1')
        page.select_option('[name=utcOffsetMinutes]','480')
        page.locator('#birth [type=submit]').click()
        page.locator('#result:not([hidden])').wait_for(timeout=10000)
        assert '18/2/2007' in page.locator('#normalized').inner_text()
        assert page.locator('#timeline').is_hidden()
        page.locator('#clear').click()
        assert page.locator('#board').inner_text()=='' and page.locator('#normalized').inner_text()==''
        assert not unexpected and not errors,(unexpected,errors)
        print(f'PASS {width}px VN day 30, iztro HOLD, CN conversion, static-only GET allowlist')
        # Reuse the 2012 and 2025 fixtures without sending inputs to the server.
        fill('15')
        page.locator('[name=month]').fill('6')
        page.locator('[name=year]').fill('2012')
        page.locator('[name=clockHour]').fill('8')
        page.locator('#birth summary').click()
        page.select_option('[name=leapPolicy]','origin-month')
        page.locator('#birth [type=submit]').click()
        page.locator('#reference > summary').click()
        khoa=page.locator('#reference tr.different').filter(has_text='Hóa Khoa')
        notes=page.locator('#reference .rule-notes')
        assert 'Tứ hóa theo can Nhâm' in notes.inner_text()
        assert 'Bàn số giữ số tháng 4' in notes.inner_text()
        assert 'Mùi · Thiên Phủ' in khoa.inner_text() and 'Mùi · Tả Phù' in khoa.inner_text()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('#reference').screenshot(path=str(qa/f'schools-{width}.png'))
        assert 'Âm 26/4/2012 (nhuận)' in page.locator('#normalized').inner_text()
        page.select_option('[name=leapPolicy]','split')
        page.locator('#birth [type=submit]').click()
        page.locator('#reference > summary').click()
        assert 'Tháng an sao 5' in page.locator('#normalized').inner_text()
        assert 'Hóa Khoa (Mùi → Ngọ)' in notes.inner_text()
        assert 'Thiên Phủ (Mùi)' in notes.inner_text()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('#reference').screenshot(path=str(qa/f'leap-{width}.png'))
        majors.locator('summary').click()
        assert majors.locator('table').count()==2
        second=majors.locator('table').last
        assert 'Mộc tam cục' in second.inner_text() and 'Kim tứ cục' in second.inner_text()
        assert '14 sao đổi cung' in majors.inner_text()
        minors.locator('summary').click()
        assert minors.locator('table').count()==2
        delta=minors.locator('table').last
        assert delta.locator('tr').count()==5
        assert 'Tả Phù' in delta.inner_text() and 'Bát Tọa' in delta.inner_text()
        assert 'Văn Xương' not in delta.inner_text()
        assert 'Mùi' in delta.inner_text() and 'Thân' in delta.inner_text()
        six.locator('summary').click()
        assert 'Đổi tháng an sao không làm thay đổi' in six.inner_text()
        wealth.locator('summary').click()
        assert 'Đổi tháng an sao không làm dịch chuyển 13' in wealth.inner_text()
        if not cycle.evaluate('(el)=>el.open'):
            cycle.locator('summary').click()
        assert 'Chuyển tháng an sao giữ nguyên 12 vị trí' in cycle.inner_text()
        print(f'PASS {width}px Thái Tuế natal, annual age change, spelling, offline search and leap month')
        assert 'lasotuvi là thuận, theo horoscope là thuận' in wealth.inner_text()
        print(f'PASS {width}px Lộc Tồn, Bác Sĩ, directions, missing grades, Quan Phù and Quan Phủ, offline oppositions')
        minors.screenshot(path=str(qa/f'minor-leap-{width}.png'))
        print(f'PASS {width}px 14 minor stars, separate leap shifts, grade differences and flanking pairs')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert 'Ngọ · Thiên Phủ' in khoa.inner_text() and 'Mùi · Tả Phù' in khoa.inner_text()
        page.locator('#clear').click()
        fill('21')
        for k,v in [('month','5'),('year','2012'),('clockHour','0')]:
            page.locator('[name='+k+']').fill(v)
        page.locator('#birth [type=submit]').click()
        page.locator('#reference > summary').click()
        majors.locator('summary').click()
        assert 'Hai nguồn khác nhau về sinh khắc' in majors.inner_text()
        majors.screenshot(path=str(qa/f'dispute-{width}.png'))
        assert 'Mệnh sinh Cục' in majors.inner_text() and 'Mệnh khắc Cục' in majors.inner_text()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('#clear').click()
        print(f'PASS {width}px major positions, missing grade, independent month effects and relation warning')
        # Frozen 1985-02-08 at Tý, first disputed Hỏa/Linh starts.
        fill('8')
        page.locator('[name=year]').fill('1985')
        page.locator('[name=clockHour]').fill('0')
        page.locator('#birth [type=submit]').click()
        page.locator('#reference > summary').click()
        six.locator('summary').click()
        assert 'Ất Sửu · Âm nam · giờ Tý' in six.inner_text()
        assert six.locator('tr.different').count()==2
        assert six.locator('tr').nth(5).locator('td').all_text_contents()==['Hỏa Tinh','Tuất · Hãm','Mão · Đắc']
        assert six.locator('tr').nth(6).locator('td').all_text_contents()==['Linh Tinh','Mão · Đắc','Tuất · Hãm']
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        six.screenshot(path=str(qa/f'malefics-{width}.png'))
        page.locator('#clear').click()
        print(f'PASS {width}px six stars, leap invariance and disputed starts')
        fill('29')
        page.locator('[name=month]').fill('1')
        page.locator('[name=year]').fill('2025')
        page.locator('[name=clockHour]').fill('0')
        page.locator('[name=clockMinute]').fill('5')
        page.check('[name=trueSolar]')
        page.locator('[name=longitude]').fill('105')
        for policy,day in [('current-day','28'),('next-day','29')]:
            page.select_option('[name=lateZi]',policy)
            page.locator('#birth [type=submit]').click()
            page.locator('#result:not([hidden])').wait_for(timeout=10000)
            assert 'hôm trước' in page.locator('#clock-note').inner_text()
            assert 'Tý muộn' in page.locator('#clock-note').inner_text()
            assert f'Ngày an sao {day}/1/2025' in page.locator('#normalized').inner_text()
        page.locator('[name=clockMinute]').fill('13')
        page.locator('#birth [type=submit]').click()
        page.locator('#error:not([hidden])').wait_for(timeout=8000)
        assert 'sát ranh' in page.locator('#error').inner_text()
        assert page.locator('#clock-note').inner_text()==''
        page.locator('#clear').click()
        print(f'PASS {width}px offline same-palace different hosts, solar midnight and Zi HOLD')
        # Edit in the same task before the worker can reply.
        fill()
        page.evaluate("""() => {
          const form = document.querySelector('#birth');
          form.requestSubmit();
          if (!form.querySelector('[type=submit]').disabled) throw Error('worker did not start');
          form.elements.day.value='18';
          form.elements.day.dispatchEvent(new Event('input',{bubbles:true}));
        }""")
        assert page.locator('#birth [type=submit]').is_enabled()
        assert page.locator('#result').is_hidden()
        assert 'Thông tin đã đổi' in page.locator('#status').inner_text()
        print(f'PASS {width}px stale result and in-flight edit invalidation, pin preserved')
        # Feed an inert markup sentinel through the real worker-to-DOM path.
        page.evaluate("""() => {
          const Original = window.Worker;
          window.Worker = class extends Original {
            constructor(...args) {
              super(...args);
              this.addEventListener('message', ({data}) => {
                if (data.ok) for (const palace of data.chart.palaces)
                  palace.stars[0].id = '<em id="qa-markup">sentinel</em>';
              });
            }
          };
        }""")
        fill()
        page.locator('#birth [type=submit]').click()
        page.locator('#result:not([hidden])').wait_for(timeout=10000)
        assert 'sentinel' in page.locator('#detail').inner_text()
        assert page.locator('#qa-markup').count()==0
        assert not unexpected and not errors,(unexpected,errors)
        print(f'PASS {width}px worker markup rendered as text only')
        context.close()
    browser.close()
server.shutdown()
