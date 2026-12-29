import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeBirth } from '../src/engine.mjs';
import { solarClock } from '../src/solar-clock.mjs';
function sample(hour, minute, longitude, lateZi = 'next-day') {
  return normalizeBirth({
    year: 2025,
    month: 1,
    day: 29,
    clockHour: hour,
    clockMinute: minute,
    longitude,
    trueSolar: true,
    profile: 'vn',
    genderForChart: 'male',
    utcOffsetMinutes: 420,
    unknownTime: false,
    lateZi,
    calendar: 'solar',
    leapPolicy: 'split',
  });
}
test('Solar midnight before Tết · distinguish local date and date used for placement', () => {
  for (const policy of ['current-day', 'next-day']) {
    const n = sample(0, 5, 105, policy);
    assert.equal(n.correction.dayOffset, -1);
    assert.equal(n.branch, 0);
    assert.equal(n.adjustedSolar.day, policy === 'next-day' ? 29 : 28);
    assert.equal(n.lunar.year, policy === 'next-day' ? 2025 : 2024);
    const next = sample(23, 59, 110, policy);
    assert.equal(next.correction.dayOffset, 1);
    assert.equal(next.adjustedSolar.day, 30);
    assert.equal(next.branch, 0);
  }
});
test('Solar guard covers both sides including exactly 120 seconds at 23:00 and midnight', () => {
  const s = { year: 2025, month: 1, day: 29 };
  for (const clockHour of [0, 23]) {
    const b = { clockHour, clockMinute: 0, longitude: 105, utcOffsetMinutes: 420 };
    const center = 105 - solarClock(s, b).correctionSeconds / 240;
    for (const sign of [-1, 1]) {
      for (const delta of [0, 119, 120])
        assert.throws(() => solarClock(s, { ...b, longitude: center + (sign * delta) / 240 }), /sát ranh/);
      assert.equal(
        solarClock(s, { ...b, longitude: center + (sign * 121) / 240 }).correctionSeconds,
        sign * 121,
      );
    }
  }
});
