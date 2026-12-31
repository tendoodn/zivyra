import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
const rows = readFileSync(process.argv[2], 'utf8').trim().split('\n').map(s => JSON.parse(s));
assert.equal(rows.length, 336);
for (const leapPolicy of ['origin-month', 'split', 'next-month']) {
  const matches = {15:0,16:0};
  let minors = 0;
  for (const [iso, ld, lm, ly, h, g, menh, minor] of rows) {
    const [year, month, day] = iso.split('-').map(Number);
    const c = generateChart({
      year, month, day, calendar:'solar', profile:'vn', clockHour:h*2, clockMinute:0,
      genderForChart:g===1?'male':'female', unknownTime:false, trueSolar:false,
      utcOffsetMinutes:420, lateZi:'next-day', leapPolicy,
    });
    assert.deepEqual(c.normalized.lunar, {year:ly,month:lm,day:ld,leapMonth:true});
    assert.deepEqual(c.palaces.map(p=>p.minorYearBranch),minor);
    minors += minor.length;
    if (c.palaces[menh].id === '命宫') matches[ld]++;
  }
  console.log(leapPolicy, 'minor positions matched', minors, 'natal palace matches out of 168 per day', matches);
}
console.log('PASS');
