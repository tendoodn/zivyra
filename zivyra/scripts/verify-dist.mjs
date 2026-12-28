import { readFile, readdir, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const files = (await readdir('dist')).sort();
assert.deepEqual(files, [
  'NOTICE.txt',
  '_headers',
  '_routes.json',
  '_worker.js',
  'app.js',
  'icon.svg',
  'index.html',
  'manifest.webmanifest',
  'serif-vi.woff2',
  'styles.css',
  'sw.js',
  'worker.js',
]);
let total = 0;
for (const name of files) {
  const path = 'dist/' + name,
    bytes = await readFile(path);
  assert.ok((await stat(path)).size < 25 * 1024 * 1024);
  assert.doesNotMatch(
    bytes.toString(),
    /service_role|sb_secret_|supabase\.co|google-analytics|googletagmanager/,
  );
  total += bytes.length;
  console.log(name, bytes.length, 'gzip', gzipSync(bytes).length);
}
console.log('total bytes', total);
const headers = await readFile('web/_headers', 'utf8');
for (const rule of [
  "script-src 'self'",
  "form-action 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  'X-Robots-Tag: noindex, nofollow, noarchive',
  "base-uri 'none'",
])
  assert.ok(headers.includes(rule));
assert.doesNotMatch(headers, /unsafe-(eval|inline)/);
for (const name of [...(await readdir('web'))].filter((n) => n.endsWith('.mjs') || n.endsWith('.js'))) {
  const code = await readFile('web/' + name, 'utf8');
  assert.doesNotMatch(
    code,
    /innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function\(|sendBeacon|localStorage|sessionStorage/,
  );
}
const notices = await readFile('dist/NOTICE.txt', 'utf8');
assert.ok(notices.includes(await readFile('docs/NotoSerif-OFL.txt', 'utf8')));
assert.equal((await readFile('dist/serif-vi.woff2')).subarray(0, 4).toString(), 'wOF2');
assert.match(notices, /2016 doanguyen/);
const lock = JSON.parse(await readFile('package-lock.json', 'utf8'));
for (const [path, item] of Object.entries(lock.packages)) {
  if (path && !item.dev && !item.optional)
    assert.ok(notices.includes(path.split('node_modules/').at(-1) + ' ' + item.version));
}
console.log('PASS artifact allowlist, size, CSP directives, text-only DOM and bundled license notices');
assert.match(notices, /littleduckcoding\/horoscope 16b26221/);
assert.ok(notices.includes(await readFile('docs/horoscope-Apache-2.0.txt', 'utf8')));
