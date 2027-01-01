"""Exercise actual reader cross-references without submitting personal data."""
from playwright.sync_api import sync_playwright

base = 'http://127.0.0.1:3001/'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    for route, width in [('duyen-phan', 360), ('gia-dinh', 768)]:
        tab = browser.new_page(viewport={'width': width, 'height': 850}, reduced_motion='reduce')
        errors = []
        tab.on('pageerror', lambda e: errors.append(str(e)))
        tab.on('request', lambda r: errors.append('network') if not (
            r.url.startswith(base) and r.method == 'GET' and '?' not in r.url) else None)
        tab.goto(base + '#' + route)
        tab.locator('#pair-demo').click()
        book = tab.locator('#group-book')
        book.locator('.toc button').nth(2).click()
        for chapter in (5, 3):
            target = book.locator(f'article .book-paths [data-chapter="{chapter}"]').first
            if chapter == 3:
                target = book.locator('article .passage:focus [data-chapter="3"]').first
            row = int(target.get_attribute('data-row'))
            target.click()
            assert book.get_attribute('data-chapter') == str(chapter)
            assert book.locator('article .passage').nth(row).evaluate('e=>e===document.activeElement')
            assert tab.evaluate('document.documentElement.scrollWidth <= innerWidth')
        book.locator('.toc button').nth(6).click()
        links = book.locator('article .book-paths [data-chapter="5"]')
        assert links.count() == 12
        year = links.last.inner_text().split(' · ')[1].split()[0]
        links.last.click()
        assert book.locator('article .passage:focus h4').inner_text() == year
        assert not errors, errors
        print('PASS', route, width, '2 -> 5 -> 3 and 6 -> 5, focus, width, requests')
        tab.close()
    browser.close()
