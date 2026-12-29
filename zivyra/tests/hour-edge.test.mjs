import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { calendarDay, vietnamTime } from '../src/almanac.mjs';
import { termCheck } from '../src/term-check.mjs';
import { birthPillars } from '../src/four-pillars.mjs';
import { hourBoundary } from '../web/gate-panel.mjs';

const rows = readFileSync(new URL('../evidence/r27/hours.csv', import.meta.url), 'utf8')
  .trim()
  .split('\n')
  .slice(1);
const stamps = (t) => Date.parse(t + '+07:00');
test('79 changes of solar month within five minutes of an odd hour, including the three near 23:00', () => {
  assert.equal(rows.length, 79);
  let zi = 0,
    mismatches = 0;
  for (const row of rows) {
    const [exact, edge, name, delta, app, table, flag] = row.split(',');
    const gate = termCheck(vietnamTime(stamps(exact)));
    const comparison = hourBoundary(gate.times);
    assert.equal(comparison.hour, Number(edge.slice(11, 13)));
    assert.equal('Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ')[comparison.branch], name);
    assert.deepEqual(comparison.offsets, [+app, +table, Math.ceil(+delta) || 0]);
    assert.equal(gate.minuteDiffers, flag === 'true');
    if (gate.minuteDiffers) mismatches++;
    if (name === 'Tý') zi++;
    assert.equal((stamps(exact) - stamps(edge)) / 1000, +delta);
  }
  assert.equal(zi, 3);
  assert.equal(mismatches, 19);
  assert.equal(hourBoundary([4200, 4202, 4198]), null);
});
test('Kinh Trập 2014 · changing Zi day leaves the solar month and time of birth intact', () => {
  const moment = { year: 2014, month: 3, day: 5, hour: 23, minute: 2 };
  const result = calendarDay(moment);
  const gate = termCheck(moment);
  assert.equal(gate.term, 'Kinh Trập');
  assert.deepEqual(hourBoundary(gate.times), { hour: 23, branch: 0, offsets: [117, 136, 136] });
  assert.equal(calendarDay({ ...moment, minute: 1 }).pillars[1].branch, 2);
  assert.equal(result.pillars[1].branch, 3);
  const a = birthPillars(result.pillars, 23, 'zi');
  const b = birthPillars(result.pillars, 23, 'midnight');
  assert.deepEqual(a.slice(0, 2), b.slice(0, 2));
  assert.deepEqual(a[3], b[3]);
  assert.equal(a[3].branch, 0);
  assert.deepEqual(a[2], calendarDay({ ...moment, day: 6, hour: 0 }).pillars[2]);
  assert.deepEqual(b[2], result.pillars[2]);
  assert.notDeepEqual(a[2], b[2]);
});
