import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters, period } from '../src/interpretation.mjs';
import { meaning } from '../src/knowledge.mjs';
const b = {
  profile: 'vn',
  calendar: 'solar',
  year: 2007,
  month: 2,
  day: 17,
  clockHour: 12,
  clockMinute: 0,
  unknownTime: false,
  genderForChart: 'male',
  utcOffsetMinutes: 420,
  trueSolar: false,
  lateZi: 'next-day',
  leapPolicy: 'split',
};
test('local reading remains separate, source-labelled and profile-specific', () => {
  const c = generateChart(b),
    before = structuredClone(c),
    rows = chapters(c);
  assert.equal(new Set(rows.map((r) => r.topic)).size, 12);
  assert.ok(rows.every((r) => r.source.includes('ZIVYRA') && r.lines.length && r.trine.length === 2));
  assert.equal(rows.flatMap((r) => r.lines).filter((s) => s.includes(' Hóa ')).length, 4);
  assert.equal(period(c, 1).decadeTopic, null);
  assert.ok(period(c, 22).minorTopic);
  assert.deepEqual(c, before);
  assert.equal(chapters(generateChart({ ...b, profile: 'iztro' })), null);
  for (let i = 1; i <= 14; i++) assert.ok(meaning(i));
  assert.equal(meaning(109), null);
});
