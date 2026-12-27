// CacheStorage is origin-wide. Only retire versions belonging to this registration.
const scope = self.registration.scope;
const prefix = 'zivyra-shell-' + encodeURIComponent(new URL(scope).pathname) + ':';
const cacheName = prefix + '__VERSION__';
const legacyShell = [
  './',
  'index.html',
  'styles.css',
  'worker.js',
  'app.js',
  'manifest.webmanifest',
  'icon.svg',
  'NOTICE.txt',
].map((path) => new URL(path, scope).href);

const shell = [...legacyShell, new URL('serif-vi.woff2', scope).href];

async function install() {
  const cache = await caches.open(cacheName);
  try {
    await cache.addAll(shell.map((url) => new Request(url, { cache: 'reload' })));
  } catch (error) {
    await caches.delete(cacheName);
    throw error;
  }
}
async function belongsHere(name) {
  if (name.startsWith(prefix)) return true;
  // Before R10, versions had no scope in their name. Check their actual requests.
  if (!/^zivyra-shell-[0-9a-f]{20}$/.test(name)) return false;
  const entries = await (await caches.open(name)).keys();
  return entries.length === legacyShell.length && entries.every((r) => legacyShell.includes(r.url));
}
async function activate() {
  for (const name of await caches.keys()) {
    if (name !== cacheName && (await belongsHere(name))) await caches.delete(name);
  }
  await self.clients.claim();
}
// Keep the old worker alive until all tabs using its build have closed.
self.addEventListener('install', (e) => e.waitUntil(install()));
self.addEventListener('activate', (e) => e.waitUntil(activate()));
self.addEventListener('fetch', (e) => {
  if (e.request.method === 'GET' && shell.includes(e.request.url))
    e.respondWith(caches.open(cacheName).then(async (c) => (await c.match(e.request)) ?? fetch(e.request)));
});
