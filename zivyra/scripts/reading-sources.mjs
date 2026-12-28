// Manual checks against the four Lập Xuân times, twelve dates and examples
// provided by Louis. The source gives minute precision, not a timestamp in seconds.
import assert from 'node:assert/strict';
import { calendarDay } from '../src/almanac.mjs';
import { generateChart } from '../src/engine.mjs';
import { annual } from '../src/vn-profile.mjs';
import { yearlySeat, overlay } from '../web/method.mjs';
import { names } from '../src/vn-tables.mjs';
const cases = [
  [1990, 4, 9, 14, 6],
  [2025, 3, 21, 10, 1],
  [2026, 4, 3, 2, 2],
  [2027, 4, 8, 46, 3],
];
for (const [year, day, hour, minute, stem] of cases) {
  const read = (t) => calendarDay({ year, month: 2, day, hour, minute: minute + t }).pillars;
  const pair = (t) => [read(t)[0].stem, read(t)[1].branch];
  assert.deepEqual(pair(-1), [stem - 1, 1]);
  assert.deepEqual(pair(1), [stem, 2]);
  console.log(
    'PASS',
    year,
    'Lập Xuân within ±1 min at UTC+7',
    hour,
    minute,
    'first minute on new side',
    pair(0)[0] === stem ? 'listed minute' : 'following minute',
  );
}
for (const [i, day] of [4, 5, 5, 5, 5, 7, 7, 7, 8, 7, 7, 5].entries()) {
  const year = i === 11 ? 2027 : 2026,
    month = ((i + 1) % 12) + 1;
  const branch = (d, h) => calendarDay({ year, month, day: d, hour: h, minute: 59 }).pillars[1].branch;
  assert.equal(branch(day - 1, 23), (i + 1) % 12);
  assert.equal(branch(day, 23), (i + 2) % 12);
  console.log('PASS solar month boundary', year, month, day);
}
const birth = {
  profile: 'vn',
  calendar: 'solar',
  month: 6,
  day: 10,
  clockHour: 10,
  clockMinute: 30,
  unknownTime: false,
  utcOffsetMinutes: 420,
  trueSolar: false,
  lateZi: 'next-day',
  leapPolicy: 'split',
};
for (const genderForChart of ['male', 'female']) {
  for (let year = 1984; year < 2044; year++) {
    const c = generateChart({ ...birth, year, genderForChart });
    const base = c.palaces.find((p) => p.isMenh).decade[0];
    const dir = (year % 2 === 0) === (genderForChart === 'male') ? 1 : -1;
    for (let age = 1; age <= 120; age++) {
      const a = annual(c, age);
      if (age < base) {
        assert.equal(yearlySeat(c, a), null);
        continue;
      }
      const offset = (age - base) % 10;
      // Test by tracing an independent walk from the opposite, including its reversal.
      let b = a.decade;
      for (let i = 1; i <= offset; i++) b = (b + 12 + (i === 1 ? 6 : i === 2 ? -dir : dir)) % 12;
      assert.equal(yearlySeat(c, a), b);
    }
  }
}
console.log('PASS LN.Mệnh walk invariants on 60 years × 2 × 120 ages. Not independent school acceptance.');
const c = generateChart({ ...birth, year: 1990, month: 7, day: 25, clockHour: 1, genderForChart: 'male' });
const pair = overlay(c, 6)
  .slice(2)
  .map((s) => names[s.ref]);
console.log('HOLD can Canh · Khoa, Kỵ · supplied example', ['Thái Âm', 'Thiên Đồng'], 'lasotuvi', pair);
console.log(
  'HOLD Thiên Phủ · supplied example đắc, brightness in Nô Bộc',
  c.palaces[11].stars.find((s) => s.ref === 7)?.brightness,
);
