import test from 'node:test';
import assert from 'node:assert/strict';
import {firstChoice,annualChoice} from '../web/first-choices.mjs';

test('Ba giai đoạn có 36 hoạt động, giữ nguyên phạm vi 13–20',()=>{
  const tasks=new Set();
  for(let i=0;i<12;i++){
    for(const age of [12,21]) assert.equal(firstChoice(i,age,3),undefined);
    for(const age of [13,15,18]) tasks.add(firstChoice(i,age,3));
    for(let age=13;age<=20;age++) for(let ref=1;ref<=14;ref++){
      const s=firstChoice(i,age,ref);
      assert.ok(s.length>65);
      assert.doesNotMatch(s,/\?|undefined|trả góp|vợ chồng|tiền lương/);
    }
  }
  assert.equal(tasks.size,36);
});
test('Tuổi 15 phân biệt tò mò và thử nghề, tuổi 19 phân biệt chọn nhóm với thử nhiều hướng',()=>{
  assert.match(firstChoice(4,15,2),/tò mò/);
  assert.match(firstChoice(4,15,13),/bản nháp/);
  assert.notEqual(firstChoice(0,19,1),firstChoice(0,19,9));
});
test('Cùng kết luận đi xa giữ nghĩa qua hai giai đoạn',()=>{
  const s='tính đủ phí tổn đi lại';
  assert.notEqual(annualChoice(6,25,s),annualChoice(6,27,s));
  for(const a of [25,27]) assert.ok(annualChoice(6,a,s).includes(s));
  assert.equal(annualChoice(6,25,'khác'),undefined);
  assert.equal(annualChoice(6,60,s),undefined);
});
test('Cùng chủ đề làm nhóm tuổi 14, giữ khác biệt khi cùng sao tại cung nhưng khác Mệnh',()=>{
  assert.notEqual(firstChoice(5,14,3,9), firstChoice(5,14,3,13));
  assert.notEqual(firstChoice(5,14,3,9), firstChoice(5,14,10,9));
});
