"""Run against the built app served on localhost port 3000."""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium')
 c=b.new_context(timezone_id='America/New_York',reduced_motion='reduce')
 page=c.new_page()
 page.goto('http://127.0.0.1:3000/')
 page.get_by_text('Đã sẵn sàng dùng ngoại tuyến.',exact=True).wait_for(timeout=15000)
 c.set_offline(True)
 page.reload()
 for utc,year in [('2026-02-16T16:59:59Z','2025'),('2026-02-16T17:00:00Z','2026')]:
    page.evaluate('(stamp)=>{Date.now=()=>Date.parse(stamp)}',utc)
    page.locator('#demo').click()
    page.locator('#cards article').first.wait_for()
    assert page.locator('#view-year').input_value()==year
    print('PASS offline, client America/New_York, Tết at',utc,year)
 page.locator('nav a[href="#kinh-dich"]').first.click()
 page.locator('#run').click()
 with page.expect_download() as dl:page.locator('#slip').click()
 assert dl.value.path().read_bytes().startswith(b'%PDF')
 print('PASS offline slip')
 b.close()
