// Input: YYYY-MM-DD lunarDay lunarMonth lunarYear leapFlag, one line per civil day.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { monthsAt } from '../web/period-reading.mjs';
const expected = [];
for (const line of readFileSync(process.argv[2], 'utf8').trim().split(/\r?\n/)) {
  const [, day, month, year, leap] = line.split(/\s+/).map(Number);
  if (day === 1 && year >= 1976 && year <= 2050)
    expected.push({ year, month, leapMonth: Boolean(leap) });
}
const actual = Array.from({ length: 75 }, (_, i) => monthsAt(1976 + i)).flat();
assert.deepEqual(actual, expected);
console.log('1976–2050', actual.length, 'months including', actual.filter(d => d.leapMonth).length, 'leap months');
console.log('PASS');
