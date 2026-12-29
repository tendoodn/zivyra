// QA only. Compare the same civil day, before any solar-time or late-Zi adjustment.
// Never forward a calendar key into a reading. Report annual aggregates only.
import { readFile } from 'node:fs/promises';
import { calendarIndex } from '../src/offline-index.mjs';
import { validateCatalog } from '../src/catalog.mjs';
import { solarToVn, solarToCn } from '../src/calendar-vn.mjs';
import assert from 'node:assert/strict';
const catalog = JSON.parse(await readFile(new URL('../evidence/release-assets.json', import.meta.url)));
validateCatalog(catalog);
const folder = process.argv[2];
if (!folder || process.argv.length !== 3) throw Error('Give a verified calendar directory');
const idx = await calendarIndex(
  folder,
  catalog.assets.find((a) => a.name.startsWith('solar-to-')),
);
const rows = [];
const pad = (n) => String(n).padStart(2, '0');
function parts(l, split) {
  const bump = split && l.leapMonth && l.day > 15;
  const y = l.year + Number(bump && l.month === 12);
  return [pad((y - 4) % 60), pad(bump ? (l.month % 12) + 1 : l.month), pad(l.day)];
}
for (const [profile, convert] of [
  ['VN', solarToVn],
  ['CN', solarToCn],
]) {
  for (const policy of ['split', 'origin']) {
    const totals = Array(8).fill(0);
    let yearly;
    for (let i = 1; i <= 27394; i++) {
      const date = new Date(Date.UTC(1976, 0, i));
      const iso = date.toISOString().slice(0, 10);
      const [year, month, day] = iso.split('-').map(Number);
      if (month === 1 && day === 1) yearly = Array(8).fill(0);
      const ref = idx.lookup(iso, 0, 'male').split('-');
      const lunar = convert({ year, month, day });
      const p = parts(lunar, policy === 'split');
      const diff = p.map((a, j) => Number(a !== ref[j]));
      const miss = Number(diff.some(Boolean));
      const values = [1, 1 - miss, miss, ...diff, Number(lunar.leapMonth), miss * Number(lunar.leapMonth)];
      values.forEach((v, j) => {
        yearly[j] += v;
        totals[j] += v;
      });
      if (month === 12 && day === 31) rows.push([profile, policy, year, ...yearly]);
    }
    assert.equal(totals[0], 27394);
    assert.equal(totals[1] + totals[2], 27394);
    rows.push([profile, policy, 'TOTAL', ...totals]);
  }
}
assert.equal(rows.length, 304);
console.log(
  'calendar,policy,year,days,exact,different,jzDiff,monthDiff,dayDiff,localLeapDays,differentOnLocalLeap',
);
for (const row of rows) console.log(row.join(','));
