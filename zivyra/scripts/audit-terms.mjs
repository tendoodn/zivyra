// QA only. Read independent ERFA instants; never rebase the app clock on a table.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import lunar from 'lunar-javascript';
import { calendarDay, vietnamTime } from '../src/almanac.mjs';

const read = (path) =>
  readFileSync(new URL(path, import.meta.url), 'utf8')
    .trim()
    .split('\n');
const erfa = read('../evidence/r26/erfa.csv').slice(1);
const prior = read('../evidence/r25/terms.log').slice(8);
const terms = '小寒 立春 惊蛰 清明 立夏 芒种 小暑 立秋 白露 寒露 立冬 大雪'.split(' ');
const utc7 = (ms) => new Date(ms + 25200000).toISOString().slice(0, 19);
const minute = (ms) => Math.ceil(ms / 60000);
const cal = (ms) => calendarDay({ ...vietnamTime(ms), second: new Date(ms).getUTCSeconds() });
const samples = [],
  errors = [],
  aDiff = [],
  lDiff = [];
const summary = { both: 0, engineOnly: 0, tableOnly: 0, neither: 0 };
const rows = [
  'year,term,engineUTC7,tableUTC7,erfaUTC7,engineMinusErfaSec,tableMinusErfaSec,engineInput,tableInput,erfaInput,erfaMinuteMatches',
];
assert.equal(erfa.length, 900);
let table;
for (const [i, line] of erfa.entries()) {
  const [year, month, angle, instant] = line.split(',');
  const index = i % 12,
    name = terms[index];
  assert.equal(+year, 1976 + Math.floor(i / 12));
  assert.equal(+month, index + 1);
  assert.equal(+angle, (285 + 30 * index) % 360);
  if (!index) table = lunar.Solar.fromYmd(+year, 6, 1).getLunar().getJieQiTable();
  const target = Date.parse(instant);
  const ref = Date.parse(table[name].toYmdHms().replace(' ', 'T') + '+08:00');
  const before = (ms) => cal(ms).pillars[1].branch === index;
  let lo = ref - 180000,
    hi = ref + 180000;
  assert.ok(before(lo));
  assert.equal(cal(hi).pillars[1].branch, (index + 1) % 12);
  while (hi - lo > 1000) {
    const mid = lo + 1000 * Math.floor((hi - lo) / 2000);
    if (before(mid)) lo = mid;
    else hi = mid;
  }
  // Public instants only. Store whole seconds from the start of the local month.
  // No output of the engine being tested enters the reference array.
  const start = Date.UTC(+year, index, 1, -7);
  samples.push([ref, target].map((value) => Math.ceil((value - start) / 1000)));
  const a = minute(hi),
    l = minute(ref),
    e = minute(target);
  const key = a === e ? (l === e ? 'both' : 'engineOnly') : l === e ? 'tableOnly' : 'neither';
  summary[key]++;
  const dx = (hi - target) / 1000,
    dy = (ref - target) / 1000;
  aDiff.push(Math.abs(dx));
  lDiff.push(Math.abs(dy));
  if (a !== l) {
    errors.push([year, name, utc7(ref), (hi - ref) / 1000, a - l].join(','));
  }
  if (key !== 'both') {
    for (const m of new Set([a, l, e])) {
      assert.ok(cal(m * 60000).nearTerm);
    }
    rows.push(
      [
        year,
        name,
        utc7(hi),
        utc7(ref),
        instant.slice(0, -6),
        dx,
        dy,
        ...[a, l, e].map((m) => utc7(m * 60000).slice(0, 16)),
        key,
      ].join(','),
    );
  }
}
assert.deepEqual(errors, prior);
assert.equal(errors.length, 180);
const stats = (v) => ({
  meanAbsoluteSeconds: +(v.reduce((a, b) => a + b) / v.length).toFixed(3),
  maxAbsoluteSeconds: Math.max(...v),
});
console.error(
  JSON.stringify(
    {
      n: erfa.length,
      engine: stats(aDiff),
      table: stats(lDiff),
      minuteMatches: summary,
      priorMinuteDifferences: errors.length,
    },
    null,
    2,
  ),
);
if (process.argv.includes('--data')) {
  console.log(
    '[\n' +
      Array.from({ length: 75 }, (_, i) => '  ' + JSON.stringify(samples.slice(i * 12, i * 12 + 12))).join(
        ',\n',
      ) +
      '\n]',
  );
} else console.log(rows.join('\n'));
