import { generateChart } from '../src/engine.mjs';
import { createHash } from 'node:crypto';
const input = {
  calendar: 'solar',
  year: 2007,
  month: 2,
  day: 17,
  clockHour: 23,
  clockMinute: 59,
  unknownTime: false,
  genderForChart: 'male',
  utcOffsetMinutes: 420,
  trueSolar: false,
  lateZi: 'next-day',
  leapPolicy: 'split',
};
console.log(
  createHash('sha256')
    .update(JSON.stringify([generateChart(input), generateChart({ ...input, profile: 'vn' })]))
    .digest('hex'),
);
