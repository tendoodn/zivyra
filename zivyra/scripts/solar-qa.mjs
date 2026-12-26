import {HourAngle,Observer,Body} from 'astronomy-engine';
import assert from 'node:assert/strict';
import {solarClock} from '../src/solar-clock.mjs';
// Compare NOAA fractional-year estimates against topocentric solar hour angle.
// Fixed UTC+07, observer 16°N 105°E, altitude 0, synthetic local noon.
const observer=new Observer(16,105,0);
let count=0,maxSeconds=0;
for(let t=Date.UTC(1976,0,1,5);t<Date.UTC(2051,0,1);t+=86400000){
 const date=new Date(t);
 const s={year:date.getUTCFullYear(),month:date.getUTCMonth()+1,day:date.getUTCDate()};
 const {correctionSeconds}=solarClock(s,{clockHour:12,clockMinute:0,longitude:105,utcOffsetMinutes:420});
 const angle=HourAngle(Body.Sun,date,observer);
 const error=Math.abs(correctionSeconds-(angle>12?angle-24:angle)*3600);
 maxSeconds=Math.max(maxSeconds,error);
 count++;
}
console.log('NOAA vs Astronomy Engine solar angle, one local noon per civil day',{count,maxSeconds});
assert.equal(count,27394);assert.ok(maxSeconds<120);
