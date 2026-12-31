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
import { sameYear, passage } from '../web/turning-points.mjs';
const rows = charts.map(c=>[...c.palaces].sort((a,b)=>a.decade[0]-b.decade[0]).slice(0,9));
const labels=['A','B','C','D','E'];
test('Each boundary uses actual first year on both paths',()=>{
  charts.forEach((c,j)=>rows[j].slice(1).forEach((p,i)=>{
    const y=c.normalized.effective.year+p.decade[0]-1;
    const text=passage(c,rows[j][i],p,i+1);
    assert.ok(text.includes('Giao vận '+(y-1)+'–'+y));
    assert.doesNotMatch(text,/undefined|NaN|\?/);
  }));
});
test('Every joint row contains only contemporary members within nine periods',()=>{
  const seen=new Set();
  for(let i=0;i<9;i++){
    for(const line of sameYear(charts,labels,rows,i).split('\n').filter(s=>/^\d{4} · /.test(s))){
      const y=Number(line.slice(0,4));
      assert.ok(!seen.has(y));
      seen.add(y);
      charts.forEach((c,j)=>{
        const age=y-c.normalized.effective.year+1;
        const active=rows[j].some(p=>p.decade[0]<=age&&p.decade[1]>=age);
        assert.equal(line.includes(labels[j]+' '+age+' tuổi mụ'),active);
      });
    }
  }
  assert.ok(seen.size>=8);
});
test('Identical births share the timeline once with distinct labels',()=>{
  const b=together([charts[0],charts[0]],['An','An'],false,2026);
  for(const part of b[3][1]){
    assert.equal(part.text.split('Nhìn cùng một năm').length,2);
    assert.match(part.text,/An \(hồ sơ 2\)/);
  }
});
test('Eight bridges per life and no invented earlier period',()=>{
  for(const c of charts){
    const b=life(c,chapters(c),36);
    assert.equal(b[3][1].filter(p=>p.text.includes('Giao vận ')).length,8);
  }
});
