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
import { gateStars } from '../web/gate-stars.mjs';
import { names } from '../src/vn-tables.mjs';
import { ids } from '../web/essays.mjs';
import { season } from '../web/casebook.mjs';
test('14 chính tinh và ba trạng thái án ngữ có 42 lời riêng',()=>{
  const lines = new Set();
  for(let ref=1;ref<=14;ref++){
    const p={stars:[{ref,type:'major',brightness:'旺'}]};
    assert.equal(gateStars(p),'');
    for(const flags of [{tuan:true},{triet:true},{tuan:true,triet:true}]){
      const line=gateStars({...p,...flags});
      assert.ok(line.startsWith(names[ref]));
      assert.doesNotMatch(line,/undefined|NaN|\?/);
      lines.add(line.split('. ').slice(1).join(' '));
    }
  }
  assert.equal(lines.size,42);
});
test('Cung vô chính diệu chỉ mượn tên sao chiếu, không gán dấu cho sao đối cung',()=>{
  const op={id:'迁移',stars:[{ref:1,type:'major'},{ref:7,type:'major'}]};
  const line=gateStars({id:'命宫',stars:[],triet:true},op);
  assert.match(line,/Tử Vi và Thiên Phủ chiếu từ Thiên Di/);
  assert.doesNotMatch(line,/gặp Triệt/);
});
test('Gia đình ba thế hệ, kiểm tra tám phần theo cả hai thứ tự',()=>{
  const labels=['Ông','Bà','Bố','Mẹ','Con'];
  for (const order of [[0,1,2,3,4],[4,3,2,1,0]]) {
    const pages=together(order.map(i=>charts[i]),order.map(i=>labels[i]),true,2025);
    assert.equal(pages.length,8);
    for(const [i,[title,rows]] of pages.entries()){
      assert.ok(title && rows.length);
      const text=rows.map(r=>r.text+' '+r.note).join(' ');
      assert.doesNotMatch(text,/undefined|NaN|\[object Object\]/);
      for(const label of labels) assert.ok(text.includes(label),title+' · '+label);
      if(i===2) assert.equal(rows.length,12);
      if(i===6) assert.equal(rows.length,13);
    }
    charts.forEach(c=>c.palaces.forEach(p=>{
      const text=pages[2][1][ids.indexOf(p.id)].text;
      assert.ok(text.includes(season(c,p,2025)));
      if(p.tuan||p.triet) {
        const gate=gateStars(p,c.palaces[p.oppositeBranch]);
        assert.ok(text.includes(gate.split('.')[0]));
      }
    }));
  }
});

test('Một sao gặp cùng dấu ở hai cung được đối chiếu riêng trong mỗi sách',()=>{
  const history=new Map(), p={id:'官禄',triet:true,stars:[{type:'major',ref:4}]};
  const first=gateStars(p,null,history);
  const other=gateStars({...p,id:'财帛'},null,history);
  assert.match(other,/Quan Lộc.*Tài Bạch/);
  assert.ok(!other.includes(first));
  assert.equal(gateStars(p,null,new Map()),first);
});
