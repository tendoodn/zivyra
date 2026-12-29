// QA only. An odd hour in UTC+7 is an even UTC hour. Select using ERFA,
// before consulting ZIVYRA. No rounding to a displayed minute for this filter.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import lunar from 'lunar-javascript';
import { vietnamTime, calendarDay } from '../src/almanac.mjs';
import { birthPillars } from '../src/four-pillars.mjs';
import { termCheck } from '../src/term-check.mjs';

const rows = readFileSync(new URL('../evidence/r26/erfa.csv', import.meta.url), 'utf8')
  .trim()
  .split('\n')
  .slice(1);
const refCache = new Map();
function dayRef(ms) {
  const { year, month, day } = vietnamTime(ms);
  const key = [year, month, day].join('-');
  if (!refCache.has(key)) {
    const date = lunar.Solar.fromYmd(year, month, day).getLunar();
    refCache.set(key, { stem: date.getDayGanIndex(), branch: date.getDayZhiIndex() });
  }
  return refCache.get(key);
}
// Five rats rule. Rows by day stem, columns by civil hour 00–23.
const starts = [0, 2, 4, 6, 8, 0, 2, 4, 6, 8];
const branches = [0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 0];
const labels = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ');
const fmt = (ms) => new Date(ms + 25200000).toISOString().slice(0, 23);
let checks = 0,
  zi = 0,
  minute = 0,
  near = 0,
  adjacent = 0;
function verify(ms) {
  const date = {
    ...vietnamTime(ms),
    second: new Date(ms).getUTCSeconds(),
    millisecond: new Date(ms).getUTCMilliseconds(),
  };
  const c = calendarDay(date);
  const civil = dayRef(ms);
  const advanced = dayRef(ms + 3600000);
  const branch = branches[date.hour];
  const hour = { stem: (starts[advanced.stem] + branch) % 10, branch };
  for (const policy of ['zi', 'midnight']) {
    const p = birthPillars(c.pillars, date.hour, policy);
    assert.deepEqual(p[2], policy === 'zi' ? advanced : civil);
    assert.equal(p[3].stem, hour.stem);
    assert.equal(p[3].branch, hour.branch);
    assert.deepEqual(p.slice(0, 2), c.pillars.slice(0, 2));
  }
  assert.deepEqual(c.pillars[2], civil);
  checks++;
  return c;
}
assert.equal(rows.length, 900);
console.log('erfaUTC7,boundaryUTC7,hourStarts,erfaOffsetSec,appOffsetSec,tableOffsetSec,minuteDiffers');
for (const [i, line] of rows.entries()) {
  const [year, month, , stamp] = line.split(',');
  const instant = Date.parse(stamp);
  const edge = Math.round(instant / 7200000) * 7200000;
  const hour = vietnamTime(edge).hour;
  const term = termCheck(vietnamTime(instant));
  const start = Date.UTC(+year, +month - 1, 1, -7);
  const [app, table] = term.times.map((s) => start + s * 1000);
  const points = new Set([
    instant - 1,
    instant,
    instant + 1,
    table - 1,
    table,
    app - 1000,
    app,
    edge - 1,
    edge,
    edge + 1,
  ]);
  const midnight = Date.parse(stamp.slice(0, 10) + 'T00:00:00+07:00') + 86400000;
  for (const t of [midnight - 3600000, midnight, midnight + 3600000]) {
    points.add(t - 1);
    points.add(t);
  }
  for (const t of points) {
    const c = verify(t);
    if (t === app - 1000) assert.equal(c.pillars[1].branch, i % 12);
    if (t === app) assert.equal(c.pillars[1].branch, (i + 1) % 12);
  }
  if (Math.abs(instant - edge) > 300000) continue;
  near++;
  if (hour === 23) zi++;
  if (term.minuteDiffers) minute++;
  if (Math.abs(instant - edge) <= 120000) adjacent++;
  console.log(
    [
      fmt(instant),
      fmt(edge),
      labels[branches[hour]],
      (instant - edge) / 1000,
      (app - edge) / 1000,
      (table - edge) / 1000,
      term.minuteDiffers,
    ].join(','),
  );
}
console.error(JSON.stringify({ seasons: rows.length, checks, policies: 2, near, zi, minute, adjacent }));
