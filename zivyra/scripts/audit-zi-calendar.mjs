// QA only. Compare normalized civil dates, not chart payloads. No personal records.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { calendarIndex } from '../src/offline-index.mjs';
import { validateCatalog } from '../src/catalog.mjs';
import { normalizeBirth } from '../src/engine.mjs';
const cat = JSON.parse(readFileSync('evidence/release-assets.json'));
validateCatalog(cat);
const idx = await calendarIndex(
  process.argv[2],
  cat.assets.find((a) => a.name.startsWith('solar-to-')),
);
const gaps = new Map();
const iso = (date) => date.toISOString().slice(0, 10);
for (const line of readFileSync('evidence/r28/gaps.csv', 'utf8').trim().split('\n').slice(1)) {
  const [a, b, , fields] = line.split(',');
  for (let t = Date.parse(a); t <= Date.parse(b); t += 86400000) gaps.set(iso(new Date(t)), fields);
}
assert.equal(gaps.size, 929);
const stats = {};
const changes = [];
const day = (i) => iso(new Date(Date.UTC(1976, 0, i + 1)));
for (let i = 0; i < 27394; i++) {
  const date = day(i);
  const [year, month, d] = date.split('-').map(Number);
  const before = gaps.get(date) || 'same';
  const after = gaps.get(day(i + 1)) || (i === 27393 ? 'HOLD' : 'same');
  if (before !== after) changes.push([date, before, after]);
  for (const lateZi of ['current-day', 'next-day'])
    for (const clock of [2259, 2300, 2359]) {
      const input = {
        year,
        month,
        day: d,
        clockHour: Math.floor(clock / 100),
        clockMinute: clock % 100,
        genderForChart: 'male',
        calendar: 'solar',
        profile: 'vn',
        utcOffsetMinutes: 420,
        unknownTime: false,
        trueSolar: false,
        lateZi,
        leapPolicy: 'split',
      };
      const target = clock >= 2300 && lateZi === 'next-day' ? day(i + 1) : date;
      const group = (stats[lateZi + ' ' + clock] ??= { same: 0, different: 0, blocked: 0 });
      if (target > '2050-12-31') {
        assert.throws(() => normalizeBirth(input), /HOLD/);
        group.blocked++;
        continue;
      }
      const { effective, branch, adjustedSolar } = normalizeBirth(input);
      assert.equal(branch, clock === 2259 ? 11 : 0);
      assert.equal(
        iso(new Date(Date.UTC(adjustedSolar.year, adjustedSolar.month - 1, adjustedSolar.day))),
        target,
      );
      const ref = idx.lookup(target, branch, 'male').split('-').slice(0, 3).map(Number);
      const normalized = [(effective.year - 4) % 60, effective.month, effective.day];
      const diff = ['jiazi', 'month', 'day'].filter((_, j) => ref[j] !== normalized[j]).join('+');
      assert.equal(diff, gaps.get(target) || '');
      group[diff ? 'different' : 'same']++;
    }
}
console.error(JSON.stringify(stats, null, 2));
console.log('civilDay,keepDate,advanceDate');
for (const row of changes) console.log(row.join(','));
