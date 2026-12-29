import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal, flowStars } from '../src/horoscope-reference.mjs';
import frozen from './fixtures/giai.json' with { type: 'json' };
import prior from './fixtures/duc.json' with { type: 'json' };
function chart([year, month, day, gender], h, leapPolicy) {
  return generateChart({
    year,
    month,
    day,
    genderForChart: gender === 1 ? 'male' : 'female',
    clockHour: h * 2,
    clockMinute: 0,
    calendar: 'solar',
    profile: 'vn',
    utcOffsetMinutes: 420,
    unknownTime: false,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy,
  });
}
const { rows, ids, local, labels, annualIds, annualLabels } = frozen;
test('Giải · distinguish identities, absence of grades and annual classes in pinned sources', () => {
  assert.deepEqual(ids, [81, 82]);
  assert.deepEqual(local, ['Thiên giải', 'Địa giải']);
  assert.deepEqual(labels, ['Thiên Giải', 'Địa Giải']);
  assert.deepEqual([annualIds, annualLabels], [[], []]);
  assert.equal(rows.length, 426);
  assert.equal(new Set(rows.map((r) => r.lunar[1])).size, 12);
  for (const [i, r] of rows.entries()) {
    assert.deepEqual(r.input, prior.rows[i].input);
    assert.deepEqual(r.lunar, prior.rows[i].lunar);
    assert.equal(r.origin[0] === r.reference[0], r.lunar[1] === 1);
    assert.equal(r.origin[1], r.reference[1]);
    for (const code of [r.origin, r.reference, ...(r.next ? [r.next] : [])])
      assert.match(code, /^[0-9AB]{2}--$/);
  }
});
for (const [policy, expected] of [
  ['origin-month', 0],
  ['prev-month', 0],
  ['split', 1464],
  ['next-month', 2808],
])
  test('Giải · source vs effective month · ' + policy, () => {
    let shifts = 0,
      differences = 0;
    for (const r of rows)
      for (let h = 0; h < 12; h++) {
        const { ref, giai, shifted } = compareNatal(chart(r.input, h, policy));
        const move = !!r.lunar[3] && (policy === 'next-month' || (policy === 'split' && r.lunar[2] >= 16));
        assert.equal(shifted, move);
        assert.deepEqual(
          giai.map((x) => x.id),
          ids,
        );
        for (const [i, star] of giai.entries()) {
          for (const [key, code] of [
            ['origin', r.origin],
            ['main', move ? r.next : r.origin],
            ['reference', r.reference],
          ])
            assert.deepEqual(star[key], { branch: parseInt(code[i], 12), grade: null });
          assert.equal(star.monthMoved, move);
          assert.equal(star.schoolMoved, i === 0 && r.lunar[1] !== 1);
          assert.equal(star.schoolGradeChanged, null);
        }
        for (const age of [1, 2, 120]) {
          const list = flowStars(ref, ref.year + age - 1);
          assert.equal(list.length, 17);
          assert.ok(list.every((x) => !ids.includes(x.ref)));
        }
        shifts += Number(shifted);
        differences += Number(giai[0].schoolMoved);
      }
    assert.deepEqual([shifts, differences], [expected, 4776]);
  });
