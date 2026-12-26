// Regression digest only. Never used as independent golden placements.
import { createHash } from 'node:crypto';
import { generateChart } from '../src/engine.mjs';
const hash = createHash('sha256');
let count = 0;
for (let i = 0; i < 60; i++)
  for (const genderForChart of ['male', 'female']) {
    const c = generateChart({
      profile: 'iztro',
      calendar: 'lunar-cn-reference',
      year: 1984 + i,
      month: (i % 12) + 1,
      day: (i % 28) + 1,
      leapMonth: false,
      clockHour: (i % 12) * 2,
      clockMinute: 0,
      genderForChart,
      utcOffsetMinutes: 480,
      lateZi: 'next-day',
      leapPolicy: 'split',
      trueSolar: false,
      unknownTime: false,
    });
    hash.update(JSON.stringify(c));
    count++;
  }
console.log(count, hash.digest('hex'));
