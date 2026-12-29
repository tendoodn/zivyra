import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal, flowStars } from '../src/horoscope-reference.mjs';
import frozen from './fixtures/duc.json' with { type: 'json' };
import prior from './fixtures/thai-tue.json' with { type: 'json' };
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
test('Đức · pin both spellings and check the control identities separately against Thái Tuế', () => {
  assert.deepEqual(ids, [71, 72, 24, 20]);
  assert.deepEqual(local, ['Thiên đức', 'Nguyệt đức', 'Phúc đức', 'Tử phù']);
  assert.deepEqual(labels, ['Thiên Đức', 'Nguyệt Đức', 'Phúc Đức', 'Tử Phủ']);
  assert.deepEqual([annualIds, annualLabels], [[], []]);
  assert.equal(rows.length, 426);
  assert.equal(new Set(rows.map((r) => r.lunar[0] % 60)).size, 60);
  for (const [j, r] of rows.entries()) {
    const prev = prior.rows[j];
    assert.deepEqual(r.input, prev.input);
    assert.deepEqual(r.lunar, prev.lunar);
    for (const field of ['origin', 'reference', ...(r.lunar[3] ? ['next'] : [])]) {
      const a = prev[field][9],
        b = prev[field][5];
      assert.equal(r[field], a + b + a + b + '----');
    }
  }
});
for (const policy of ['origin-month', 'prev-month', 'split', 'next-month'])
  test('Đức · both natal stars, no annual or brightness · ' + policy, () => {
    let checked = 0;
    for (const r of rows)
      for (let h = 0; h < 12; h++) {
        const { ref, duc, thaiTue, shifted } = compareNatal(chart(r.input, h, policy));
        for (const [i, star] of duc.entries()) {
          assert.equal(star.id, ids[i]);
          assert.equal(star.name, labels[i]);
          for (const [side, code] of [
            ['main', shifted ? r.next : r.origin],
            ['origin', r.origin],
            ['reference', r.reference],
          ]) {
            assert.deepEqual(star[side], { branch: parseInt(code[i], 12), grade: null });
            assert.equal(star[side].branch, thaiTue[i === 0 ? 9 : 5][side].branch);
          }
          assert.equal(star.schoolMoved, false);
          assert.equal(star.monthMoved, false);
          assert.equal(star.schoolGradeChanged, null);
          checked++;
        }
        for (const age of [1, 2, 120]) {
          const list = flowStars(ref, ref.year + age - 1);
          assert.equal(list.length, 17);
          assert.equal(
            list.some((s) => [71, 72].includes(s.ref)),
            false,
          );
        }
      }
    assert.equal(checked, 10224);
  });
