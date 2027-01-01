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
import { monthsAt, monthlyPosition } from '../web/period-reading.mjs';
import { monthCase } from '../web/life-crossings.mjs';
import { together } from '../web/books.mjs';
test('Ba chủ đề tháng theo đủ mười hai cung năm và hai nhóm hậu vận',()=>{
 const seen=new Set();
 for(const k of [4,8,10]){
   for(let y=0;y<12;y++){
     const t=monthCase(k,y,32);
     assert.ok(t.length>80);
     seen.add(t);
     assert.equal(monthCase(k,y,9),'');
   }
   for(const age of [60,80]) seen.add(monthCase(k,0,age));
 }
 assert.equal(seen.size,42);
});
test('Liên kết tháng nhuận và qua Tết về đúng năm kể cả khi trùng tên',()=>{
 const dates=monthsAt(2025);
 assert.equal(dates.length,13);
 for(const range of [undefined,[...dates.slice(-4),...monthsAt(2026).slice(0,8)]]){
   const {parts}=together([charts[0],charts[0]],['An','An'],false,2025,range).plain;
   assert.equal(parts[6].length,(range||dates).length);
   for(const [n,row] of parts[6].entries()){
     const [ref]=row.paths;
     assert.equal(parts[ref.ch][ref.n].title,String((range||dates)[n].year));
   }
   assert.ok(parts[5].every(r=>!r.text.includes('Trong năm này, trong')));
 }
});
