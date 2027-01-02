import test from 'node:test';
import assert from 'node:assert/strict';
import { closing, careScene, careTask } from '../web/care.mjs';
import { practical } from '../web/period-reading.mjs';

test('Lời kết có 12 ví dụ riêng, không chép lại lời năm', () => {
  assert.equal(new Set(closing).size,12);
  for(const line of closing) for(const pair of Object.values(practical)) assert.ok(!line.includes(pair[1]));
});
test('Hai chặng chăm sóc có 24 cảnh, giữ ví dụ cũ ở tuổi khác', () => {
  const scenes = new Set();
  for(let i=0;i<12;i++){
    for(const age of [3,16,50,56,87]) assert.equal(careScene(i,age),undefined);
    for(const age of [51,88]){
      assert.equal(careScene(i,age),careScene(i,age+4));
      scenes.add(careScene(i,age));
    }
  }
  assert.equal(scenes.size,24);
});
test('Tiền, dìu dắt và tình cảm chuyển sang nhìn lại khi khép chặng', () => {
  for(const i of [8,9,10]){
    assert.notEqual(careTask(i,51,true),careTask(i,51,false));
    assert.equal(careTask(i,56,true,'gốc'),'gốc');
    assert.equal(careTask(i,12,false,'gốc'),'gốc');
  }
});
