import test from 'node:test';
import assert from 'node:assert/strict';
import { Body, HourAngle, Observer } from 'astronomy-engine';
import { generateChart, normalizeBirth } from '../src/engine.mjs';
import { publishedDates } from './fixtures/published.mjs';
import original from './fixtures/vn.json' with { type: 'json' };
import second from './fixtures/horoscope.json' with { type: 'json' };
import { referenceNatal } from '../src/horoscope-reference.mjs';

const base = {
  calendar: 'solar',
  utcOffsetMinutes: 420,
  profile: 'vn',
  unknownTime: false,
  genderForChart: 'male',
  trueSolar: false,
  lateZi: 'next-day',
  leapPolicy: 'split',
};
const dayMs = 86400000;
const midnight = (s) => Date.UTC(s.year, s.month - 1, s.day);
function civil(t) {
  const date = new Date(t);
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}
// Consecutive published first days determine the last day without ZIVYRA conversion.
const first = publishedDates.filter((f) => f.lunar.day === 1);
const pairs = first.slice(1).map((after, i) => {
  const t = midnight(after.solar);
  const length = (t - midnight(first[i].solar)) / dayMs;
  assert.ok([29, 30].includes(length));
  return [{ solar: civil(t - dayMs), lunar: { ...first[i].lunar, day: length } }, after];
});
const fullMoon = publishedDates.find((f) => f.lunar.leapMonth && f.lunar.day === 15);
const [y, m, d, leap] = original[26].lunar;
pairs.push([
  fullMoon,
  {
    solar: { year: 2025, month: 8, day: 9 },
    lunar: { year: y, month: m, day: d, leapMonth: Boolean(leap) },
  },
]);

// [civil side, hour, minute, branch, side under current-day, side under next-day]
const times = [
  [0, 22, 59, 11, 0, 0],
  [0, 23, 0, 0, 0, 1],
  [0, 23, 59, 0, 0, 1],
  [1, 0, 0, 0, 1, 1],
  [1, 0, 59, 0, 1, 1],
  [1, 1, 0, 1, 1, 1],
];
// Signed month on leap 6 days 1, 15, 16 and 29 in the 2025 observations.
const policies = {
  'origin-month': [-6, -6, -6, -6],
  'prev-month': [6, 6, 6, 6],
  'next-month': [7, 7, 7, 7],
  split: [6, 6, 7, 7],
};

test('24 month changes and leap 15/16: civil and lunar entry, 6 times, 2 Zi and 4 leap policies', () => {
  let count = 0;
  assert.equal(pairs.length, 25);
  for (const pair of pairs)
    for (const [side, clockHour, clockMinute, branch, current, next] of times)
      for (const [lateZi, index] of [
        ['current-day', current],
        ['next-day', next],
      ])
        for (const [leapPolicy, months] of Object.entries(policies))
          for (const calendar of ['solar', 'lunar-vn']) {
            const input = calendar === 'solar' ? pair[side].solar : pair[side].lunar;
            const actual = normalizeBirth({
              ...base,
              ...input,
              calendar,
              clockHour,
              clockMinute,
              lateZi,
              leapPolicy,
            });
            const { solar, lunar } = pair[index];
            assert.deepEqual(actual.solar, pair[side].solar);
            assert.equal(actual.branch, branch);
            assert.deepEqual(actual.adjustedSolar, solar);
            assert.deepEqual(actual.lunar, lunar);
            const expected = { ...lunar };
            if (lunar.leapMonth) {
              const label = months[[1, 15, 16, 29].indexOf(lunar.day)];
              assert.ok(label);
              expected.month = Math.abs(label);
              expected.leapMonth = label < 0;
            }
            assert.deepEqual(actual.effective, expected);
            count++;
          }
  assert.equal(count, 2400);
});

