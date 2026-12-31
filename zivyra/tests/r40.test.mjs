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
import { house } from '../web/reading.mjs';
import { byAge, thread, task } from '../web/life-stages.mjs';
test('Cùng cung Quan Lộc, ví dụ đổi theo lứa tuổi và giữ nguyên sao', () => {
  const p = house(charts[0], '官禄'),
    before = structuredClone(p);
  assert.match(byAge(p, 15), /bài khó/);
  assert.match(byAge(p, 16), /thử một ngày/);
  assert.equal(byAge(p, 59, 'nghề hiện tại'), 'nghề hiện tại');
  assert.match(byAge(p, 60), /truyền nghề/);
  assert.deepEqual(p, before);
});
test('Mười hai cung có ví dụ cho người mới tự lập và người lớn tuổi', () => {
  for (const n of [1, 5, 8]) {
    const lines = charts[0].palaces.map((p) => task(p, n));
    assert.equal(new Set(lines).size, 12);
    assert.ok(lines.every((s) => s?.length > 15));
  }
});
test('Chín chặng nối về Mệnh, đủ lời cho năm hồ sơ, giữ năm và tuổi khởi hạn', () => {
  for (const c of charts) {
    const b = life(c, chapters(c), 2027 - c.normalized.effective.year);
    assert.ok(b[1][1][0].text.includes(thread(c, 0)));
    const ps = [...c.palaces].sort((a, b) => a.decade[0] - b.decade[0]);
    for (const [i, r] of b[3][1].entries()) {
      assert.ok(r.title.includes(ps[i].decade.join('–') + ' tuổi mụ'));
      if (i) assert.ok(r.text.includes(thread(c, i)));
      if (i >= 5) assert.doesNotMatch(r.text, /tìm cơ hội nghề mới|chọn trường|giao cho mình một việc/);
    }
  }
});
test('Sách chung giữ riêng tiếng nói của từng người cùng vận khác năm', () => {
  for (const count of [2, 3, 4, 5]) {
    const cs = charts.slice(0, count);
    const b = together(
      cs,
      cs.map((_, i) => 'Vai ' + i),
      count > 2,
      2026,
    );
    for (const i of [2, 3, 6]) for (const c of cs) assert.ok(b[3][1][i].text.includes(thread(c, i)));
  }
});
import { chronicle, season, starNotes } from '../web/casebook.mjs';
import { period } from '../src/interpretation.mjs';
import { vn } from '../web/labels.mjs';
test('Chín vận có đúng 90 mốc và đúng cung tiểu hạn trên từng dòng', () => {
  for (const c of charts) {
    const stages = [...c.palaces].sort((a, b) => a.decade[0] - b.decade[0]).slice(0, 9);
    const years = new Set();
    for (const p of stages) {
      const rows = chronicle(c, p).split('\n');
      assert.equal(rows.length, 10);
      rows.forEach((line, j) => {
        const a = period(c, p.decade[0] + j);
        years.add(a.year);
        assert.ok(
          line.startsWith(a.year + ' · ' + a.age + ' tuổi mụ · ' + vn(c.palaces[a.minor].id) + ' · '),
        );
      });
    }
    assert.equal(years.size, 90);
  }
});
test('Tra đủ 12 cung, ghi đúng tháng thử và chỉ dẫn nguồn sao ở sách chung', () => {
  for (const c of charts) {
    const months = c.palaces.map((p) => season(c, p, 2026)).filter(Boolean);
    assert.equal(new Set(months).size, 12);
    const known = new Map();
    for (const p of c.palaces) {
      const text = starNotes([c, c], ['A', 'B'], p.id, known);
      assert.ok(text.includes('A · ') && text.includes('B · '));
      assert.doesNotMatch(text, /undefined|NaN|\?/);
    }
  }
});
