import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal } from '../src/horoscope-reference.mjs';
import charts from './fixtures/horoscope.json' with { type: 'json' };
import expected from './fixtures/stems.json' with { type: 'json' };
import leapRows from './fixtures/leaps.json' with { type: 'json' };

import { vn as labelVN } from '../web/labels.mjs';
import boards from './fixtures/majors.json' with { type: 'json' };
import original from './fixtures/vn.json' with { type: 'json' };

const normalize = (v) => v.replaceAll('Hoả', 'Hỏa').replaceAll('Thuỷ', 'Thủy').replaceAll('hoà', 'hòa');
const relations = {
  'Bản Mệnh sinh Cục': 'Mệnh sinh Cục',
  'Bản Mệnh khắc Cục': 'Mệnh khắc Cục',
  'Cục sinh Bản mệnh': 'Cục sinh Mệnh',
  'Cục khắc Bản Mệnh': 'Cục khắc Mệnh',
  'Cục hòa Bản Mệnh': 'Mệnh Cục bình hòa',
};
function canonical(board) {
  return {
    ...board,
    element: normalize(board.element),
    cuc: normalize(board.cuc).replace('Cục', 'cục'),
    relation: relations[board.relation] ?? normalize(board.relation),
  };
}
const byInput = new Map(boards.map((b) => [b.input.join(), b]));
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
  board: byInput.get([year, month, day, h, g].join()),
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
        for (const { input, other, vn, board } of group) {
          const [year, month, day, leap] = vn.lunar;
          const shift = Boolean(
            leap && (leapPolicy === 'next-month' || (leapPolicy === 'split' && day > 15)),
          );
          const selected = shift ? vn.next : vn.origin;
          const c = generateChart({ ...input, leapPolicy }),
            before = structuredClone(c);
          const { rows, majors } = compareNatal(c);
          assert.deepEqual(board.lunar, vn.lunar);
          const main = shift ? board.next : board.origin;
          assert.deepEqual(majors.origin, canonical(board.origin));
          assert.deepEqual(majors.main, canonical(main));
          assert.equal(labelVN(c.fiveElementsClass), majors.main.cuc);
          assert.deepEqual(majors.reference, canonical(board.reference));
          assert.equal(majors.stars.length, 14);
          for (const [i, item] of majors.stars.entries()) {
            const a = board.origin,
              b = board.reference;
            assert.equal(item.schoolMoved, a.major[i] !== b.major[i]);
            assert.equal(item.monthMoved, a.major[i] !== main.major[i]);
            assert.equal(item.monthGradeChanged, a.grades[i] !== main.grades[i]);
            assert.equal(
              item.schoolGradeChanged,
              [a.grades[i], b.grades[i]].includes('-') ? null : a.grades[i] !== b.grades[i],
            );
          }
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

test('R17 fixtures reproduce previous Python boards including the explicit split', () => {
  assert.equal(boards.length, 212);
  assert.equal(byInput.size, boards.length);
  for (const { input, positions, brightness, decades, menh } of original) {
    const board = byInput.get(input.slice(0, 5).join());
    const selected = input[5] === 'split' ? board.next : board.origin;
    assert.deepEqual(selected.major, positions.slice(0, 14));
    assert.equal(selected.grades, brightness.slice(0, 14));
    assert.equal(
      decades[menh],
      ['', '', 'Thủy', 'Mộc', 'Kim', 'Thổ', 'Hỏa'].indexOf(selected.cuc.split(' ')[0]),
    );
  }
  for (const { input, major, grades, cuc, napAm, relation } of charts.charts)
    assert.deepEqual(byInput.get(input.slice(0, 5).join()).reference, {
      major,
      grades,
      cuc,
      element: napAm.split(' ').at(-1),
      relation,
    });
});
test('hold unresolved Water and Fire discrepancy across all 25 element pairs', () => {
  const pairs = new Set();
  let disputes = 0;
  for (const board of boards) {
    const a = canonical(board.origin),
      b = canonical(board.reference);
    assert.equal(a.cuc, b.cuc);
    assert.equal(a.element, b.element);
    pairs.add(a.element + a.cuc);
    assert.deepEqual(a.major, b.major);
    assert.equal(a.grades[6], '-');
    assert.ok(!b.grades.includes('-'));
    assert.equal(a.grades.replace('-', b.grades[6]), b.grades);
    if (a.element === 'Thủy' && a.cuc === 'Hỏa lục cục') {
      disputes++;
      assert.equal(a.relation, 'Mệnh sinh Cục');
      assert.equal(b.relation, 'Mệnh khắc Cục');
    } else assert.equal(a.relation, b.relation);
  }
  assert.equal(pairs.size, 25);
  assert.equal(disputes, 12);
});
