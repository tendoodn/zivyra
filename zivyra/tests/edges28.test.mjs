import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { termCheck } from '../src/term-check.mjs';
import { calendarDay, vietnamTime } from '../src/almanac.mjs';
import { gateStatus } from '../web/gate-panel.mjs';
import { compareLine } from '../web/zhou.mjs';
const csv = (file) =>
  readFileSync(new URL('../evidence/' + file, import.meta.url), 'utf8')
    .trim()
    .split('\n')
    .slice(1)
    .map((s) => s.split(','));
test('188 disputed minutes · boundaries before, inside, after, including 18 spring gates', () => {
  let spring = 0,
    odd = 0,
    n = 0;
  for (const row of csv('r26/edges.csv')) {
    const ms = row.slice(7, 10).map((t) => Date.parse(t + ':00+07:00'));
    const low = Math.min(...ms),
      high = Math.max(...ms);
    assert.equal(high - low, 60000);
    if (row[1] === '立春') spring++;
    if ([low, high].some((t) => vietnamTime(t).hour % 2 && vietnamTime(t).minute === 0)) odd++;
    const gate = termCheck(vietnamTime(low));
    for (const instant of [low - 60000, low, high]) {
      const v = vietnamTime(instant);
      const status = gateStatus(gate, (v.day - 1) * 86400 + v.hour * 3600 + v.minute * 60);
      assert.deepEqual(
        status.after,
        ms.map((t) => instant >= t),
      );
      assert.equal(status.split, instant === low);
      assert.equal(status.fields, row[1] === '立春' ? 'năm và tháng' : 'tháng');
      const c = calendarDay(v);
      assert.equal(c.pillars[1].branch, (v.month - 1 + Number(status.after[0])) % 12);
      assert.equal(c.solarYear, v.year - Number(v.month === 1 || (v.month === 2 && !status.after[0])));
    }
    n++;
  }
  assert.deepEqual([n, spring, odd], [188, 18, 1]);
});
test('Midnight and odd-hour collisions · phase before and exactly at each source second', () => {
  for (const row of [...csv('r26/midnight.csv'), ...csv('r27/hours.csv')]) {
    const gate = termCheck(vietnamTime(Date.parse(row[0] + '+07:00')));
    for (const [i, s] of gate.times.entries()) {
      assert.equal(gateStatus(gate, s - 1).after[i], false);
      assert.equal(gateStatus(gate, s).after[i], true);
    }
  }
});
test('Zhengyi · 48 lines and both all-changing uses, two witnesses and no normalization of variants', () => {
  const totals = { same: 0, punct: 0, chars: 0 };
  for (let i = 1; i <= 64; i++) {
    assert.equal(compareLine(i, 0), null);
    for (let n = 1; n <= (i < 3 ? 7 : 6); n++) {
      const result = compareLine(i, n);
      if (![1, 2, 6, 44, 46, 48, 53, 57].includes(i)) {
        assert.equal(result, null);
        continue;
      }
      totals[result.kind]++;
    }
  }
  assert.deepEqual(totals, { same: 14, punct: 9, chars: 27 });
  assert.equal(compareLine(6, 4).second, '九四：不克訟。復即命渝，安貞吉。');
  assert.deepEqual(compareLine(46, 4).pairs, ['享 / 亨', '于 / 於', '无 / 無']);
  assert.deepEqual(compareLine(48, 5).pairs, ['冽 / 洌']);
  assert.deepEqual(compareLine(57, 6).pairs, ['牀 / 床']);
});
