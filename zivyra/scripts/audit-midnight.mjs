// Intersect only the UTC+7 civil-day and solar-term boundaries. Use a
// separate sexagenary day reference, not the application's day calculation.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import lunar from 'lunar-javascript';
import { calendarDay, vietnamTime } from '../src/almanac.mjs';
import { birthPillars } from '../src/four-pillars.mjs';
import { termCheck } from '../src/term-check.mjs';

const rows = readFileSync(new URL('../evidence/r26/erfa.csv', import.meta.url), 'utf8')
  .trim()
  .split('\n')
  .slice(1);
assert.equal(rows.length, 900);
function referenceDay(t) {
  const { year, month, day } = vietnamTime(t);
  const date = lunar.Solar.fromYmd(year, month, day).getLunar();
  return { stem: date.getDayGanIndex(), branch: date.getDayZhiIndex() };
}
const midnight = (ms) => Math.round((ms + 25200000) / 86400000) * 86400000 - 25200000;
const fmt = (ms) => new Date(ms + 25200000).toISOString().slice(0, 23);
let checks = 0,
  near = 0,
  both = 0;
console.log('gateUTC7,midnightUTC7,offsetSeconds,nearMinutes,warningBothDates');
for (const row of rows) {
  const erfa = Date.parse(row.split(',')[3]);
  const zero = midnight(erfa);
  if (Math.abs(erfa - zero) > 300000) continue;
  const oldDay = referenceDay(zero - 60000),
    newDay = referenceDay(zero);
  assert.notDeepEqual(oldDay, newDay);
  const check = termCheck(vietnamTime(erfa));
  const dates = new Set();
  let warnings = 0;
  for (let i = -6; i <= 6; i++) {
    const moment = vietnamTime(zero + i * 60000);
    const civil = calendarDay(moment);
    const expected = i < 0 ? oldDay : newDay;
    const late = birthPillars(civil.pillars, moment.hour, 'midnight');
    const early = birthPillars(civil.pillars, moment.hour, 'zi');
    assert.deepEqual(late[2], expected);
    assert.deepEqual(early[2], newDay);
    assert.deepEqual(early[3], late[3]);
    assert.deepEqual(early.slice(0, 2), civil.pillars.slice(0, 2));
    assert.deepEqual(late.slice(0, 2), civil.pillars.slice(0, 2));
    assert.deepEqual(civil.pillars[2], expected);
    if (civil.nearTerm) {
      assert.deepEqual(termCheck(moment), check);
      warnings++;
      dates.add(moment.day);
    }
    checks++;
  }
  assert.equal(warnings, 4);
  if (dates.size === 2) both++;
  near++;
  console.log([fmt(erfa), fmt(zero), (erfa - zero) / 1000, warnings, dates.size === 2].join(','));
}
assert.deepEqual({ near, checks, both }, { near: 4, checks: 52, both: 2 });
