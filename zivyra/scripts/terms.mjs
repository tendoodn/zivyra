// Manual offline comparison. The independent ephemeris prints CST (UTC+8).
import assert from 'node:assert/strict';
import lunar from 'lunar-javascript';
import { calendarDay, vietnamTime } from '../src/almanac.mjs';
const terms = '小寒 立春 惊蛰 清明 立夏 芒种 小暑 立秋 白露 寒露 立冬 大雪'.split(' ');
const minute = 60000;
const at = (ms) => calendarDay({ ...vietnamTime(ms), second: new Date(ms).getUTCSeconds() });
let exact = 0,
  within = 0,
  max = 0,
  total = 0,
  opposite = 0;
const mismatches = [];
for (let year = 1976; year <= 2050; year++) {
  const table = lunar.Solar.fromYmd(year, 6, 1).getLunar().getJieQiTable();
  for (const [i, name] of terms.entries()) {
    const pivot = Date.parse(table[name].toYmdHms().replace(' ', 'T') + '+08:00');
    assert.equal(vietnamTime(pivot).year, year);
    const minuteZero = Math.floor(pivot / minute) * minute;
    const next = (i + 1) % 12;
    const before = (ms) => at(ms).pillars[1].branch === i;
    let l = pivot - 180000,
      r = pivot + 180000;
    assert.ok(before(l));
    assert.equal(at(r).pillars[1].branch, next);
    assert.equal(at(l).pillars[0].branch, (year - 4 - (i <= 1 ? 1 : 0)) % 12);
    assert.equal(at(r).pillars[0].branch, (year - 4 - (i === 0 ? 1 : 0)) % 12);
    while (r - l > 1000) {
      const mid = l + 1000 * Math.floor((r - l) / 2000);
      if (before(mid)) l = mid;
      else r = mid;
    }
    const diff = (r - pivot) / 1000;
    max = Math.max(max, Math.abs(diff));
    const delta = Math.ceil(r / minute) - Math.ceil(pivot / minute);
    if (Math.floor(r / minute) === minuteZero / minute) exact++;
    if (Math.abs(diff) <= 60) within++;
    if (delta !== 0) {
      mismatches.push(
        [year, name, new Date(pivot + 7 * 3600000).toISOString().slice(0, 19), diff, delta].join(','),
      );
      opposite++;
    }
    total++;
  }
}
console.log({ total, exact, within60s: within, maxSeconds: max, firstInputMinuteDiffers: opposite });
console.log('year,term,referenceUTC+7,engineMinusReferenceSeconds,firstInputMinuteDelta');
console.log(mismatches.join('\n'));
