import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal, flowStars } from '../src/horoscope-reference.mjs';
import frozen from './fixtures/tai-tho.json' with { type: 'json' };
import prior from './fixtures/phuong.json' with { type: 'json' };
function chart([year, month, day, gender], h, leapPolicy) {
  return generateChart({
    year,
    month,
    day,
    genderForChart: gender === 1 ? 'male' : 'female',
    clockHour: h * 2,
    clockMinute: 0,
    calendar: 'solar',
    profile: 'vn',
    utcOffsetMinutes: 420,
    unknownTime: false,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy,
  });
}
test('Tài and Thọ · identities, no annual classes', () => {
  assert.deepEqual(frozen.ids,[86,87]);
  assert.deepEqual(frozen.labels,['Thiên Tài','Thiên Thọ']);
  assert.deepEqual(frozen.local,['Thiên tài','Thiên thọ']);
  assert.deepEqual(frozen.elements,[['Thổ','Thổ'],['THO','THO']]);
  assert.deepEqual([frozen.annualIds,frozen.annualLabels],[[],[]]);
  assert.equal(frozen.rows.length,426);
  assert.deepEqual(frozen.rows.map(r=>r.input),prior.rows.map(r=>r.input));
});
for (const policy of ['origin-month','prev-month','split','next-month'])
  test('Thiên Tài and Thiên Thọ · '+policy,()=>{
    let shifts=0, disagreements=0;
    for (const r of frozen.rows) for(let h=0;h<12;h++){
      const {taiTho,ref}=compareNatal(chart(r.input,h,policy));
      const shifted=Boolean(r.lunar[3] && (policy==='next-month'||(policy==='split' && r.lunar[2]>=16)));
      for(const [i,s] of taiTho.entries()){
        assert.equal(s.id,frozen.ids[i]);
        for(const [key,series] of [['origin',r.origin],['reference',r.reference],['main',shifted?r.next:r.origin]]){
          assert.match(series[h],/^[0-9AB]{2}--$/);
          assert.deepEqual(s[key],{branch:parseInt(series[h][i],12),grade:null});
        }
        assert.equal(s.monthMoved,shifted);
        assert.equal(s.schoolMoved,i===0 && (r.lunar[0]-4)%6!==0);
        shifts+=Number(s.monthMoved);
        disagreements+=Number(s.schoolMoved);
      }
      assert.ok(flowStars(ref,ref.year).every(s=>!frozen.ids.includes(s.ref)));
    }
    console.log(policy,{shifts,disagreements});
  });
