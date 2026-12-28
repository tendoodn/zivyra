// Loopback adapter to exercise the built Pages handler and real static CSP together.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import handler from '../dist/_worker.js';
const port = Number(process.argv[2] || 3000);
const policy = Object.fromEntries(
  (await readFile('dist/_headers', 'utf8'))
    .trim()
    .split('\n')
    .slice(1)
    .map((line) => {
      const k = line.indexOf(':');
      return [line.slice(0, k).trim(), line.slice(k + 1).trim()];
    }),
);
const types = {
  html: 'text/html',
  js: 'text/javascript',
  css: 'text/css',
  svg: 'image/svg+xml',
  woff2: 'font/woff2',
  webmanifest: 'application/manifest+json',
  txt: 'text/plain',
};
const ASSETS = {
  async fetch(request) {
    let path = new URL(request.url).pathname;
    if (path === '/') path = '/index.html';
    if (/^\/[a-zA-Z0-9-]+\.\w+$/.test(path)) {
      try {
        const bytes = await readFile('dist' + path);
        return new Response(bytes, {
          headers: { ...policy, 'Content-Type': types[path.split('.')[1]] || 'application/octet-stream' },
        });
      } catch {}
    }
    return new Response(null, { status: 404 });
  },
};
createServer(async (req, res) => {
  try {
    const request = new Request('http://' + req.headers.host + req.url, {
      method: req.method,
      headers: req.headers,
      body: req.method === 'POST' ? req : undefined,
      duplex: 'half',
    });
    const out = await handler.fetch(request, { ASSETS });
    res.writeHead(out.status, Object.fromEntries(out.headers));
    res.end(Buffer.from(await out.arrayBuffer()));
  } catch {
    res.writeHead(400);
    res.end();
  }
}).listen(port, '127.0.0.1', () => console.log('Pages loopback', port));
