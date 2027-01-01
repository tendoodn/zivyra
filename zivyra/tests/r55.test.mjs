import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters } from '../src/interpretation.mjs';
import { life } from '../web/books.mjs';
const charts = [1976, 1978, 2007, 2023, 2023].map((year, i) =>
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
import { monthsAt, monthlyPosition } from '../web/period-reading.mjs';
import { annual } from '../web/year-reading.mjs';
import { together } from '../web/books.mjs';
import { firstStep, lookingBack, smallChild } from '../web/growing-up.mjs';
test('Mười hai việc nhỏ và lời nhìn lại không lẫn vai người lớn', () => {
  for (const fn of [firstStep, lookingBack, smallChild]) {
    const lines = Array.from({ length: 12 }, (_, i) => fn(i));
    assert.equal(new Set(lines).size, 12);
    assert.doesNotMatch(lines.join(' '), /trả góp|hôn nhân|đi làm|lương|undefined/);
  }
});
test('Hai trẻ cùng năm sinh, tháng nhuận riêng và ba năm nhìn lại', () => {
  const parts = together(charts.slice(-2), ['An', 'An'], true, 2025).plain.parts;
  assert.equal(parts[6].length, 13);
  const month = parts[6].find((r) => r.title.includes('nhuận'));
  assert.match(month.text, /Tháng nhuận/);
  assert.doesNotMatch(
    [...parts[6], parts[5][0]].map((x) => x.text).join(' '),
    /thu nhập|lương|trả góp|đi làm|vợ chồng/,
  );
  const lines = [2023, 2024, 2025].map((y) => annual(charts[3], y, 2026, (s) => s).split('mụ. ')[1]);
  assert.equal(new Set(lines).size, 3);
});
test('Lời chuyển rút gọn và lời luận sau tuổi 80', () => {
  for (const c of charts.slice(0, 2)) {
    const lines = Array.from({ length: 12 }, (_, n) => annual(c, 2058 + n, 2058, (s) => s));
    assert.doesNotMatch(lines.join(' '), /cũng là lúc chủ đề|undefined|NaN/);
    assert.ok(lines.every((line) => line.includes('tuổi mụ')));
  }
});

import { monthStory } from '../web/monthly-stories.mjs';
import { ids } from '../web/essays.mjs';
test('Học cùng bạn và giúp người trẻ giữ đúng vai trong lời luận tháng', () => {
  const c = charts[2];
  for (const [age, k, y, phrase] of [[20,5,0,'đổi bài'], [44,9,2,'tự làm phần cuối']]) {
    const minor = c.palaces.findIndex(p=>p.id===ids[y]);
    const p = c.palaces.find(p=>p.id===ids[k]);
    const text = monthStory(c,{a:{minor,age},p},{year:2026,month:1},true,'giữ công bằng giữa các con',s=>s);
    assert.ok(text.includes(phrase));
    assert.doesNotMatch(text,/giữa các con/);
  }
});
