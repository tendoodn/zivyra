import test from 'node:test';
import assert from 'node:assert/strict';
import { laterLife, occasion } from '../web/later-life.mjs';

test('Mỗi chính tinh có một góc nhìn hậu vận riêng', () => {
  const readings = Array.from({length:14}, (_, i) => laterLife(i+1));
  assert.equal(new Set(readings).size,14);
  assert.ok(readings.every(s=>s.length>180 && !s.includes('?')));
  assert.equal(laterLife(0),'');
});
test('Tình huống gia đình theo đúng nhóm tuổi và từng lĩnh vực',()=>{
  const all = new Set();
  for(let p=0;p<12;p++){
    for(const [start,end] of [[6,17],[18,30],[31,59],[60,71],[72,95]]){
      const line=occasion(p,start);
      assert.equal(line,occasion(p,end));
      assert.ok(line.length>40&&!line.includes('.'));
      all.add(line);
    }
    assert.doesNotMatch(occasion(p,12),/tiền công|thu nhập|gia đình riêng|đồng nghiệp|vợ chồng/);
  }
  assert.equal(all.size,60);
});

import { generateChart } from '../src/engine.mjs';
import { returnVisit } from '../web/decade-stories.mjs';
test('Mốc 65 tuổi của mẫu Trọn Đời không ghép trùng từ', () => {
  const chart = generateChart({
    profile: 'vn', calendar: 'solar', year: 2007, month: 2, day: 17,
    clockHour: 11, clockMinute: 0, unknownTime: false, genderForChart: 'male',
    utcOffsetMinutes: 420, trueSolar: false, lateZi: 'next-day', leapPolicy: 'split',
  });
  const text = returnVisit(chart, 65);
  assert.match(text, /2059 và 2071/);
  assert.doesNotMatch(text, /để để/);
});
