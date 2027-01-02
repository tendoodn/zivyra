import test from 'node:test';
import assert from 'node:assert/strict';
import {sharedChores, preschoolScene, guidedStep, firstStep} from '../web/growing-up.mjs';

test('Việc nhà nhìn lại theo tuổi và phạm vi từng cuốn', () => {
  const seen = new Set();
  const show = s => seen.has(s) ? '' : (seen.add(s),s);
  const texts = [20,20,16,19,18].map(age=>sharedChores(age,show));
  assert.equal(new Set(texts).size,5);
  assert.ok(texts.every(t=>t.length>90 && !t.includes('?')));
  assert.equal(texts[0],sharedChores(20,s=>s));
  assert.match(texts[2],/về muộn/);
});
test('Mười hai cảnh tuổi 4–5 đi với hành động riêng của người chăm sóc', () => {
  const lines = new Set();
  for(let i=0;i<12;i++){
    for(const age of [3,6]){
      assert.equal(preschoolScene(i,age),undefined);
      assert.equal(guidedStep(i,age),firstStep(i));
    }
    assert.equal(preschoolScene(i,4),preschoolScene(i,5));
    assert.notEqual(guidedStep(i,5),firstStep(i));
    lines.add(preschoolScene(i,4));lines.add(guidedStep(i,5));
  }
  assert.equal(lines.size,24);
});
