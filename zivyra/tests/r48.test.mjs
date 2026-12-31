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
import { gateReading } from '../web/gates.mjs';
import { relation } from '../web/month-relations.mjs';
import { ids } from '../web/essays.mjs';
test('12 cung, bốn trạng thái Tuần và Triệt', () => {
  const readings = new Set();
  for (const id of ids) {
    assert.equal(gateReading({ id }), '');
    for (const [tuan,triet] of [[true,false],[false,true],[true,true]]) {
      const line = gateReading({id,tuan,triet});
      assert.equal(line.includes('Tuần'),tuan);
      assert.equal(line.includes('Triệt'),triet);
      assert.doesNotMatch(line,/undefined|\?/);
      readings.add(line);
    }
  }
  assert.equal(readings.size,36);
});
test('Đổi vai tháng và năm đổi lời luận trên cả 36 hướng',()=>{
  for(const c of charts){
    const lines = new Set();
    for(const p of c.palaces) for(const a of c.palaces){
      const line = relation(p,a,35,2027);
      if(!line) continue;
      assert.doesNotMatch(line,/undefined/);
      lines.add(line.split('. ')[1]);
    }
    assert.equal(lines.size,36);
  }
});
test('Ghi đúng người và chỉ giải thích một lần khi cùng gặp Tuần Triệt',()=>{
  const c=charts[0],book=together([c,c],['An','Bình'],true,2027);
  for(const p of c.palaces.filter(p=>p.tuan||p.triet)){
    const line=gateReading(p),text=book[2][1][ids.indexOf(p.id)].text;
    assert.equal(text.split(line).length,2);
    assert.ok(text.includes('An và Bình · '+line));
  }
});
