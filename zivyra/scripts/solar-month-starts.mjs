// Two civil instants straddling each Vietnamese new lunar month.
import assert from 'node:assert/strict';
import {solarToVn} from '../src/calendar-vn.mjs';
import {vietnamTime} from '../src/almanac.mjs';
import {normalizeBirth} from '../src/engine.mjs';
let changed=0;
let starts=0,tet=0,leaps=0,held=0,checks=0;
for(let t=Date.UTC(1976,0,2,-7);t<Date.UTC(2051,0,1,-7);t+=86400000){
  const first=solarToVn(vietnamTime(t));
  if(first.day!==1)continue;
  starts++;
  if(first.month===1&&!first.leapMonth)tet++;
  if(first.leapMonth)leaps++;
  for(const [minute,longitude] of [[-1,110],[0,102]]){
    const at=vietnamTime(t+minute*60000);
    for(const lateZi of ['current-day','next-day']){
      const args={...at,profile:'vn',calendar:'solar',clockHour:at.hour,clockMinute:at.minute,genderForChart:'male',utcOffsetMinutes:420,longitude,unknownTime:false,leapPolicy:'split',lateZi};
      const base=normalizeBirth({...args,trueSolar:false});
      try{
        const solar=normalizeBirth({...args,trueSolar:true});
        assert.equal(solar.branch,0);
        if(lateZi==='next-day')assert.deepEqual(solar.lunar,first);
        else assert.deepEqual(solar.lunar,solarToVn(vietnamTime(t+minute*60000+solar.correction.correctionSeconds*1000)));
        assert.equal(solar.lunar.day!==base.lunar.day,lateZi==='current-day' && solar.correction.dayOffset!==0);
        changed+=Number(solar.lunar.day!==base.lunar.day);
        checks++;
      }catch(e){
        if(!e.message.includes('sát ranh'))throw e;
        held++;
      }
    }
  }
}
assert.equal(checks+held,4*starts);
assert.equal(tet,75);
console.log({starts,tet,leaps,checks,held,changed});
