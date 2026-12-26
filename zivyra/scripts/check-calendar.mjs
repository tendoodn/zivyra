import { readFileSync } from 'node:fs';
import { solarToVn } from '../src/calendar-vn.mjs';
const lines = readFileSync(0, 'utf8').trim().split('\n');
let differences = 0;
for (const [i, line] of lines.entries()) {
  const [date, d, m, y, l] = line.split(' ');
  if (date !== new Date(Date.UTC(1976, 0, i + 1)).toISOString().slice(0, 10)) throw Error('Missing date');
  const [year, month, day] = date.split('-').map(Number);
  const vn = solarToVn({ year, month, day });
  if (vn.day != d || vn.month != m || vn.year != y || +vn.leapMonth != l) {
    if (differences++ % 29 === 0) console.log('Sample mismatch HND', line, 'ZIVYRA', vn);
  }
}
console.log({ days: lines.length, differences });
if (lines.length !== 27394 || differences) process.exitCode = 1;