test('late and early Zi reproduce frozen Python placements for the same target day', () => {
  let count = 0;
  for (const [i, f] of original.entries()) {
    const [year, month, day, h, g, leapPolicy] = f.input;
    if (h !== 0) continue;
    const t = midnight({ year, month, day });
    for (const [offset, hour, lateZi] of [
      [-1, 23, 'next-day'],
      [0, 23, 'current-day'],
      [0, 0, 'current-day'],
      [0, 0, 'next-day'],
    ])
      for (const clockMinute of [0, 59]) {
        const chart = generateChart({
          ...base,
          ...civil(t + offset * dayMs),
          clockHour: hour,
          clockMinute,
          lateZi,
          leapPolicy,
          genderForChart: g === 1 ? 'male' : 'female',
        });
        const pos = [];
        for (const p of chart.palaces)
          for (const star of p.stars) {
            pos[star.ref - 1] = p.branch;
            if (star.marker) pos[star.marker - 1] = p.branch;
          }
        assert.deepEqual(pos, f.positions);
        const { day: dayPillar, hour: hourPillar } = chart.canChi;
        assert.deepEqual([dayPillar.stem, dayPillar.branch], f.stems.slice(3));
        assert.equal(hourPillar.branch, 0);
        const ref = referenceNatal(chart.normalized);
        assert.deepEqual(ref.major, second.charts[i].major);
        assert.deepEqual(ref.hoa, second.charts[i].hoa);
        count++;
      }
  }
  assert.equal(count, 24);
});

test('solar midnight and Zi at 25 boundaries against independent solar hour angle', () => {
  let accepted = 0,
    held = 0,
    back = 0,
    forward = 0,
    maxError = 0;
  for (const pair of pairs)
    for (const longitude of [102, 105, 110]) {
      const observer = new Observer(16, longitude, 0);
      for (let minute = -100; minute <= 100; minute += 2) {
        const wall = midnight(pair[1].solar) + minute * 60000;
        const clock = new Date(wall);
        const angle = HourAngle(Body.Sun, new Date(wall - 420 * 60000), observer);
        const seconds = ((angle + 12) % 24) * 3600;
        // Relative to the published midnight between the two civil dates.
        const relative = seconds > 43200 ? seconds - 86400 : seconds;
        const branch = relative < -3600 ? 11 : relative < 3600 ? 0 : 1;
        const distance = Math.min(Math.abs(relative), Math.abs(Math.abs(relative) - 3600));
        for (const lateZi of ['current-day', 'next-day']) {
          const input = {
            ...base,
            ...civil(wall),
            clockHour: clock.getUTCHours(),
            clockMinute: clock.getUTCMinutes(),
            trueSolar: true,
            longitude,
            lateZi,
          };
          let n;
          try {
            n = normalizeBirth(input);
          } catch (e) {
            assert.match(e.message, /sát ranh/);
            assert.ok(distance <= 240);
            held++;
            continue;
          }
          assert.ok(distance > 0);
          const error = Math.abs(n.correction.correctionSeconds + minute * 60 - relative);
          maxError = Math.max(error, maxError);
          assert.ok(error < 120);
          assert.equal(n.branch, branch);
          const offset = Number(relative >= 0) - Number(minute >= 0);
          assert.equal(n.correction.dayOffset, offset);
          if (offset === -1) back++;
          if (offset === 1) forward++;
          const target = pair[Number(relative >= (lateZi === 'next-day' ? -3600 : 0))];
          assert.deepEqual(n.adjustedSolar, target.solar);
          assert.deepEqual(n.lunar, target.lunar);
          accepted++;
        }
      }
    }
  assert.equal(accepted + held, 15150);
  assert.ok(held && back && forward);
  console.log('Solar boundaries incl. both policies', { accepted, held, back, forward, maxError });
});

test('solar HOLD at the edges and near midnight, 23h and 01h', () => {
  for (const [year, month, day, clockHour, clockMinute, longitude] of [
    [1976, 1, 1, 0, 1, 102],
    [2050, 12, 31, 23, 55, 110],
    [2025, 1, 28, 23, 13, 105],
    [2025, 1, 29, 0, 13, 105],
    [2025, 1, 29, 1, 13, 105],
  ])
    for (const lateZi of ['current-day', 'next-day']) {
      assert.throws(
        () =>
          normalizeBirth({
            ...base,
            year,
            month,
            day,
            clockHour,
            clockMinute,
            longitude,
            trueSolar: true,
            lateZi,
          }),
        /HOLD/,
      );
    }
});
