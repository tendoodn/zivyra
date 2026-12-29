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
// Include the adjacent matching days to test crossings in either direction.
const days = new Set();
for (const date of gaps.keys())
  for (const offset of [-1, 0, 1])
    days.add(iso(new Date(Date.parse(date) + 86400000 * offset)));
const report = [];
for (const lateZi of ['current-day', 'next-day']) {
  const stats = { lateZi, dates: days.size, samples: 0, near: 0, same: 0, different: 0,
    entersGap: 0, leavesGap: 0, changedFields: 0 };
  for (const date of [...days].sort()) {
    const [year, month, day] = date.split('-').map(Number);
    for (const longitude of [102, 105, 110]) {
      for (const clock of [5, 2255, 2305, 2355]) {
        stats.samples++;
        const input = {
          year, month, day, longitude, lateZi, clockHour: Math.floor(clock / 100),
          clockMinute: clock % 100, genderForChart: 'male', calendar: 'solar',
          profile: 'vn', utcOffsetMinutes: 420, unknownTime: false, leapPolicy: 'split',
        };
        const civil = normalizeBirth({ ...input, trueSolar: false }).adjustedSolar;
        const before = gaps.get(iso(new Date(Date.UTC(civil.year, civil.month - 1, civil.day))));
        let n;
        try {
          n = normalizeBirth({ ...input, trueSolar: true });
        } catch (err) {
          assert.match(err.message, /sát ranh/);
          stats.near++;
          continue;
        }
        const { adjustedSolar: a, effective: e, branch } = n;
        const target = iso(new Date(Date.UTC(a.year, a.month - 1, a.day)));
        const ref = idx.lookup(target, branch, 'male').split('-').slice(0, 3).map(Number);
        const local = [(e.year - 4) % 60, e.month, e.day];
        const after = ['jiazi', 'month', 'day'].filter((_, j) => ref[j] !== local[j]).join('+');
        assert.equal(after, gaps.get(target) || '');
        stats[after ? 'different' : 'same']++;
        if (!before && after) stats.entersGap++;
        if (before && !after) stats.leavesGap++;
        if (before && after && before !== after) stats.changedFields++;
      }
    }
  }
  assert.equal(stats.samples, stats.same + stats.different + stats.near);
  report.push(stats);
}
console.log(JSON.stringify(report, null, 2));
