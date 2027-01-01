import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters } from '../src/interpretation.mjs';
import { life, together } from '../web/books.mjs';
const charts = [1976, 1978, 1996, 1998, 2020].map((year, i) =>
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
import { gatePair, pairScenes } from '../web/gate-pairs.mjs';
import { pairReadings } from '../src/editorial.mjs';
import { yearTurn } from '../web/turning-points.mjs';
import { period } from '../src/interpretation.mjs';
test('24 cặp, ba trạng thái và hai thứ tự sao', () => {
  assert.deepEqual(Object.keys(pairScenes).sort(), Object.keys(pairReadings).sort());
  assert.equal(new Set(Object.values(pairScenes).flat()).size, 72);
  for (const k of Object.keys(pairScenes)) {
    const stars = k.split(',').map((ref) => ({ ref: +ref, type: 'major' }));
    const p = { stars, id: '命宫' };
    assert.equal(gatePair(p), '');
    for (const flags of [{ tuan: true }, { triet: true }, { tuan: true, triet: true }]) {
      const line = gatePair({ ...p, ...flags });
      assert.ok(line.includes('đồng cung tại Mệnh'));
      assert.equal(line, gatePair({ ...p, ...flags, stars: [...stars].reverse() }));
    }
    assert.equal(gatePair({ ...p, tuan: true, stars: stars.slice(1) }), '');
  }
});
test('Chỉ nối năm đầu và cuối vận có thật', () => {
  for (const c of charts)
    for (let age = 1; age <= 120; age++) {
      const a = period(c, age),
        d = c.palaces[a.decade],
        line = yearTurn(c, a);
      assert.equal(!!line, !!d?.decade.includes(age));
      if (line) assert.ok(line.includes(String(a.year)) && !/undefined|NaN/.test(line));
    }
});
test('Sách ba thế hệ gắn đúng năm chuyển vận', () => {
  const pages = together(charts, ['Ông', 'Bà', 'Bố', 'Mẹ', 'Con'], true, 2026);
  let count = 0;
  for (const [i, row] of pages[5][1].entries())
    for (const c of charts) {
      const age = 2027 + i - c.normalized.effective.year;
      const line = yearTurn(c, period(c, age));
      if (line) {
        assert.ok(row.text.includes(line));
        count++;
      }
    }
  assert.ok(count >= 5);
});
test('Ba bản phổ thông đủ từng mục và không buộc người đọc giải mã thuật ngữ', () => {
  const c = charts[2];
  for (const [i, pages] of [
    life(c, chapters(c), 30),
    together(charts.slice(0, 2), ['An', 'Lan'], false, 2025),
    together(charts, ['Ông', 'Bà', 'Bố', 'Mẹ', 'Con'], true, 2025),
  ].entries()) {
    const { parts } = pages.plain;
    assert.deepEqual(
      parts.map((r) => r.length),
      pages.slice(0, 8).map(([, r]) => r.length),
    );
    assert.equal(parts[2].length, 12);
    const years = parts[3]
      .flatMap((r) => r.text.split('\n\n'))
      .filter((line) => /[0-9]{4} · [0-9]+ tuổi mụ · /.test(line));
    assert.equal(years.length, 90 * [1, 2, 5][i]);
    assert.doesNotMatch(
      parts
        .flat()
        .map((r) => r.text)
        .join(' '),
      /tiểu hạn|Tứ Hóa|tuần triệt|chính tinh|lưu niên|undefined|NaN|\?/i,
    );
    assert.ok(parts.flat().every((r) => r.title && r.text));
  }
});
