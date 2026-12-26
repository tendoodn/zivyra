import test from 'node:test';
import assert from 'node:assert/strict';
import fixtures from './fixtures/horoscope.json' with { type: 'json' };
import { generateChart } from '../src/engine.mjs';
import { referenceNatal, flowStars } from '../src/horoscope-reference.mjs';

function chart([year, month, day, h, g, leapPolicy]) {
  return generateChart({
    calendar: 'solar',
    profile: 'vn',
    year,
    month,
    day,
    clockHour: h * 2,
    clockMinute: 0,
    genderForChart: g === 1 ? 'male' : 'female',
    utcOffsetMinutes: 420,
    unknownTime: false,
    lateZi: 'next-day',
    trueSolar: false,
    leapPolicy,
  });
}
const spelling = (s) => s.replaceAll('Hoả', 'Hỏa').replaceAll('Thuỷ', 'Thủy').replaceAll('hoà', 'hòa');
test('100 independent Python charts including every major at every branch', () => {
  assert.equal(fixtures.charts.length, 100);
  for (let i = 0; i < 14; i++) assert.equal(new Set(fixtures.charts.map((f) => f.major[i])).size, 12);
  for (const { input, lunar, ...expected } of fixtures.charts) {
    const c = chart(input),
      before = structuredClone(c),
      l = c.normalized.lunar;
    assert.deepEqual([l.year, l.month, l.day], lunar, input.join());
    const { year, positions, ...actual } = referenceNatal(c.normalized);
    assert.equal(year, lunar[0]);
    assert.deepEqual(actual, JSON.parse(spelling(JSON.stringify(expected))), input.join());
    assert.deepEqual(c, before);
    assert.equal(c.soul, null);
    assert.equal(c.body, null);
  }
});
const june = (year) => referenceNatal(chart([year, 6, 15, 6, 1, 'origin-month']).normalized);
test('17 annual placements over 60 years for a fixed birth and a moving birth', () => {
  const fixed = june(1984);
  assert.deepEqual(
    fixtures.cycle.map((x) => x.year),
    Array.from({ length: 60 }, (_, i) => 1984 + i),
  );
  for (const row of fixtures.cycle) {
    const current = june(row.year);
    assert.equal(current.napAm, spelling(row.napAm));
    assert.deepEqual(
      flowStars(current, row.year).map((x) => x.branch),
      row.stars,
      String(row.year),
    );
    assert.deepEqual(
      flowStars(fixed, row.year).map((x) => x.branch),
      row.fixed,
      'fixed ' + row.year,
    );
  }
});
test('no implicit target year or Chinese comparison', () => {
  const base = june(1984);
  assert.equal(referenceNatal({ profile: 'iztro' }), null);
  for (const y of [undefined, 1983, 2000.1, 2104]) assert.throws(() => flowStars(base, y), RangeError);
  assert.equal(flowStars(base, 2103).length, 17);
});

import original from './fixtures/vn.json' with { type: 'json' };
test('two Python sources on 28 shared cases: preserve known differences', () => {
  const changes = [],
    houses = [];
  for (const [i, f] of original.entries()) {
    const g = fixtures.charts[i];
    assert.deepEqual(f.input, g.input);
    assert.deepEqual(f.lunar.slice(0, 3), g.lunar);
    assert.deepEqual(f.positions.slice(0, 14), g.major);
    assert.equal(f.brightness.slice(0, 14), g.grades.slice(0, 6) + '-' + g.grades.slice(7));
    assert.deepEqual(f.positions.slice(48, 50), [g.duong, g.thai]);
    if (f.menh !== g.menh || f.than !== g.than) houses.push(i);
    if (g.hoa.some((b, j) => b !== f.positions[[93, 92, 91, 94][j]])) changes.push(i);
  }
  assert.equal(original.length, 28);
  assert.deepEqual(changes, [6, 8, 16, 18]);
  assert.deepEqual(houses, [27]);
});

import { compareNatal } from '../src/horoscope-reference.mjs';
test('school comparison against frozen placements, including same-branch transformations', () => {
  const results = { houses: 0, life: 0, major: 0, branch: 0, host: 0, sameBranch: 0 };
  for (const [i, f] of fixtures.charts.entries()) {
    const c = chart(f.input);
    const { rows } = compareNatal(c);
    assert.deepEqual(
      rows.map((x) => x.reference),
      [f.menh, f.than, f.thai, f.duong, ...f.hoa],
    );
    if (i < original.length) {
      const a = original[i];
      assert.deepEqual(
        rows.map((x) => x.main),
        [a.menh, a.than, ...[49, 50, 94, 93, 92, 95].map((id) => a.positions[id - 1])],
      );
    }
    const majors = [];
    for (const p of c.palaces)
      for (const s of p.stars) if (s.type === 'major') majors[s.ref - 1] = p.branch;
    if (majors.some((b, j) => b !== f.major[j])) results.major++;
    if (rows.slice(0, 2).some((x) => x.different)) results.houses++;
    if (rows[2].different && rows[3].different) results.life++;
    const hoa = rows.slice(4);
    if (hoa.some((x) => x.main !== x.reference)) results.branch++;
    if (hoa.some((x) => x.host !== x.otherHost)) results.host++;
    for (const row of hoa)
      if (row.main === row.reference && row.host !== row.otherHost) {
        assert.ok(row.different);
        // 2012: Thiên Phủ and Hóa Khoa share Mùi in the frozen fixture.
        assert.deepEqual(f.input.slice(0, 4), [2012, 6, 15, 4]);
        assert.equal(f.major[6], f.hoa[2]);
        results.sameBranch++;
      }
    if (c.yearStem === 6) {
      assert.deepEqual(
        hoa.slice(2).map((x) => [x.host, x.otherHost]),
        [
          ['Thiên Đồng', 'Thái Âm'],
          ['Thái Âm', 'Thiên Đồng'],
        ],
      );
    } else if (c.yearStem === 8) {
      assert.deepEqual([hoa[2].host, hoa[2].otherHost], ['Thiên Phủ', 'Tả Phù']);
    } else assert.ok(hoa.every((x) => x.host === x.otherHost));
  }
  console.log('Differences across 100 inputs (sameBranch counts individual markers)', results);
  assert.equal(results.sameBranch, 1);
  assert.equal(results.major, 0);
  assert.equal(results.houses, 1);
  assert.equal(results.life, 100);
  assert.equal(compareNatal({ normalized: { profile: 'iztro' } }), null);
});
