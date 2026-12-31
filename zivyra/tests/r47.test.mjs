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
import { relation } from '../web/month-relations.mjs';
import { monthsAt, monthlyPosition } from '../web/period-reading.mjs';
test('Mỗi cung năm có hai tam hợp và một xung chiếu ở cả bốn nhóm tuổi', () => {
  for (const c of charts) for (const annual of c.palaces) {
    const scenes = new Set();
    for (const age of [17,18,35,60]) {
      const lines = c.palaces.map(p => relation(p, annual, age, 2025)).filter(Boolean);
      assert.equal(lines.filter(x => x.includes('tam hợp')).length, 2);
      assert.equal(lines.filter(x => x.includes('xung chiếu')).length, 1);
      lines.forEach(x => scenes.add(x.split('. ').slice(1).join('. ')));
    }
    assert.equal(scenes.size, 12);
  }
});
test('Tháng nhuận không nhân đôi lời tam hợp hoặc xung chiếu', () => {
  for (const c of charts) {
    const rows = life(c, chapters(c), 2026 - c.normalized.effective.year)[6][1];
    assert.equal(rows.filter(r=>r.text.includes('của tháng tam hợp')).length,2);
    assert.equal(rows.filter(r=>r.text.includes('của tháng xung chiếu')).length,1);
    assert.doesNotMatch(rows[6].text,/của tháng (tam hợp|xung chiếu)/);
  }
});
test('Sách chung gắn quan hệ tháng năm với đúng tên', () => {
  const rows = together(charts, ['A','B','C','D','E'], true, 2025)[6][1];
  monthsAt(2025).forEach((d,i)=>{
    if (d.leapMonth) return;
    charts.forEach((c,j)=>{
      const {p,a} = monthlyPosition(c,d);
      const line = relation(p,c.palaces[a.minor],a.age,d.year);
      if(line) assert.ok(rows[i].text.includes('ABCDE'[j]+' · '+line));
    });
  });
});
