import test from 'node:test';
import assert from 'node:assert/strict';
import { contrasts, schoolStep, orderedExamples } from '../web/household.mjs';
import { sharedChores } from '../web/growing-up.mjs';

test('Mười hai cung có tình huống riêng và hai nhóm tuổi có 24 việc cụ thể', () => {
  assert.equal(new Set(contrasts).size,12);
  const tasks = new Set();
  for(let i=0;i<12;i++) {
    assert.ok(contrasts[i].length > 120);
    for(const age of [5,12]) assert.equal(schoolStep(i,age),undefined);
    for(const age of [6,9]) {
      assert.equal(schoolStep(i,age),schoolStep(i,age+2));
      tasks.add(schoolStep(i,age));
    }
  }
  assert.equal(tasks.size,24);
  for(const task of tasks) assert.doesNotMatch(task,/thu nhập|trả góp|lương|vợ chồng|\?/);
});
test('Đảo năm hồ sơ giữ lời nhìn lại từng tên, không đổi thứ tự hiển thị', () => {
  function read(names) {
    const seen = new Set();
    const result = orderedExamples(names,i=>sharedChores(names[i]==='Chi'?16:20,s=>seen.has(s)?'':(seen.add(s),s)));
    return Object.fromEntries(names.map((name,i)=>[name,result[i]]));
  }
  const names=['An 1','Bình','Chi','An 2','Đào'];
  assert.deepEqual(read(names),read([...names].reverse()));
  assert.deepEqual(Object.keys(read(names)),names);
});
