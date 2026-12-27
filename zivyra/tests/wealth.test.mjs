import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal } from '../src/horoscope-reference.mjs';
import { chapters } from '../src/interpretation.mjs';
import { lookup } from '../src/knowledge.mjs';
import { names } from '../src/vn-tables.mjs';
import data from './fixtures/wealth.json' with { type: 'json' };
import old from './fixtures/vn.json' with { type: 'json' };
import prior from './fixtures/malefics.json' with { type: 'json' };

const { rows, ids } = data;
const code = (v, i) => ({ branch: parseInt(v[i], 12), grade: v[14 + i] === '-' ? null : v[14 + i] });
function chartFor([year, month, day, g], h = 0, leapPolicy = 'origin-month') {
  return generateChart({
    year,
    month,
    day,
    calendar: 'solar',
    clockHour: h * 2,
    clockMinute: 0,
    genderForChart: g === 1 ? 'male' : 'female',
    unknownTime: false,
    profile: 'vn',
    utcOffsetMinutes: 420,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy,
  });
}

test('Lộc Tồn anchor and twelve distinct members, Quan Phù control, same 213 dates as R19', () => {
  assert.deepEqual(ids, [27, 109, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 19]);
  assert.deepEqual(
    ids.map((id) => names[id]),
    [
      'Lộc Tồn',
      'Bác Sĩ',
      'Lực Sĩ',
      'Thanh Long',
      'Tiểu Hao',
      'Tướng Quân',
      'Tấu Thư',
      'Phi Liêm',
      'Hỷ Thần',
      'Bệnh Phù',
      'Đại Hao',
      'Phục Binh',
      'Quan Phủ',
      'Quan Phù',
    ],
  );
  assert.deepEqual(
    rows.map((r) => [r.input, r.lunar]),
    prior.rows.map((r) => [r.input, r.lunar]),
  );
  assert.equal(rows.length, 426);
  assert.equal(rows.filter((r) => r.origin[12] === r.origin[13]).length, 41);
  for (const r of rows) {
    assert.equal(Boolean(r.next), Boolean(r.lunar[3]));
    for (const v of [r.origin, r.reference, ...(r.next ? [r.next] : [])]) {
      assert.match(v, /^[0-9AB]{14}[MĐHB-]{14}$/);
      assert.equal(new Set(v.slice(1, 13)).size, 12);
      assert.equal(v[0], v[1]);
    }
  }
  for (const {
    input: [y, m, d, , g, policy],
    positions,
    brightness,
  } of old) {
    const r = rows.find((x) => x.input.join() === [y, m, d, g].join());
    const v = policy === 'split' && r.next && r.lunar[2] > 15 ? r.next : r.origin;
    ids.forEach((id, i) =>
      assert.deepEqual(code(v, i), {
        branch: positions[id - 1],
        grade: brightness[id - 1] === '-' ? null : brightness[id - 1],
      }),
    );
  }
});

