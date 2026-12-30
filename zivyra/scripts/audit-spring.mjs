import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {calendarDay,vietnamTime,viewYear} from '../src/almanac.mjs';
import {solarGate} from '../src/solar-gate.mjs';
import {termCheck} from '../src/term-check.mjs';

const stats={years:0,split:0,tetFirst:0,sameDay:0,changedDate:0,held:0};
console.log('year,tetUTC7,secondsSinceFeb1,firstMinute,lunarYear,solarYear');
for(const row of readFileSync('evidence/r31/gates.csv','utf8').trim().split('\n').slice(1)){
  const [y,m,name,...values]=row.split(',');
  if(name!=='Lập Xuân')continue;
  const year=Number(y), start=Date.UTC(year,1,1,-7);
  const times=values.slice(0,3).map(Number);
  const app=times[0],minute=Math.ceil(app/60);
  const gate=termCheck(vietnamTime(start+app*1000));
  assert.deepEqual(gate.times,times);
  stats.years++;
  stats.split+=Number(gate.minuteDiffers);
  let tet=start-15*86400000;
  while(tet<start+28*86400000 && viewYear(tet)!==year)tet+=86400000;
  assert.equal(viewYear(tet-1),year-1);
  assert.equal(viewYear(tet),year);
  const civil=vietnamTime(tet);
  stats.tetFirst+=Number(tet<start+app*1000);
  stats.sameDay+=Number(tet===start+Math.floor(app/86400)*86400000);
  for(const s of new Set([app-1,app,...[-2,-1,0,1,2].map(i=>(minute+i)*60)])){
    const ms=start+s*1000;
    const day=calendarDay({...vietnamTime(ms),second:s%60});
    assert.equal(day.solarYear,s<app?year-1:year);
    assert.equal(day.lunar.year,ms<tet?year-1:year);
    if(s%60)continue;
    for(const r of solarGate(gate,s)){
      if(r.branch===null) stats.held++;
      else if(r.dayOffset)stats.changedDate++;
    }
    console.log([year,civil.day+'/'+civil.month,s,minute,day.lunar.year,day.solarYear].join(','));
  }
}
assert.equal(stats.years,75);
console.error(JSON.stringify(stats));
