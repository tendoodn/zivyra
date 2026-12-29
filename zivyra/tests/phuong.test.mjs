import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal, flowStars } from '../src/horoscope-reference.mjs';
import frozen from './fixtures/phuong.json' with { type: 'json' };
import prior from './fixtures/giai.json' with { type: 'json' };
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
test('Phượng Các and Giải Thần · two names and a documented element disagreement', () => {
  assert.deepEqual(frozen.ids, [83, 64]);
  assert.deepEqual(frozen.local, ['Giải thần', 'Phượng các']);
  assert.deepEqual(frozen.labels, ['Giải Thần', 'Phượng Các']);
  assert.deepEqual(frozen.elements, [
    ['Mộc', 'Thổ'],
    ['MOC', 'MOC'],
  ]);
  assert.deepEqual([frozen.annualIds, frozen.annualLabels], [[], []]);
  assert.equal(frozen.rows.length, 426);
  assert.equal(new Set(frozen.rows.map((r) => r.lunar[0] % 60)).size, 60);
  for (const [i, r] of frozen.rows.entries()) {
    assert.deepEqual(r.input, prior.rows[i].input);
    assert.deepEqual(r.lunar, prior.rows[i].lunar);
    assert.match(r.origin, /^([0-9AB])\1--$/);
    assert.equal(r.origin, r.reference);
    if (r.lunar[3]) assert.equal(r.next, r.origin);
  }
});
for (const policy of ['origin-month', 'prev-month', 'split', 'next-month'])
  test('Phượng Các and Giải Thần · ' + policy, () => {
    let count = 0;
    for (const r of frozen.rows)
      for (let h = 0; h < 12; h++) {
        const { phuong, ref, minors } = compareNatal(chart(r.input, h, policy));
        assert.deepEqual(
          phuong.map((s) => s.id),
          frozen.ids,
        );
        assert.deepEqual(
          phuong[1],
          minors.find((s) => s.id === 64),
        );
        for (const [i, s] of phuong.entries()) {
          for (const key of ['origin', 'reference', 'main'])
            assert.deepEqual(s[key], { branch: parseInt(r.origin[i], 12), grade: null });
          assert.deepEqual([s.monthMoved, s.schoolMoved, s.schoolGradeChanged], [false, false, null]);
          count++;
        }
        for (const age of [1, 2, 120]) {
          const flows = flowStars(ref, ref.year + age - 1);
          assert.equal(flows.length, 17);
          assert.ok(flows.every((s) => !frozen.ids.includes(s.ref)));
        }
      }
    assert.equal(count, 10224);
  });
