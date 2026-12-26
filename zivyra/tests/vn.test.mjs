import test from 'node:test';
import assert from 'node:assert/strict';
import fixtures from './fixtures/vn.json' with { type: 'json' };
import { generateChart } from '../src/engine.mjs';
import { annual } from '../src/vn-profile.mjs';
import { vn } from '../web/labels.mjs';
import { solarToVn, vnToSolar } from '../src/calendar-vn.mjs';
const base = {
  calendar: 'solar',
  profile: 'vn',
  clockMinute: 0,
  unknownTime: false,
  genderForChart: 'male',
  utcOffsetMinutes: 420,
  trueSolar: false,
  lateZi: 'next-day',
  leapPolicy: 'split',
};
const grade = (x) => ({ 庙: 'M', 旺: 'V', 陷: 'H', 得: 'Đ', 平: 'B' })[x] ?? '-';
for (const [i, f] of fixtures.entries())
  test('VN reference Python #' + i, () => {
    const [year, month, day, h, g, leapPolicy] = f.input;
    const c = generateChart({
      ...base,
      year,
      month,
      day,
      clockHour: 2 * h,
      genderForChart: g === 1 ? 'male' : 'female',
      leapPolicy,
    });
    const p = c.palaces,
      l = c.normalized.lunar,
      cc = c.canChi;
    assert.deepEqual([l.year, l.month, l.day, +l.leapMonth], f.lunar);
    assert.deepEqual([c.yearStem, c.yearBranch, cc.month.stem, cc.day.stem, cc.day.branch], f.stems);
    assert.equal(c.natalElement, { K: 'Kim', T: 'Thủy', H: 'Hỏa', O: 'Thổ', M: 'Mộc' }[f.element]);
    assert.equal(p.find((x) => x.isMenh).branch, f.menh);
    assert.equal(p.find((x) => x.isThan).branch, f.than);
    assert.deepEqual(
      p.map((x) => vn(x.id).toLowerCase()),
      f.palaces,
    );
    assert.deepEqual(
      p.map((x) => x.decade[0]),
      f.decades,
    );
    assert.deepEqual(
      p.map((x) => x.minorYearBranch),
      f.minor,
    );
    for (const key of ['tuan', 'triet'])
      assert.deepEqual(
        p.filter((x) => x[key]).map((x) => x.branch),
        f[key],
      );
    const pos = [],
      brightness = [];
    for (const x of p)
      for (const s of x.stars) {
        pos[s.ref - 1] = x.branch;
        brightness[s.ref - 1] = grade(s.brightness);
        if (s.marker) {
          pos[s.marker - 1] = x.branch;
          brightness[s.marker - 1] = grade(s.markerBrightness);
        }
      }
    assert.deepEqual(pos, f.positions);
    assert.equal(brightness.join(''), f.brightness);
    for (let age = 1; age <= 120; age++) {
      const a = annual(c, age);
      assert.equal(a.year, f.lunar[0] + age - 1);
      assert.equal(a.minor, f.minor.indexOf((f.stems[1] + age - 1) % 12));
      assert.equal(
        a.decade,
        f.decades.findIndex((d) => age >= d && age < d + 10) < 0
          ? null
          : f.decades.findIndex((d) => age >= d && age < d + 10),
      );
    }
  });
