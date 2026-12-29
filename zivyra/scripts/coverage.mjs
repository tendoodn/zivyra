// Offline QA of key coverage only. No birth input, no chart text, no expansion of app dates.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pointer, scan } from '../src/offline-index.mjs';
import { verifyAsset, validateCatalog } from '../src/catalog.mjs';
const catalog = JSON.parse(await readFile(new URL('../evidence/release-assets.json', import.meta.url)));
validateCatalog(catalog);
const root = process.argv[2],
  asset = catalog.assets.find((x) => x.name.startsWith('solar-to-'));
if (!root || (await verifyAsset(root, asset)).status !== 'VERIFIED')
  throw Error('Provide the pinned calendar index');
const rows = Array.from({ length: 60 }, () => ({ days: 0, local: 0, all: new Set(), vn: new Set() }));
let supported = 0;
const stats = await scan(
  join(root, asset.name),
  asset.digest,
  (r) => {
    const k = pointer(r, 0, 'male');
    const row = rows[r.jz];
    row.days++;
    row.all.add(k);
    if (!/^(19[7-9]\d|20[0-5]\d)-/.test(r.s) || r.s < '1976-01-01' || r.s > '2050-12-31') return;
    if (r.s !== new Date(Date.UTC(1976, 0, ++supported)).toISOString().slice(0, 10))
      throw Error('Calendar gap');
    row.local++;
    row.vn.add(k);
  },
  1024,
);
if (stats.count !== 2488070 || supported !== 27394) throw Error('Incomplete index');
console.log('jiazi,calendarRows,distinctKeys,rows1976to2050,distinctKeys1976to2050,keysOutsideWindow');
for (const [i, r] of rows.entries()) {
  console.log([i, r.days, r.all.size * 24, r.local, r.vn.size * 24, (r.all.size - r.vn.size) * 24].join(','));
}
