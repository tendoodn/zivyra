const cacheName = 'zivyra-shell-__VERSION__';
const shell = [
  './',
  'index.html',
  'styles.css',
  'worker.js',
  'app.js',
  'manifest.webmanifest',
  'icon.svg',
  'NOTICE.txt',
].map((path) => new URL(path, self.registration.scope).href);
self.addEventListener('install', (e) => e.waitUntil(caches.open(cacheName).then((c) => c.addAll(shell))));
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith('zivyra-shell-') && name !== cacheName) await caches.delete(name);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener('fetch', (e) => {
  if (e.request.method === 'GET' && shell.includes(e.request.url))
    e.respondWith(caches.open(cacheName).then(async (c) => (await c.match(e.request)) ?? fetch(e.request)));
});
