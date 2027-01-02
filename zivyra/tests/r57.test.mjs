import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters } from '../src/interpretation.mjs';
import { life } from '../web/books.mjs';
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
import { together } from '../web/books.mjs';
import { nextStep } from '../web/family-steps.mjs';
import { laterLife } from '../web/later-life.mjs';
test('Bốn khoảng tuổi có 48 việc riêng và giữ nguyên lời ngoài khoảng', () => {
  const texts = new Set();
  for (let k=0;k<12;k++) {
    for (const [a,b] of [[9,11],[16,20],[36,40],[78,83]]) {
      assert.equal(nextStep(k,a),nextStep(k,b));
      assert.equal(nextStep(k,a-1,'gốc'),'gốc');
      assert.equal(nextStep(k,b+1,'gốc'),'gốc');
      texts.add(nextStep(k,a));
    }
  }
  assert.equal(texts.size,48);
});
test('Hai người cùng chính tinh cùng đứng tên đoạn hậu vận', () => {
  const text=together([charts[0],charts[0]],['An','Bình'],true,2026).plain.parts[7][2].text;
  const passages=Array.from({length:14},(_,i)=>laterLife(i+1)).filter(s=>text.includes(s));
  assert.equal(passages.length,1);
  assert.equal(text.split(passages[0]).length,2);
  assert.ok(text.includes('An và Bình · '+passages[0]));
});
