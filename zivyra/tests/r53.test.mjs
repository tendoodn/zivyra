import test from 'node:test';
import assert from 'node:assert/strict';
import { crossing } from '../web/life-crossings.mjs';
import { ids } from '../web/essays.mjs';
test('Ba chủ đề qua mười hai chặng và hai nhóm hậu vận', () => {
  const seen = new Set();
  for (const k of [4,8,10]) {
    for (const id of ids) {
      const text = crossing(k,{id},35);
      assert.ok(text.length>90 && !text.includes('?'));
      seen.add(text);
      assert.equal(crossing(k,{id},18),'');
    }
    for(const age of [60,80]) seen.add(crossing(k,{id:ids[0]},age));
    assert.equal(crossing(k,null,35),'');
  }
  assert.equal(seen.size,42);
});
