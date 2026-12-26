import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { verifyAsset, validateCatalog } from '../src/catalog.mjs';
import { calendarIndex } from '../src/offline-index.mjs';
const root = process.argv[2];
const catalog = JSON.parse(await readFile('evidence/release-assets.json'));
console.log(validateCatalog(catalog));
const assets = new Map(catalog.assets.map((a) => [a.name, a]));
for (const key of ['MANIFEST.json', 'SHA256SUMS.txt', 'query-offline.mjs']) {
  const result = await verifyAsset(root, assets.get(key));
  assert.equal(result.status, 'VERIFIED');
  console.log(key, assets.get(key).digest, result.status);
}
const m = JSON.parse(await readFile(join(root, 'MANIFEST.json')));
assert.equal(m.edition, catalog.tag);
assert.equal(m.engine, 'ouranic-v3.2');
const records = [...m.upfrontAssets, ...m.shards];
assert.equal(new Set(records.map((r) => r.file)).size, 64);
for (const r of records) {
  const a = assets.get(r.file);
  assert.equal(a.size, r.zstBytes ?? r.sizeBytes);
  assert.equal(a.digest, 'sha256:' + r.sha256);
  if (r.jz !== undefined) {
    assert.equal(r.charts, 8640);
    assert.equal(+a.name.slice(6, 8), r.jz);
  }
}
const checks = (await readFile(join(root, 'SHA256SUMS.txt'), 'utf8')).trim().split('\n');
assert.equal(checks.length, 65);
const remaining = new Map(assets);
remaining.delete('SHA256SUMS.txt');
for (const line of checks) {
  const [sha, name] = line.split(/\s+/);
  assert.equal(remaining.get(name).digest, 'sha256:' + sha);
  remaining.delete(name);
}
assert.equal(remaining.size, 0);
console.log('Manifest 64 and SHA256SUMS 65 entries match catalog', m.license);
const asset = assets.get(m.upfrontAssets.find((x) => x.role === 'calendar-index').file);
const start = performance.now(),
  index = await calendarIndex(root, asset);
console.log(
  asset.name,
  asset.digest,
  'VERIFIED',
  index.stats,
  'ms',
  performance.now() - start,
  'peak KiB',
  process.resourceUsage().maxRSS,
);
assert.equal(index.lookup('1985-07-04', 10, 'male'), '01-05-17-10-male');
assert.equal(index.lookup('1975-12-31', 0, 'female'), null);
const t = performance.now();
for (let i = 0; i < 10000; i++) index.lookup('1985-07-04', 10, 'male');
console.log('README key confirmed, 10k exact index lookups ms', performance.now() - t);
