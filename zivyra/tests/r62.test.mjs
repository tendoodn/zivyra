import test from 'node:test';
import assert from 'node:assert/strict';
import {adultStep, handover, retirementScene} from '../web/adult-steps.mjs';

test('Trao việc ở ba chặng có đích và bước thực hành khác nhau',()=>{
  const ages=[42,70,77];
  for(const key of [0,1]) assert.equal(new Set(ages.map(a=>handover(a)[key])).size,3);
  for(const a of ages) assert.equal(handover(a)[1],adultStep(9,a));
  assert.match(adultStep(9,42),/ít hấp dẫn/);
  assert.match(adultStep(9,70),/thử lại/);
  assert.match(adultStep(9,77),/hoàn cảnh/);
});
test('Giữ mốc cũ cho trẻ, giai đoạn 51–55 và tuổi 78–83 khi dìu dắt',()=>{
  for(let i=0;i<12;i++) for(let age=1;age<=20;age++) assert.equal(adultStep(i,age),undefined);
  for(const a of [51,55,78,83]) assert.equal(adultStep(9,a),undefined);
});
test('Giảm việc và thay đổi thu nhập chỉ là tình huống có điều kiện',()=>{
  for(const i of [0,2,4,8]){
    for(const a of [59,72]) assert.equal(retirementScene(i,a),undefined);
    for(const a of [60,71]) assert.match(retirementScene(i,a),/^(Nếu|Khi) /);
  }
  for(const i of [4,8]) assert.notEqual(adultStep(i,65),adultStep(i,66));
});
test('Tuổi 70 phân biệt người hay gánh thay với người muốn thử cách khác',()=>{
  for (const ref of [5,6]) assert.equal(adultStep(9,70,ref),handover(70,ref)[1]);
  assert.notEqual(adultStep(9,70,5),adultStep(9,70,6));
  assert.equal(adultStep(9,77,5),adultStep(9,77,6));
});
