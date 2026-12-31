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
import { meeting } from '../web/month-stages.mjs';
import { ids, patterns } from '../web/essays.mjs';
import { monthsAt, monthlyPosition } from '../web/period-reading.mjs';
test('12 cung đều có tình huống riêng ở bốn lứa tuổi', () => {
  const lines = ids.flatMap(id => [17, 18, 35, 60].map(age => meeting(id, age, 2025).split('. ').slice(1).join('. ')));
  assert.equal(new Set(lines).size, 48);
  for (const line of lines) assert.ok(line.length > 50 && !/[?]|undefined/.test(line));
});
test('Lời theo tuổi chỉ ở tháng chính trùng tiểu hạn', () => {
  for (const c of charts) {
    const pages = life(c, chapters(c), 2026 - c.normalized.effective.year);
    monthsAt(2025).forEach((d, i) => {
      const { a, p } = monthlyPosition(c, d);
      assert.equal(pages[6][1][i].text.includes(meeting(p.id, a.age, 2025)), !d.leapMonth && p.branch === a.minor);
    });
  }
});
test('Cách cục chung đủ tên và chỉ luận một lần', () => {
  let count = 0;
  for (const c of charts) {
    const book = together([c,c], ['An','Bình'], true, 2025);
    const text = book[2][1].map(row => row.text).join(' ');
    for (const line of patterns(c, c.palaces.find(p => p.id === ids[0]), true)) {
      assert.equal(text.split(line).length, 2);
      assert.ok(text.includes('An và Bình · ' + line));
      count++;
    }
  }
  assert.ok(count);
});
