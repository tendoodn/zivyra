import { generateChart } from '../src/engine.mjs';
import { vn } from '../web/labels.mjs';
import fixtures from '../tests/fixtures/vn.json' with { type: 'json' };
import assert from 'node:assert/strict';
function shared(c) {
  return c.palaces.map((p) => [
    p.id,
    p.isMenh,
    p.isThan,
    p.decade,
    ...p.stars
      .filter((x) => x.type === 'major')
      .map((x) => vn(x.id))
      .sort(),
  ]);
}
let matched = 0,
  blocked = 0,
  different = 0;
for (const f of fixtures) {
  const [year, month, day, h, g, leapPolicy] = f.input;
  const input = {
    calendar: 'solar',
    year,
    month,
    day,
    clockHour: h * 2,
    clockMinute: 0,
    unknownTime: false,
    genderForChart: g === 1 ? 'male' : 'female',
    utcOffsetMinutes: 420,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy,
  };
  const vietnam = generateChart({ ...input, profile: 'vn' });
  let other;
  try {
    other = generateChart(input);
  } catch (e) {
    if (!e.message.startsWith('HOLD: ngày âm không biểu diễn')) throw e;
    console.log('iztro not representable: fixture', fixtures.indexOf(f));
    blocked++;
    continue;
  }
  if (JSON.stringify(shared(vietnam)) !== JSON.stringify(shared(other))) {
    different++;
    continue;
  }
  matched++;
}
console.log('Cross-profile shared features only (12 palaces, body, soul palace, decades and majors)', {
  matched,
  blocked,
  different,
});
assert.equal(different, 0);

assert.equal(matched, 26);
assert.equal(blocked, 2);
