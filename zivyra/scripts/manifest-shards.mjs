import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { validateCatalog } from '../src/catalog.mjs';
const data = await readFile(process.argv[2]);
const cat = JSON.parse(await readFile(new URL('../evidence/release-assets.json', import.meta.url)));
validateCatalog(cat);
const map = new Map(cat.assets.map((a) => [a.name, a]));
if ('sha256:' + createHash('sha256').update(data).digest('hex') !== map.get('MANIFEST.json').digest)
  throw Error('Manifest mismatch');
const m = JSON.parse(data);
const rows = m.shards.map(({ file, jz, zstBytes, rawBytes, charts, sha256 }, i) => {
  const a = map.get(file);
  if (i !== jz || charts !== 8640 || a.size !== zstBytes || a.digest !== 'sha256:' + sha256)
    throw Error('Shard mismatch');
  return { name: file, size: zstBytes, raw: rawBytes };
});
if (rows.length !== 60 || rows.reduce((n, r) => n + r.raw, 0) !== m.totals.rawBytes)
  throw Error('Totals mismatch');
console.log('[\n' + rows.map((x) => JSON.stringify(x)).join(',\n') + '\n]');
