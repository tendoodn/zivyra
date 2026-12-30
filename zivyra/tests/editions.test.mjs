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
for (const n of [2, 3, 5])
  test('Shared reading includes every pair and a bounded yearly walk · ' + n, () => {
    const inputs = charts.slice(0, n),
      labels = inputs.map((_, i) => 'Bạn ' + i);
    const before = structuredClone(inputs);
    const pages = together(inputs, labels, n > 2, 2026);
    assert.equal(pages[0][1].length, (n * (n - 1)) / 2);
    assert.equal(pages.at(-2)[1].length, n > 2 ? 12 : 10);
    for (const row of pages.at(-2)[1]) for (const name of labels) assert.ok(row.note.includes(name));
    assert.doesNotMatch(JSON.stringify(pages), /undefined|NaN|\[object Object\]/);
    assert.deepEqual(inputs, before);
    assert.ok(!JSON.stringify(together(inputs, labels, n > 2, null)).includes('2026 · Bính Ngọ'));
  });
test('A continuous life essay and twelve house stories are specific to the board', () => {
  const books = charts.map((c) => life(c, chapters(c), 36));
  assert.ok(
    books.every((b) => b[0][2].includes('nhận lời') && b[2][1].every((p) => p.note && p.text.length > 500)),
  );
  assert.ok(new Set(books.map((b) => b[0][2])).size > 1);
});
test('Chapter callbacks, named portraits and distinct scenes across synthetic households',()=>{
  for(const n of [2,3,4,5]){
    const group=charts.slice(0,n);
    const labels=group.map((_,i)=>'Bạn '+i);
    const read=inputs=>together(inputs,labels,n>2,2026).slice(2,8);
    const pages=read(group);
    assert.equal(new Set(pages.map(page=>page[1].at(-1).text)).size,6);
    assert.doesNotMatch(JSON.stringify(pages),/Nếu cần một câu để bắt đầu/);
    for(const [i,page] of pages.entries()){
      assert.equal(page[1].length,n+2);
      for(const row of page[1].slice(1,-1)) assert.ok(row.note && row.text.length>100);
      assert.notEqual(page[1][1].text,read(group.slice().reverse())[i][1][1].text);
    }
  }
  for(const c of charts){
    const book=life(c,chapters(c),36);
    assert.ok(book[3][2].includes('người học việc') && book[5][2].includes('người học việc'));
  }
});
test('Five members have ten distinct situations, with the same pair kept on adding a sibling',()=>{
  const read=n=>together(charts.slice(0,n),charts.slice(0,n).map((_,i)=>'Bạn '+i),true,2026)[0][1];
  const five=read(5);
  assert.equal(new Set(five.map(row=>row.text.split('\n\n')[1])).size,10);
  for(const row of read(4))assert.deepEqual(five.find(x=>x.title===row.title),row);
});
test('Illustrative topics follow named pairs across all permutations',()=>{
  const read=order=>together(order.map(i=>charts[i]),order.map(i=>'Bạn '+i),true,null)[0][1]
    .map(r=>r.title.split(' và ').sort().join('/')+r.text.split('\n\n')[1]).sort();
  const expected=read([0,1,2,3,4]);
  function visit(prefix,rest){
    if(!rest.length)assert.deepEqual(read(prefix),expected);
    for(const i of rest)visit([...prefix,i],rest.filter(j=>j!==i));
  }
  visit([], [0,1,2,3,4]);
});
test('Three generations with canonically identical names remain distinguishable',()=>{
  const group=[1976,1998,2020].map(year=>generateChart({...charts[0].normalized.solar,
    year,month:2,day:17,profile:'vn',calendar:'solar',clockHour:12,clockMinute:0,unknownTime:false,
    genderForChart:'female',utcOffsetMinutes:420,trueSolar:false,lateZi:'next-day',leapPolicy:'split'}));
  const names=['Hà','Mai','Hà'.normalize('NFD')];
  const book=together(group,names,true,2026);
  assert.equal(new Set(book[0][1].map(x=>x.title)).size,3);
  for(const i of [1,3])assert.ok(JSON.stringify(book).includes('Hà (hồ sơ '+i+')'));
  assert.equal(names[0],'Hà');
});
test('Life follows the childhood scene to its conclusion and keeps annual evidence separate',()=>{
  const openings=new Set();
  for(const c of charts){
    const b=life(c,chapters(c),36);
    openings.add(b[0][2]);
    assert.match(b[1][1][0].text,/làm mất tiền/);
    assert.match(b[7][1].at(-1).text,/tìm lại một lượt/);
    const years=[...b[4][1],...b[5][1]];
    assert.equal(new Set(years.map(x=>x.text)).size,14);
    for(const row of years){
      assert.ok(row.note.includes('Tứ Hóa năm '+row.title.slice(0,4)));
      assert.doesNotMatch(row.text,/LN.Mệnh|Tứ Hóa năm|undefined/);
    }
  }
  assert.ok(openings.size>1);
});
test('Only actual natal placements trigger the career vignette and empty decade seats cite their opposite',()=>{
  for(const c of charts){
    const book=life(c,chapters(c),36);
    const present=[['命宫',14],['官禄',9],['财帛',13]].every(([id,ref])=>
      c.palaces.find(p=>p.id===id).stars.some(s=>s.ref===ref));
    assert.equal(book[0][2].includes('trước ngày thôi việc'),present);
    for(const row of book[3][1]) if(row.note.includes('vô chính diệu')) assert.match(row.note,/Đối cung/);
  }
});
test('Work, money and partnership follow one decision with separate evidence',()=>{
  const books=charts.map(c=>life(c,chapters(c),36)[2][1]);
  for(const pages of books){
    for(const i of [4,8,10]){
      assert.ok(pages[i].text.includes('hàng'));
      assert.match(pages[i].note,/Đối cung.*Tam hợp/);
      assert.doesNotMatch(pages[i].text,/Tam hợp|vô chính diệu/);
    }
    assert.match(pages[10].text,/lớp học/);
  }
  for(const i of [0,4,8,10]) assert.ok(new Set(books.map(b=>b[i].text)).size>1);
});
test('Five identical charts keep ten distinct pairs despite reserved labels',()=>{
  const names=['An','An','An (hồ sơ 1)','An','An'];
  const pairs=together(Array(5).fill(charts[0]),names,true,2026)[0][1];
  assert.equal(new Set(pairs.map(p=>p.title)).size,10);
});
