import test from 'node:test';
import assert from 'node:assert/strict';
import {lifeDecision} from '../web/life-decisions.mjs';
test('Ba mặt đời qua năm chặng có ví dụ, hành động và hệ quả riêng',()=>{
  const texts=new Set();
  for(const i of [4,8,10]) for(const a of [21,31,41,50,60]){
    const row=lifeDecision(i,a);
    assert.equal(row.length,3);
    for(const text of row) {
      assert.ok(text.length>40);
      assert.doesNotMatch(text,/\?|undefined|chắc chắn/);
      texts.add(text);
    }
  }
  assert.equal(texts.size,45);
});
test('Giữ giới hạn tuổi và chủ đề của lời nối chương',()=>{
  for(let i=0;i<12;i++){
    for(const a of [13,20,72,90]) assert.equal(lifeDecision(i,a),undefined);
    if(![4,8,10].includes(i)) assert.equal(lifeDecision(i,30),undefined);
  }
  assert.match(lifeDecision(8,50)[2],/đóng hộ/);
  assert.match(lifeDecision(10,52)[2],/ở cùng/);
  assert.match(lifeDecision(4,62)[2],/truyền nghề/);
});
import {practicalStep} from '../web/life-decisions.mjs';
test('Chuyển nơi ở cân nhắc cả thỏa thuận, thời gian, chi phí và phương án dự phòng',()=>{
  const options=[[23,6],[25,11],[25,4],[26,4],[27,4]].map(([a,r])=>practicalStep(6,a,r));
  assert.equal(new Set(options).size,5);
  assert.match(options[1],/ở cùng/);
  assert.match(options[4],/tiền thuê/);
  for(const a of [20,31]) assert.equal(practicalStep(6,a,4),undefined);
});
