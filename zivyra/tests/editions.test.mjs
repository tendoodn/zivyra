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
for (const n of [2, 3, 5])
  test('Shared reading includes every pair and a bounded yearly walk · ' + n, () => {
    const inputs = charts.slice(0, n),
      labels = inputs.map((_, i) => 'Bạn ' + i);
    const before = structuredClone(inputs);
    const pages = together(inputs, labels, n > 2, 2026);
    assert.equal(pages[0][1].length, (n * (n - 1)) / 2);
    assert.equal(pages.at(-2)[1].length, n > 2 ? 12 : 10);
    for (const row of pages.at(-2)[1]) for (const name of labels) assert.ok(row.note.includes(name));
    assert.doesNotMatch(JSON.stringify(pages), /undefined|NaN|\[object Object\]/);
    assert.deepEqual(inputs, before);
    assert.ok(!JSON.stringify(together(inputs, labels, n > 2, null)).includes('2026 · Bính Ngọ'));
  });
test('A continuous life essay and twelve house stories are specific to the board', () => {
  const books = charts.map((c) => life(c, chapters(c), 36));
  assert.ok(
    books.every((b) => b[0][2].includes('nhận lời') && b[2][1].every((p) => p.note && p.text.length > 500)),
  );
  assert.ok(new Set(books.map((b) => b[0][2])).size > 1);
});
