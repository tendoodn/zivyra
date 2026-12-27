import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters, period } from '../src/interpretation.mjs';
import { meaning, lookup, pairs } from '../src/knowledge.mjs';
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
  assert.match(meaning(109), /^Bác Sĩ /);
  assert.equal(meaning(110), null);
});

import samples from './fixtures/vn.json' with { type: 'json' };
import { names } from '../src/vn-tables.mjs';
test('offline glossary covers the 105 actual stars and four distinct markers', () => {
  assert.deepEqual(
    lookup().map((e) => e.name),
    names.slice(1),
  );
  assert.deepEqual(
    ['Chính tinh', 'Phụ tinh', 'Tứ hóa'].map((k) => lookup('', k).length),
    [14, 91, 4],
  );
  for (const entry of lookup()) assert.ok(entry.text.startsWith(entry.name + ' '));
  assert.deepEqual(
    lookup('  QUAN   phu ').map((e) => e.ref),
    [19, 38],
  );
  assert.deepEqual(
    lookup('Quan Phủ'.normalize('NFD')).map((e) => e.ref),
    [38],
  );
  assert.deepEqual(
    lookup('dia khong').map((e) => e.ref),
    [53],
  );
  assert.deepEqual(
    lookup('hoa', 'Tứ hóa').map((e) => e.ref),
    [92, 93, 94, 95],
  );
  assert.deepEqual(lookup('<b>'), []);
});
test('seven same-palace prompts are conditional on both frozen Python positions', () => {
  const seen = new Set();
  for (const {
    input: [year, month, day, h, g, leapPolicy],
    positions,
  } of samples) {
    const c = generateChart({
      ...b,
      year,
      month,
      day,
      clockHour: h * 2,
      genderForChart: g === 1 ? 'male' : 'female',
      leapPolicy,
    });
    const reading = chapters(c);
    for (const [a, z, text] of pairs) {
      const simultaneous = positions[a - 1] === positions[z - 1];
      if (simultaneous) seen.add(text);
      assert.deepEqual(
        reading.map((r, i) => (r.lines.includes(text) ? i : null)).filter((i) => i !== null),
        simultaneous ? [positions[a - 1]] : [],
      );
    }
  }
  assert.equal(seen.size, 7);
});
