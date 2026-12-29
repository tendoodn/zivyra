// Compare clock readings at a fixed UTC instant. No chart data needed.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HourAngle, Observer, Body } from 'astronomy-engine';
import { solarGate } from '../src/solar-gate.mjs';
import { termCheck } from '../src/term-check.mjs';
import { calendarDay, vietnamTime } from '../src/almanac.mjs';
import { hourBoundary, gateStatus } from '../web/gate-panel.mjs';
const records = readFileSync('evidence/r26/erfa.csv', 'utf8').trim().split('\n').slice(1);
assert.equal(records.length, 900);
const stats = {
  terms: 0,
  nearHour: 0,
  splitMinute: 0,
  clocks: 0,
  held: 0,
  checked: 0,
  changedBranch: 0,
  changedDay: 0,
  maxErrorSeconds: 0,
};
console.log('year,month,term,app,lunar,erfa,nearHour,minuteDiffers,held,changedBranch,changedDay');
for (const record of records) {
  const [y, m, , stamp] = record.split(',');
  const start = Date.UTC(+y, +m - 1, 1, -7);
  const gate = termCheck(vietnamTime(Date.parse(stamp)));
  const near = Boolean(hourBoundary(gate.times));
  stats.terms++;
  stats.nearHour += Number(near);
  stats.splitMinute += Number(gate.minuteDiffers);
  const first = Math.ceil(gate.times[0] / 60) * 60;
  let held = 0,
    changed = 0,
    shifted = 0;
  for (const offset of [-120, -60, 0, 60, 120]) {
    const clock = first + offset;
    const instant = new Date(start + clock * 1000);
    const civil = vietnamTime(+instant);
    const pillars = calendarDay(civil).pillars;
    const status = gateStatus(gate, clock);
    assert.equal(status.after[0], offset >= 0);
    const rows = solarGate(gate, clock);
    assert.equal(rows.length, 3);
    for (const r of rows) {
      stats.clocks++;
      const apparent = (HourAngle(Body.Sun, instant, new Observer(16, r.longitude, 0)) + 12) * 3600;
      const sun = apparent + Math.round(((clock % 86400) - apparent) / 86400) * 86400;
      if (r.branch === null) {
        assert.ok(
          Math.min(
            ...Array.from({ length: 12 }, (_, i) => Math.abs(sun - (2 * i + 1) * 3600)),
            Math.abs(sun),
            Math.abs(sun - 86400),
          ) < 240,
        );
        held++;
        continue;
      }
      const error = Math.abs(sun - ((clock % 86400) + r.shift));
      assert.ok(error < 120);
      stats.maxErrorSeconds = Math.max(stats.maxErrorSeconds, Math.ceil(error));
      assert.equal(r.dayOffset, Math.floor(sun / 86400));
      assert.equal(r.branch, Math.floor((sun + 3600) / 7200) % 12);
      changed += Number(pillars[3].branch !== r.branch);
      shifted += Number(r.dayOffset !== 0);
      stats.checked++;
    }
    assert.deepEqual(status, gateStatus(gate, clock));
  }
  stats.held += held;
  stats.changedBranch += changed;
  stats.changedDay += shifted;
  console.log([y, m, gate.term, ...gate.times, +near, +gate.minuteDiffers, held, changed, shifted].join(','));
}
assert.equal(stats.checked + stats.held, 13500);
assert.equal(stats.splitMinute, 188);
console.error(JSON.stringify(stats, null, 2));
