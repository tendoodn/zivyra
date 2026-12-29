// Synthetic clock readings, UTC+7. Compare the full corrected time with an
// independent apparent solar hour angle, unwrapped around the civil minute.
import { HourAngle, Observer, Body } from 'astronomy-engine';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { normalizeBirth } from '../src/engine.mjs';
const dates = new Set(
  readFileSync('evidence/r29/zi.csv', 'utf8')
    .trim()
    .split('\n')
    .slice(1)
    .map((line) => line.split(',')[0]),
);
assert.equal(dates.size, 93);
dates.add('1976-01-01');
for (let year = 1976; year <= 2050; year++)
  for (let month = 0; month < 12; month++)
    dates.add(new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 10));
const report = [];
for (const longitude of [102, 105, 110]) {
  const observer = new Observer(16, longitude, 0);
  const stats = {
    longitude,
    dates: dates.size,
    samples: 0,
    near: 0,
    range: 0,
    accepted: 0,
    previous: 0,
    next: 0,
    late: 0,
    returned: 0,
    maxErrorSeconds: 0,
  };
  for (const iso of dates) {
    const [year, month, day] = iso.split('-').map(Number);
    for (const mins of [0, 5, 1375, 1380, 1385, 1435]) {
      const instant = new Date(Date.parse(iso) + (mins - 420) * 60000);
      const hour = HourAngle(Body.Sun, instant, observer);
      const seconds = (hour + 12) * 3600;
      const apparent = seconds + Math.round((mins * 60 - seconds) / 86400) * 86400;
      for (const lateZi of ['current-day', 'next-day']) {
        stats.samples++;
        let n;
        try {
          n = normalizeBirth({
            year,
            month,
            day,
            genderForChart: 'male',
            profile: 'vn',
            calendar: 'solar',
            utcOffsetMinutes: 420,
            trueSolar: true,
            longitude,
            clockHour: Math.floor(mins / 60),
            clockMinute: mins % 60,
            lateZi,
            unknownTime: false,
            leapPolicy: 'split',
          });
        } catch (err) {
          if (/sát ranh/.test(err.message)) {
            const dist = Math.min(...[0, 82800, 86400].map((t) => Math.abs(apparent - t)));
            assert.ok(dist < 240);
            stats.near++;
          } else {
            assert.match(err.message, /HOLD.*1976/);
            assert.ok(iso === '1976-01-01' || iso === '2050-12-31');
            stats.range++;
          }
          continue;
        }
        const c = n.correction;
        const diff = Math.abs(apparent - (c.dayOffset * 86400 + c.hour * 3600 + c.minute * 60 + c.second));
        assert.ok(diff < 120);
        stats.maxErrorSeconds = Math.max(stats.maxErrorSeconds, Math.ceil(diff));
        const offset = Math.floor(apparent / 86400);
        const h = Math.floor(apparent / 3600) - 24 * offset;
        assert.equal(c.dayOffset, offset);
        assert.equal(n.branch, Math.floor((h + 1) / 2) % 12);
        const advance = h === 23 && lateZi === 'next-day';
        const expected = Date.parse(iso) + (offset + Number(advance)) * 86400000;
        assert.equal(
          Date.UTC(n.adjustedSolar.year, n.adjustedSolar.month - 1, n.adjustedSolar.day),
          expected,
        );
        stats.accepted++;
        stats.previous += Number(offset < 0);
        stats.next += Number(offset > 0);
        stats.late += Number(advance);
        stats.returned += Number(offset < 0 && advance);
      }
    }
  }
  assert.equal(stats.accepted + stats.near + stats.range, stats.samples);
  report.push(stats);
}
console.log(JSON.stringify(report, null, 2));
