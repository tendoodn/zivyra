"""Manual localhost-only Chromium test of a versioned shell across updates."""
import os
import re
from time import monotonic
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

dist = Path(__file__).resolve().parents[1] / 'dist'
build = 'A'


class Local(SimpleHTTPRequestHandler):
    def do_GET(self):
        version = build
        if self.path == '/observer':
            data = b'<!doctype html><title>Origin observer</title>'
            mime = 'text/html'
        else:
            name = self.path.removeprefix('/app/') or 'index.html'
            if name not in {p.name for p in dist.iterdir()}:
                return self.send_error(404)
            if version == 'broken' and name == 'worker.js':
                return self.send_error(503)
            data = (dist / name).read_bytes()
            if name == 'sw.js':
                data, count = re.subn(rb"'[0-9a-f]{20}'", b"'" + version.encode() + b"'", data)
                assert count == 1
            if name == 'index.html':
                data = data.replace(b'<html ', b'<html data-build="' + version.encode() + b'" ')
            mime = self.guess_type(name)
        self.send_response(200)
        self.send_header('Content-Type', mime)
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-cache' if self.path.endswith('sw.js') else 'max-age=3600')
        self.end_headers()
        try:
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError):
            if version != 'broken':
                raise  # Chromium may abort sibling requests after the intentional 503.

    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(('127.0.0.1', 0), Local)
Thread(target=server.serve_forever, daemon=True).start()
origin = f'http://127.0.0.1:{server.server_port}'
scope = origin + '/app/'
prefix = 'zivyra-shell-%2Fapp%2F:'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'))
    context = browser.new_context()
    observer = context.new_page()
    observer.goto(origin + '/observer')
    observer.evaluate("""async () => {
        const legacy=await caches.open('zivyra-shell-'+'a'.repeat(20));
        for(const path of ['', 'index.html','styles.css','app.js','worker.js',
                           'NOTICE.txt','manifest.webmanifest','icon.svg'])
          await legacy.put('/app/'+path,new Response('legacy'));
        await caches.open('zivyra-shell-%2Fother%2F:A');
        await caches.open('zivyra-shell-'+'b'.repeat(20));
        await caches.open('unrelated');
    }""")
    keep = {'unrelated', 'zivyra-shell-%2Fother%2F:A', 'zivyra-shell-'+'b'*20}

    def cache_keys():
        return set(observer.evaluate('caches.keys()'))

    def open_build(version):
        tab = context.new_page()
        response = tab.goto(scope)
        assert tab.locator('html').get_attribute('data-build') == version
        tab.locator('#offline').filter(has_text='sẵn sàng').wait_for(timeout=8000)
        if version != 'A':
            assert response.from_service_worker
        return tab

    one = open_build('A')
    two = open_build('A')
    assert cache_keys() == keep | {prefix+'A'}, cache_keys()
    print('PASS migrate exact legacy shell and preserve unrelated caches')
    build = 'broken'
    state = one.evaluate("""async()=>{
      const reg=await navigator.serviceWorker.ready;
      const result = new Promise(resolve => reg.addEventListener('updatefound',()=>{
        const w=reg.installing;
        w.addEventListener('statechange',()=>{
          if (['redundant','installed'].includes(w.state)) resolve(w.state);
        });
      }, {once:true}));
      await reg.update();
      return result;
    }""")
    assert state == 'redundant' and cache_keys() == keep | {prefix+'A'}
    assert two.reload().from_service_worker
    assert two.locator('html').get_attribute('data-build') == 'A'
    print('PASS failed worker asset 503 leaves active shell intact without broken cache')
    build = 'B'
    one.evaluate('navigator.serviceWorker.ready.then(async reg=>{await reg.update()})')
    one.locator('#offline').filter(has_text='Đã tải bản mới').wait_for(timeout=10000)
    assert cache_keys() == keep | {prefix+'A',prefix+'B'}
    one.close()
    assert two.reload().from_service_worker
    assert two.locator('html').get_attribute('data-build') == 'A'
    two.close()
    deadline = monotonic() + 10
    while prefix+'A' in cache_keys() and monotonic() < deadline:
        observer.wait_for_timeout(100)
    assert cache_keys() == keep | {prefix+'B'}, cache_keys()
    print('PASS pending notice and version A held until both tabs close, A retired on activation')
    context.set_offline(True)
    three = open_build('B')
    assert three.evaluate("async key=>(await (await caches.open(key)).keys()).length",prefix+'B') == 9
    print('PASS offline launch of version B after update despite long HTTP max-age, 9 static entries including the font')
    browser.close()
server.shutdown()
