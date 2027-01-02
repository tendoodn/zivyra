import test from 'node:test';
import assert from 'node:assert/strict';
import {childPractice, familyMemory} from '../web/family-practice.mjs';

test('Cùng tuổi 11 có bài tập dành dụm và đổi món, không lặp phép trừ',()=>{
  const a=childPractice(8,11,4).step,b=childPractice(8,11,14).step;
  assert.match(a,/dành dụm/);
  assert.match(b,/đổi một món/);
  assert.doesNotMatch(a+b,/tính.*còn lại/);
});
test('Đổi cách minh họa trong đúng ba khoảng tuổi',()=>{
  const steps=new Set();
  for(let place=0;place<12;place++){
    for(const age of [3,12]) assert.equal(childPractice(place,age,4),undefined);
    for(const [lo,hi] of [[4,5],[6,8],[9,11]]){
      const c=childPractice(place,lo,4);
      assert.deepEqual(c,childPractice(place,hi,4));
      assert.equal(Boolean(c.scene),lo===4);
      steps.add(c.step);
    }
  }
  assert.equal(steps.size,36);
});
test('Nhìn lại ở ba tuổi giữ chủ đề gốc, không hỏi hay thúc giục',()=>{
  const lines=[22,45,81].map(age=>familyMemory(age,'nói rõ điều mong mỏi của hai bên'));
  assert.equal(new Set(lines).size,3);
  for(const s of lines){
    assert.match(s,/^Nhìn lại.*nói rõ điều mong mỏi/);
    assert.doesNotMatch(s,/hãy |\?|bạn nên /i);
  }
});
test('Cùng tuổi và chủ đề vẫn phân biệt nếp quen, lựa chọn và thử điều mới',()=>{
  assert.match(childPractice(2,5,7).scene,/việc quen/);
  assert.notEqual(childPractice(2,5,7).step,childPractice(2,5,2).step);
  assert.match(childPractice(8,5,9).step,/đổi ý/);
  assert.match(childPractice(0,7,9).step,/trò mới/);
  assert.equal(childPractice(0,7,1),undefined);
});