test('VN year change, early, late Zi and leap policy', () => {
  const input = { ...base, year: 2025, month: 1, day: 28, clockHour: 23 };
  const late = generateChart(input),
    early = generateChart({ ...input, day: 29, clockHour: 0 });
  assert.deepEqual(late.canChi, early.canChi);
  assert.equal(late.normalized.solar.day, 28);
  assert.equal(late.canChi.year.stem, 1);
  assert.equal(generateChart({ ...input, lateZi: 'current-day' }).canChi.year.stem, 0);
  assert.throws(
    () =>
      generateChart({ ...input, calendar: 'lunar-cn-reference', leapMonth: false, utcOffsetMinutes: 480 }),
    /HOLD/,
  );
  assert.throws(() => annual(late, 0));
  assert.throws(() => annual(late, 121));
});
test('NOAA explicit longitude moves across midnight before Zi policy', () => {
  const input = {
    ...base,
    year: 2025,
    month: 2,
    day: 12,
    clockHour: 0,
    clockMinute: 5,
    trueSolar: true,
    longitude: 105,
  };
  const c = generateChart(input);
  assert.equal(c.normalized.correction.hour, 23);
  assert.equal(c.normalized.correction.minute, 50);
  assert.equal(c.normalized.adjustedSolar.day, 12);
  assert.equal(generateChart({ ...input, lateZi: 'current-day' }).normalized.adjustedSolar.day, 11);
  for (const change of [{ longitude: 100 }, { clockMinute: 14 }, { longitude: undefined }])
    assert.throws(() => generateChart({ ...input, ...change }));
});
// First days and fifteenths, transcribed from amlichvn.net/en/calendar/{2025,2026}/
const published = [
  [
    2025,
    '0129 0212 0228 0314 0329 0412 0428 0512 0527 0610 0625 0709 0725 0808 0823 0906 0922 1006 1021 1104 1120 1204 1220 0103 0119 0202',
  ],
  [
    2026,
    '0217 0303 0319 0402 0417 0501 0517 0531 0615 0629 0714 0728 0813 0827 0911 0925 1010 1024 1109 1123 1209 1223 0108 0122',
  ],
];
for (const [year, dates] of published)
  test('Published Vietnamese month starts and fifteenths ' + year, () => {
    dates.split(' ').forEach((md, i) => {
      const k = Math.floor(i / 2) + 1;
      const l = {
        year,
        month: k - Number(year === 2025 && k >= 7),
        day: i % 2 ? 15 : 1,
        leapMonth: year === 2025 && k === 7,
      };
      const s = {
        year: year + Number(i > 20 && Number(md) < 300),
        month: +md.slice(0, 2),
        day: +md.slice(2),
      };
      assert.deepEqual(solarToVn(s), l);
      assert.deepEqual(vnToSolar(l), s);
    });
  });
test('all 60 year pairs, gender and hour directions, complete major and transformation invariants', () => {
  const kinds = new Set();
  for (let y = 1984; y < 2044; y++)
    for (const genderForChart of ['male', 'female'])
      for (let h = 0; h < 12; h++) {
        const chart = generateChart({
          ...base,
          year: y,
          month: 5,
          day: 15,
          clockHour: 2 * h,
          genderForChart,
        });
        const stars = chart.palaces.flatMap((p) => p.stars);
        kinds.add(chart.fiveElementsClass);
        assert.equal(new Set(stars.map((s) => s.id)).size, 105);
        assert.equal(stars.filter((s) => s.type === 'major').length, 14);
        assert.equal(new Set(stars.map((s) => s.transformation).filter(Boolean)).size, 4);
        assert.equal(new Set(chart.palaces.map((p) => p.minorYearBranch)).size, 12);
        assert.equal(new Set(chart.palaces.map((p) => p.decade[0])).size, 12);
        assert.equal(chart.canChi.hour.stem, (2 * chart.canChi.day.stem + h) % 10);
        for (const p of chart.palaces) {
          assert.ok(p.trine.every((i) => chart.palaces[i].trine.includes(p.branch)));
          assert.equal(chart.palaces[p.oppositeBranch].oppositeBranch, p.branch);
        }
      }
  assert.equal(kinds.size, 5);
});
test('solar correction and late Zi cannot escape the civil support window', () => {
  for (const change of [
    { year: 2050, month: 12, day: 31, clockHour: 23 },
    { year: 1976, month: 1, day: 1, clockHour: 0, trueSolar: true, longitude: 102 },
  ]) {
    assert.throws(() => generateChart({ ...base, ...change }), /HOLD/);
  }
});
