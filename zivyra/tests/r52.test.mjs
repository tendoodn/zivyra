import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { period } from '../src/interpretation.mjs';
import { ids } from '../web/essays.mjs';
import { together } from '../web/books.mjs';
import { observations } from '../web/plain-portrait.mjs';
import { moves, reasons } from '../web/year-actions.mjs';
import { annual, readingPaths } from '../web/year-reading.mjs';

const charts = [1980, 1981, 2004, 2006, 2010].map((year, i) =>
  generateChart({
    profile: 'vn',
    calendar: 'solar',
    year,
    month: i + 1,
    day: i + 7,
    clockHour: [7, 2, 18, 11, 15][i],
    clockMinute: [20, 10, 50, 35, 0][i],
    unknownTime: false,
    genderForChart: i % 2 ? 'female' : 'male',
    utcOffsetMinutes: 420,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy: 'split',
  }),
);
test('Lời luận và hành động có đủ 12 chủ đề, 14 chính tinh và 9 nhóm tuổi', () => {
  for (const [rows, n] of [
    [observations, 14],
    [moves, 9],
    [reasons, 9],
  ]) {
    assert.equal(rows.length, 12);
    for (const row of rows) assert.equal(row.length, n);
    assert.equal(new Set(rows.flat()).size, 12 * n);
    assert.ok(rows.flat().every((s) => s.trim() && !s.includes('?')));
  }
});
test('Đúng người và tuổi ở cả hai chiều khi người trùng tên đọc chung', () => {
  const names = ['Bố', 'Mẹ', 'An', 'An', 'Chi'];
  const { parts } = together(charts, names, true, 2026).plain;
  for (const ch of [4, 5])
    for (const [n, row] of parts[ch].entries()) {
      const y = Number(row.title);
      assert.equal(y, 2026 + n - (ch === 4 ? 3 : 0));
      for (const [j, c] of charts.entries()) {
        const label = [2, 3].includes(j) ? 'An (hồ sơ ' + (j + 1) + ')' : names[j];
        const age = y - c.normalized.effective.year + 1;
        const k = ids.indexOf(c.palaces[period(c, age).minor].id);
        const refs = row.paths.filter((x) => x.names.includes(label));
        assert.equal(refs.length, 2);
        assert.ok(refs.some((r) => r.ch === 2 && r.n === k));
        assert.ok(parts[2][k].paths.some((r) => r.ch === ch && r.n === n && r.names.includes(label)));
        const d = refs.find((r) => r.ch === 3);
        assert.ok(parts[3][d.n].text.includes(label + ' · ' + y + ' · ' + age + ' tuổi mụ'));
      }
    }
});
test('Không tạo liên kết giả khi chưa sinh hoặc ngoài chín chặng được in', () => {
  const c = charts[0],
    decades = [[...c.palaces].sort((a, b) => a.decade[0] - b.decade[0])];
  for (const age of [0, 1, 110, 121]) {
    const rows = (n) => Array.from({ length: n }, () => ({}));
    const parts = [[], [], rows(12), rows(9), [], rows(1)];
    const year = c.normalized.effective.year + age - 1;
    readingPaths(parts, [c], ['An'], year, decades);
    assert.deepEqual(parts[5][0].paths?.map((x) => x.ch) ?? [], age === 0 || age === 121 ? [] : [2]);
  }
});
test('Lời nhìn lại không thúc giục làm lại việc đã qua', () => {
  for (const c of charts)
    for (let age = 1; age <= 95; age++) {
      const y = c.normalized.effective.year + age - 1;
      const line = annual(c, y, y + 1, (s) => s);
      if (age >= 21) assert.ok(line.includes('Nhìn lại'));
      assert.doesNotMatch(line, /hãy |\?|undefined|NaN|bạn nên /i);
    }
});
