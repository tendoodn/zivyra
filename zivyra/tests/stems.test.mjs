import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal } from '../src/horoscope-reference.mjs';
import charts from './fixtures/horoscope.json' with { type: 'json' };
import expected from './fixtures/stems.json' with { type: 'json' };
import leapRows from './fixtures/leaps.json' with { type: 'json' };

const stems = 'Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split(' ');
const policies = ['origin-month', 'prev-month', 'split', 'next-month'];
const host = (name) =>
  name
    .normalize('NFD')
    .replace(/\p{M}| /gu, '')
    .replaceAll('Đ', 'D');
const order = ['Loc', 'Quyen', 'Khoa', 'Ky'];
const vector = ({ input: [year, month, day, h, g], ...chart }, vn) => ({
  input: {
    calendar: 'solar',
    year,
    month,
    day,
    clockHour: h * 2,
    clockMinute: 0,
    profile: 'vn',
    utcOffsetMinutes: 420,
    unknownTime: false,
    genderForChart: g === 1 ? 'male' : 'female',
    lateZi: 'next-day',
    trueSolar: false,
  },
  other: chart,
  vn,
});
const cases = charts.charts.map((entry, i) => vector(entry, expected.rows[i]));
const leaps = leapRows.rows.map((row) => vector(row.reference, row));

for (const [suite, samples] of [
  ['MATRIX', cases],
  ['LEAP', leaps],
])
  for (const [stem, label] of stems.entries())
    test(suite + ' · Two Python references × four leap policies · ' + label, () => {
      const group = samples.filter(({ vn }) => (vn.lunar[0] - 4) % 10 === stem);
      assert.ok(group.length > 0);
      const counts = [];
      for (const leapPolicy of policies) {
        let moved = 0,
          changedHouses = 0,
          changedHoa = 0,
          schoolHoa = 0,
          hostDiff = 0;
        for (const { input, other, vn } of group) {
          const [year, month, day, leap] = vn.lunar;
          const shift = Boolean(
            leap && (leapPolicy === 'next-month' || (leapPolicy === 'split' && day > 15)),
          );
          const selected = shift ? vn.next : vn.origin;
          const c = generateChart({ ...input, leapPolicy }),
            before = structuredClone(c);
          const { rows } = compareNatal(c);
          assert.deepEqual(c, before);
          assert.deepEqual(other.lunar, [year, month, day]);
          assert.deepEqual(c.normalized.lunar, { year, month, day, leapMonth: Boolean(leap) });
          assert.deepEqual(c.normalized.effective, {
            year,
            month: month + Number(shift),
            day,
            leapMonth: Boolean(leap && leapPolicy === 'origin-month'),
          });
          assert.equal(c.yearStem, stem);
          const reference = [other.menh, other.than, other.thai, other.duong, ...other.hoa];
          assert.deepEqual(
            rows.map((x) => x.reference),
            reference,
          );
          assert.deepEqual(
            rows.map((x) => x.main),
            selected,
          );
          assert.deepEqual(
            rows.map((x) => x.origin),
            vn.origin,
          );
          for (const [j, row] of rows.entries()) {
            assert.equal(row.monthChanged, selected[j] !== vn.origin[j]);
            if (j < 4) continue;
            const [a, b] = expected.hosts[order[j - 4]];
            assert.equal(host(row.host), a[stem]);
            assert.equal(host(row.otherHost), b[stem]);
            assert.equal(row.schoolChanged, vn.origin[j] !== reference[j] || a[stem] !== b[stem]);
          }
          if (shift) moved++;
          if (rows.slice(0, 2).some((x) => x.monthChanged)) changedHouses++;
          if (rows.slice(4).some((x) => x.monthChanged)) changedHoa++;
          if (rows.slice(4).some((x) => x.origin !== x.reference)) schoolHoa++;
          if (rows.slice(4).some((x) => x.host !== x.otherHost)) hostDiff++;
        }
        counts.push([leapPolicy, moved, changedHouses, changedHoa, schoolHoa, hostDiff]);
      }
      console.log(suite, label, group.length, JSON.stringify(counts));
    });
test('100 original input vectors include 8 leap rows and all 10 stems', () => {
  assert.equal(cases.length, 100);
  assert.equal(expected.rows.length, cases.length);
  assert.equal(cases.filter((x) => x.vn.next).length, 8);
  assert.equal(new Set(cases.map((x) => x.vn.lunar[0] % 10)).size, 10);
});

test('all 28 leap months have both sides of the split and both ends', () => {
  const groups = Map.groupBy(leaps, ({ vn }) => vn.lunar.slice(0, 2).join('-'));
  assert.equal(groups.size, 28);
  for (const group of groups.values()) {
    const days = group.map(({ vn }) => vn.lunar[2]);
    assert.deepEqual(days.slice(0, 3), [1, 15, 16]);
    assert.equal(days.length, 4);
    assert.ok(days[3] === 29 || days[3] === 30);
    for (const { vn } of group) assert.equal(vn.lunar[3], 1);
  }
});
