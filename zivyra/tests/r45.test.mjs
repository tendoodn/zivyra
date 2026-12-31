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
import { monthsAt, monthlyPosition, monthlyPages } from '../web/period-reading.mjs';
import { vnToSolar, solarToVn } from '../src/calendar-vn.mjs';
test('Năm chọn riêng đủ mọi tháng âm còn trong lịch Việt', () => {
  for (let year = 1976; year <= 2050; year++) {
    const dates = monthsAt(year);
    let prev;
    for (const d of dates) {
      const first = { ...d, day: 1 },
        solar = vnToSolar(first);
      assert.deepEqual(solarToVn(solar), first);
      const t = Date.UTC(solar.year, solar.month - 1, solar.day);
      if (prev) assert.ok([29, 30].includes((t - prev) / 86400000));
      prev = t;
    }
    assert.equal(dates[0].month, 1);
    assert.equal(dates.at(-1).month, year === 2050 ? 11 : 12);
  }
});
test('Tháng Sáu nhuận năm 2025 cùng cung, khác lời và cùng liên kết năm', () => {
  const c = charts[0],
    pages = life(c, chapters(c), 42),
    rows = pages[6][1];
  assert.equal(rows.length, 13);
  assert.match(rows[6].title, /6 nhuận/);
  assert.notEqual(rows[5].text, rows[6].text);
  assert.deepEqual(rows[6].jump, [5, 0]);
  for (const chart of charts) {
    const seats = monthsAt(2025).map((d) => monthlyPosition(chart, d).p.branch);
    assert.equal(seats[5], seats[6]);
    assert.equal(new Set(seats).size, 12);
  }
});
test('Gộp lời trùng, giữ căn cứ của từng người', () => {
  const c = charts[0];
  for (const row of monthlyPages([c, c], ['An', 'Bình'], 2025)) {
    assert.match(row.text, /An và Bình ·/);
    assert.match(row.note, /An ·.*Bình ·/);
  }
});
