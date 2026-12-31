// Independent walk based on littleduckcoding, core/main.py, _init_tieuhan and
// _init_nguyethan. Compare ordinary months only, using explicit lunar input.
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { monthlyPosition } from '../web/period-reading.mjs';
let count = 0;
for (const genderForChart of ['male', 'female']) {
  for (let i = 0; i < 12; i++) {
    const year = 1984 + i, month = 1 + i, hour = (5 * i + 2) % 12;
    const c = generateChart({
      year, month, day: 8, leapMonth: false, profile: 'vn', calendar: 'lunar-vn',
      clockHour: hour * 2, clockMinute: 0, unknownTime: false, genderForChart,
      utcOffsetMinutes: 420, trueSolar: false, lateZi: 'next-day', leapPolicy: 'split',
    });
    let minor = [10, 7, 4, 1][i % 4];
    const step = genderForChart === 'male' ? 1 : 11;
    for (let y = year; y < 2020; y++) minor = (minor + step) % 12;
    for (let y = 2020; y < 2032; y++) {
      let seat = minor;
      for (let k = 1; k < month; k++) seat = (seat + 11) % 12;
      for (let k = 0; k < hour; k++) seat = (seat + 1) % 12;
      for (let m = 1; m <= 12; m++) {
        const pos = monthlyPosition(c, { year: y, month: m, leapMonth: false });
        assert.equal(pos.a.minor, minor);
        assert.equal(pos.p.branch, seat);
        seat = (seat + 1) % 12;
        count++;
      }
      minor = (minor + step) % 12;
    }
  }
}
console.log(count, 'ordinary months, 24 charts, 2020–2031');
console.log('PASS');
