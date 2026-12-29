import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import lunar from 'lunar-javascript';
import { termCheck } from '../src/term-check.mjs';
import { calendarDay, vietnamTime } from '../src/almanac.mjs';
const rows = readFileSync(new URL('../evidence/r26/erfa.csv', import.meta.url), 'utf8')
  .trim()
  .split('\n')
  .slice(1);
const names = '小寒 立春 惊蛰 清明 立夏 芒种 小暑 立秋 白露 寒露 立冬 大雪'.split(' ');
test('900 solar gates · compare first UTC+7 second and minute with both independent tables', () => {
  assert.equal(rows.length, 900);
  const matches = [0, 0, 0, 0];
  let table;
  for (const [i, row] of rows.entries()) {
    const [y, m, , instant] = row.split(',');
    if (m === '1') table = lunar.Solar.fromYmd(+y, 6, 1).getLunar().getJieQiTable();
    const ref = Date.parse(table[names[m - 1]].toYmdHms().replace(' ', 'T') + '+08:00');
    const target = Date.parse(instant);
    const start = Date.UTC(+y, m - 1, 1, -7);
    const check = termCheck(vietnamTime(target));
    assert.equal(check.year, +y);
    assert.equal(check.month, +m);
    const [app, t, e] = check.times;
    assert.equal(t, (ref - start) / 1000);
    assert.equal(e, Math.ceil((target - start) / 1000));
    const cal = (s) => calendarDay({ ...vietnamTime(start + s * 1000), second: s % 60 });
    const before = cal(app - 1),
      after = cal(app);
    assert.equal(before.pillars[1].branch, i % 12);
    assert.equal(after.pillars[1].branch, (i + 1) % 12);
    assert.equal(after.pillars[0].branch !== before.pillars[0].branch, m === '2');
    const [aMin, tMin, eMin] = check.times.map((v) => Math.ceil(v / 60));
    assert.equal(check.minuteDiffers, aMin !== tMin || aMin !== eMin);
    assert.equal(cal(aMin * 60).pillars[1].branch, (i + 1) % 12);
    assert.equal(cal(aMin * 60 - 60).pillars[1].branch, i % 12);
    assert.equal(check.spread, Math.max(...check.times) - Math.min(...check.times));
    matches[Number(aMin !== eMin) * 2 + Number(tMin !== eMin)]++;
    if (check.minuteDiffers) {
      for (const min of new Set([aMin, tMin, eMin])) {
        assert.ok(cal(min * 60).nearTerm);
        assert.deepEqual(termCheck(vietnamTime(start + min * 60000)), check);
      }
    }
    assert.equal(termCheck(vietnamTime(target + 300000)), null);
  }
  assert.deepEqual(matches, [712, 7, 173, 8]);
});
test('Lập Xuân 2026 · difference visible to the minute, no change to the primary calculation', () => {
  const d = { year: 2026, month: 2, day: 4, hour: 3, minute: 2 };
  const snapshot = calendarDay(d);
  const result = termCheck(d);
  assert.equal(result.term, 'Lập Xuân');
  assert.equal(result.spread, 13);
  assert.deepEqual(
    result.times.map((s) => Math.ceil(s / 60) % 1440),
    [182, 183, 183],
  );
  assert.deepEqual(calendarDay(d), snapshot);
  assert.equal(termCheck({ ...d, year: 2051 }), null);
});
