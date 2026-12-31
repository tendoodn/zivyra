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
import { pairWindow } from '../web/turning-points.mjs';
test('Pair timeline matches both lunar ages and both reading orders', () => {
  for (const a of charts)
    for (const b of charts) {
      const text = pairWindow(a, b, 'Anh', 'Em', 2026);
      const year = Number(text.match(/năm (\d+)/)[1]);
      assert.ok(year >= 2026);
      for (const c of [a, b])
        assert.ok(text.includes('tuổi mụ ' + (year - c.normalized.effective.year + 1) + ' '));
      assert.ok(pairWindow(b, a, 'Em', 'Anh', 2026).startsWith('Đối chiếu năm ' + year));
      assert.doesNotMatch(text, /undefined|NaN|\?/);
    }
});
test('Ten pairs in family, four individual choices', () => {
  const book = together(charts, ['A', 'B', 'C', 'D', 'E'], true, 2026);
  assert.equal(book[2][1][0].text.match(/Đối chiếu năm /g).length, 10);
  assert.equal(
    life(charts[0], chapters(charts[0]), 42)[2][1].filter((p) => p.text.includes('Nếu quá dựa')).length,
    4,
  );
});
