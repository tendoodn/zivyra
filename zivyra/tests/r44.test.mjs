import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters } from '../src/interpretation.mjs';
import { life, together } from '../web/books.mjs';
const charts = [1984, 1985, 2007, 1992, 1998].map((year, i) =>
  generateChart({
    profile: 'vn',
    calendar: 'solar',
    year,
    month: 2,
    day: 17,
    clockHour: 12,
    clockMinute: 0,
    unknownTime: false,
    genderForChart: i ? 'female' : 'male',
    utcOffsetMinutes: 420,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy: 'split',
  }),
);
import { nextMonths } from '../src/almanac.mjs';
const dates = nextMonths(Date.UTC(2025, 4, 29));
test('Lunar crosslinks keep the leap month and follow Tet', () => {
  const c = charts[0];
  for (const book of [
    life(c, chapters(c), 2026 - c.normalized.effective.year, dates),
    together(charts, ['A', 'B', 'C', 'D', 'E'], true, 2025, dates),
  ]) {
    const m = book[6][1];
    assert.equal(m.length, 12);
    dates.forEach((d, i) => assert.deepEqual(m[i].jump, [5, d.year - 2025]));
    assert.match(m[dates.findIndex((d) => d.leapMonth)].text, /Tháng 6 nhuận/);
    assert.match(m[dates.findIndex((d) => d.year === 2026)].text, /Qua Tết 2026/);
    assert.match(book[5][1][0].text, /Đối chiếu phần 6/);
  }
});
test('No crosslinks outside calendar and empty coverage', () => {
  const c = charts[0];
  assert.equal(life(c, chapters(c), 42, [])[6][1].length, 0);
  assert.equal(life(c, chapters(c), 120)[6][1].length, 0);
});
