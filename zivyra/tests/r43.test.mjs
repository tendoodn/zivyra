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
import { period } from '../src/interpretation.mjs';
import { ids } from '../web/essays.mjs';
test('Annual links point to actual minor seats in both directions', () => {
  for (const c of charts)
    for (const age of [1, 30, 119, 120]) {
      const book = life(c, chapters(c), age);
      book[5][1].forEach((row, i) => {
        if (age + i > 120) return assert.equal(row.jump, undefined);
        const k = ids.indexOf(c.palaces[period(c, age + i).minor].id);
        assert.deepEqual(row.jump, [2, k]);
        assert.deepEqual(book[2][1][k].jump, [5, i]);
      });
    }
});
test('Only paired years in part two return to that section', () => {
  const b = together(charts, ['A', 'B', 'C', 'D', 'E'], true, 2026);
  const years = b[5][1].filter((r) => r.jump);
  assert.ok(years.length);
  b[5][1].forEach((r, i) =>
    assert.equal(!!r.jump, b[2][1][0].text.includes('Đối chiếu năm ' + (2026 + i) + ' ·')),
  );
});
