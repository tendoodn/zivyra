"""Run after building and starting scripts/serve-pages.mjs on loopback."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

base = 'http://127.0.0.1:3000/'
chapters = json.loads(Path('src/zhou-lines.json').read_text(encoding='utf-8'))
assert len(chapters) == 64
with sync_playwright() as play:
    browser = play.chromium.launch(executable_path='/usr/bin/chromium')
    context = browser.new_context(viewport={'width': 360, 'height': 800}, reduced_motion='reduce')
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    context.on('request', lambda request: errors.append('unexpected request')
               if request.method != 'GET' or '?' in request.url or not request.url.startswith(base) else None)
    page.goto(base)
    page.get_by_text('Đã sẵn sàng dùng ngoại tuyến.', exact=True).wait_for()
    context.set_offline(True)
    page.reload()
    page.locator('#menu').click()
    page.locator('nav a[href="#kinh-dich"]').first.click()
    page.locator('#oracle-learn summary').click()
    # Read every button's actual DOM after an offline reload. Never follow a source link.
    result = page.locator('#oracle-learn').evaluate("""learn => {
      const select = learn.querySelector('select');
      return Array.from(select.options, option => {
        select.value = option.value;
        select.dispatchEvent(new Event('change'));
        const group = learn.querySelector('#zhou-study');
        const source = learn.querySelector('a[href*="wikisource"]');
        const views = Array.from(group.querySelectorAll('button'), (button, i) => {
          button.click();
          const view = group.querySelector('article');
          const active = group.querySelectorAll('button[aria-pressed=true]');
          if (active.length !== 1 || active[0] !== button ||
              view.dataset.hexagram !== option.value || +view.dataset.line !== i ||
              group.scrollWidth > group.clientWidth || document.documentElement.scrollWidth > innerWidth)
            throw Error('Focus, passage or width at ' + option.value + '/' + i);
          return Array.from(view.querySelectorAll('blockquote[lang=zh-Hant]'), el => el.textContent);
        });
        return [decodeURI(source.href), views];
      });
    }""")
    assert len(result) == len(chapters)
    for chapter, (url, views) in zip(chapters, result):
        assert url == 'https://zh.wikisource.org/wiki/周易/' + chapter['name'], url
        assert views == [[chapter['statement'], chapter['image']], *[[line] for line in chapter['lines']]]
    assert sum(len(v) for _, v in result) == 450
    assert not errors, errors
    print('PASS offline shell at 360px, all 64 sources, 450 selections, 514 Chinese passages, no outbound requests')
    browser.close()