function direction(series) {
  const step = (code(series, 2).branch - code(series, 1).branch + 12) % 12;
  assert.ok(step === 1 || step === 11);
  for (let i = 3; i <= 12; i++)
    assert.equal((code(series, i).branch - code(series, i - 1).branch + 12) % 12, step);
  return step === 1 ? 1 : -1;
}
for (const g of [1, -1])
  for (const parity of [0, 1]) {
    test(
      'Bác Sĩ pinned Python grades, direction and month · ' +
        (parity ? 'Âm ' : 'Dương ') +
        (g === 1 ? 'nam' : 'nữ'),
      () => {
        const sample = rows.filter((r) => r.input[3] === g && r.lunar[0] % 2 === parity);
        assert.equal(new Set(sample.map((r) => r.lunar[0] % 60)).size, 30);
        for (const r of sample) {
          const [year, m, d, leap] = r.lunar;
          const original = r.origin,
            reference = r.reference;
          const dir = direction(original);
          assert.equal(dir, direction(reference));
          assert.equal(dir, g * (parity ? -1 : 1));
          for (let h = 0; h < 12; h++)
            for (const policy of ['origin-month', 'prev-month', 'split', 'next-month']) {
              const shifted = Boolean(leap && (policy === 'next-month' || (policy === 'split' && d >= 16)));
              const selected = shifted ? r.next : original;
              const chart = chartFor(r.input, h, policy);
              assert.deepEqual(chart.normalized.lunar, { year, month: m, day: d, leapMonth: Boolean(leap) });
              assert.equal(chart.normalized.effective.month, m + Number(shifted));
              assert.equal(chart.normalized.branch, h);
              const { wealth, shifted: actual } = compareNatal(chart);
              assert.equal(actual, shifted);
              assert.deepEqual(wealth.directions, {
                origin: dir,
                reference: direction(reference),
                main: direction(selected),
              });
              const all = [...wealth.stars, wealth.control];
              assert.deepEqual(
                all.map((s) => s.id),
                ids,
              );
              for (const [i, s] of all.entries()) {
                const a = code(original, i),
                  b = code(reference, i),
                  current = code(selected, i);
                assert.deepEqual(s.main, current);
                assert.deepEqual(s.origin, a);
                assert.deepEqual(s.reference, b);
                assert.equal(s.schoolMoved, a.branch !== b.branch);
                assert.equal(s.monthMoved, a.branch !== current.branch);
                assert.equal(s.schoolGradeChanged, !a.grade || !b.grade ? null : a.grade !== b.grade);
              }
            }
        }
      },
    );
  }

test('paired gender reversal leaves the anchor, Bác Sĩ and Phi Liêm fixed', () => {
  for (const { input, origin, reference } of rows.filter((r) => r.input[3] === 1)) {
    const other = rows.find((r) => r.input.join() === [...input.slice(0, 3), -1].join());
    for (const [a, b] of [
      [origin, other.origin],
      [reference, other.reference],
    ]) {
      assert.equal(direction(a), -direction(b));
      assert.deepEqual(
        ids.slice(0, 13).filter((_, i) => a[i] === b[i]),
        [27, 109, 33],
      );
    }
  }
});

test('opposing pairs require both natal branches and appear only at the two ends', () => {
  const pairs = [
    [27, 33],
    [109, 33],
    [28, 34],
    [29, 35],
    [30, 36],
    [31, 37],
    [32, 38],
  ];
  assert.equal(lookup('', 'Xung chiếu').length, pairs.length);
  for (const r of rows) {
    const chart = chartFor(r.input);
    const chaptersByBranch = chapters(chart);
    for (const [a, b] of pairs) {
      const left = code(r.origin, ids.indexOf(a)).branch,
        right = code(r.origin, ids.indexOf(b)).branch;
      assert.equal(Math.abs(left - right), 6);
      const matches = chaptersByBranch.flatMap((c, i) =>
        c.groups.some((x) => x.kind === 'Xung chiếu' && x.members.map((s) => s.ref).join() === [a, b].join())
          ? [i]
          : [],
      );
      assert.deepEqual(
        matches,
        [left, right].sort((x, y) => x - y),
      );
    }
  }
  const c = chartFor(rows[0].input);
  const start = c.palaces.find((p) => p.stars.some((s) => s.ref === 30));
  const end = c.palaces.find((p) => p.stars.some((s) => s.ref === 36));
  start.stars.push(
    ...end.stars.splice(
      end.stars.findIndex((s) => s.ref === 36),
      1,
    ),
  );
  assert.ok(
    !chapters(c).some((r) => r.groups.some((x) => x.kind === 'Xung chiếu' && x.members[0].ref === 30)),
  );
});

test('offline cycle order and alternate spellings keep the two Quan stars distinct', () => {
  const kind = 'Vòng Bác Sĩ';
  assert.deepEqual(
    lookup('', kind).map((x) => x.ref),
    ids.slice(0, 13),
  );
  for (const [term, id] of [
    ['Bác Sỹ', 109],
    ['bac sy', 109],
    ['Hỉ Thần', 34],
    ['hi than', 34],
    ['quan phu', 38],
  ])
    assert.deepEqual(
      lookup(term, kind).map((x) => x.ref),
      [id],
    );
  assert.deepEqual(lookup('Quan Phù', kind), []);
  assert.deepEqual(
    lookup('quan phu').map((x) => x.ref),
    [19, 38],
  );
});
