import { createHash } from 'node:crypto';
import { build } from 'esbuild';
import { mkdir, copyFile, readFile, writeFile, readdir, rm, rename } from 'node:fs/promises';
const dir = 'dist',
  staging = '.dist-staging';
const lock = JSON.parse(await readFile('package-lock.json', 'utf8'));
let notices = 'ZIVYRA — notices for bundled open source dependencies\n';
for (const [base, entry] of Object.entries(lock.packages)) {
  if (!base || entry.dev || entry.optional) continue;
  const p = JSON.parse(await readFile(base + '/package.json', 'utf8'));
  const files = await readdir(base);
  const lic = files.find((x) => /^license(?:\.|$)/i.test(x));
  const content = lic
    ? await readFile(base + '/' + lic, 'utf8')
    : p.name === 'astronomy-engine'
      ? (await readFile(base + '/astronomy.js', 'utf8')).split('*/')[0] + '*/'
      : null;
  if (!content) throw new Error('Missing license: ' + p.name);
  notices += '\n--- ' + p.name + ' ' + p.version + ' (' + p.license + ') ---\n' + content + '\n';
}
notices +=
  '\n--- Vietnamese profile adapted from doanguyen/lasotuvi ace8379 \n' +
  (await readFile('docs/lasotuvi-MIT.txt', 'utf8'));
notices +=
  '\n--- Comparison rules adapted from https://github.com/littleduckcoding/horoscope ' +
  '16b26221bd385c970f6dc17b55841da202c69216 (Apache-2.0) ---\n' +
  'ZIVYRA changes: JS port of selected natal and annual rules, zero-based branches, shared major positions and Vietnamese spelling.\n' +
  (await readFile('docs/horoscope-Apache-2.0.txt', 'utf8'));
notices += '\n--- ' + (await readFile('docs/NotoSerif-OFL.txt', 'utf8'));
await rm(staging, { recursive: true, force: true });
await mkdir(staging, { recursive: true });
await build({
  entryPoints: { app: 'web/app.mjs', worker: 'web/worker.mjs' },
  bundle: true,
  outdir: staging,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  minify: true,
  legalComments: 'eof',
  logLevel: 'info',
});
for (const file of [
  'index.html',
  'styles.css',
  'serif-vi.woff2',
  '_headers',
  'icon.svg',
  'manifest.webmanifest',
])
  await copyFile('web/' + file, staging + '/' + file);
for (const file of ['_worker.js', '_routes.json']) await copyFile('pages/' + file, staging + '/' + file);
await writeFile(staging + '/NOTICE.txt', notices);
const hash = createHash('sha256');
for (const f of (await readdir(staging)).sort()) hash.update(await readFile(staging + '/' + f));
const sw = await readFile('web/sw.js', 'utf8');
await writeFile(staging + '/sw.js', sw.replace('__VERSION__', hash.update(sw).digest('hex').slice(0, 20)));
await rm(dir, { recursive: true, force: true });
await rename(staging, dir);
