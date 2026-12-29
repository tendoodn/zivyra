// Isolate the clock/date decision from the UTC instant used for seasonal terms.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizeBirth } from '../src/engine.mjs';
import { vietnamTime } from '../src/almanac.mjs';
import { solarToVn } from '../src/calendar-vn.mjs';
import { solarGate } from '../src/solar-gate.mjs';

const totals = { samples: 0, previous: 0, following: 0, lunarMonthChanges: 0, lunarYearChanges: 0, currentDay: 0, nextDay: 0 };
console.log('year,month,term,offsetSeconds,longitude,afterApp,afterLunar,afterErfa,dayOffset,currentDayLunar,nextDayLunar');
const key = ({year,month,day,leapMonth}) => [year,month,day,Number(leapMonth)].join('/');
for (const line of readFileSync('evidence/r31/gates.csv','utf8').trim().split('\n').slice(1)) {
  const [y,m,term,app,lunar,erfa,,,,,count] = line.split(',');
  if (+count===0) continue;
  const year=+y, month=+m;
  const before=totals.samples;
  for (const offset of [-120,-60,0,60,120]) {
    const clock=Math.ceil(app/60)*60+offset;
    const instant=Date.UTC(year,month-1,1,-7)+clock*1000;
    const civil=vietnamTime(instant);
    const after=[app,lunar,erfa].map(t=>Number(clock>=Number(t)));
    for(const row of solarGate({year, month},clock)) {
      if(!row.dayOffset) continue;
      totals.samples++;
      totals[row.dayOffset<0?'previous':'following']++;
      const values=[];
      for(const lateZi of ['current-day','next-day']) {
        const args={...civil, profile:'vn',calendar:'solar',clockHour:civil.hour,clockMinute:civil.minute,
          longitude:row.longitude,utcOffsetMinutes:420,genderForChart:'female',unknownTime:false,lateZi,leapPolicy:'split'};
        const plain=normalizeBirth({...args,trueSolar:false});
        const corrected=normalizeBirth({...args,trueSolar:true});
        const effective=vietnamTime(instant+row.shift*1000+(lateZi==='next-day' && row.hour===23?3600000:0));
        assert.deepEqual(corrected.lunar,solarToVn(effective));
        assert.equal(corrected.branch,0);
        assert.equal(plain.branch,0);
        const changed=key(plain.lunar)!==key(corrected.lunar);
        assert.equal(changed,lateZi==='current-day');
        if (changed) totals[lateZi==='current-day'?'currentDay':'nextDay']++;
        if (plain.lunar.month!==corrected.lunar.month || plain.lunar.leapMonth!==corrected.lunar.leapMonth) totals.lunarMonthChanges++;
        if (plain.lunar.year!==corrected.lunar.year) totals.lunarYearChanges++;
        values.push(key(corrected.lunar));
      }
      console.log([year,month,term,offset,row.longitude,...after,row.dayOffset,...values].join(','));
    }
  }
  assert.equal(totals.samples-before,+count);
}
assert.equal(totals.samples,80);
console.error(JSON.stringify(totals));
