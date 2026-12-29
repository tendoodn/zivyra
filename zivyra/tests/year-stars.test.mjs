import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal, flowStars } from '../src/horoscope-reference.mjs';
import frozen from './fixtures/year-stars.json' with { type: 'json' };
import prior from './fixtures/life-cycle.json' with { type: 'json' };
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
test('Six natal identities and exactly three distinct annual identities', () => {
  assert.deepEqual(ids, [98, 78, 79, 80, 104, 105]);
  assert.deepEqual(labels, 'Thiên Mã|Đào Hoa|Hồng Loan|Thiên Hỷ|Kiếp Sát|Hoa Cái'.split('|'));
  assert.deepEqual(
    local.map((n) => n.toLowerCase()),
    labels.map((n) => n.toLowerCase()),
  );
  assert.deepEqual(annualIds, [98, 78, 79]);
  assert.deepEqual(
    annualLabels,
    labels.slice(0, 3).map((n) => 'L. ' + n),
  );
  const keys = (a) => a.map((r) => [r.input, r.lunar]);
  assert.deepEqual(keys(rows), keys(prior.rows));
});
for (const policy of ['origin-month', 'prev-month', 'split', 'next-month']) {
  test('Natal and annual year stars · two pinned sources and 5,112 instants · ' + policy, () => {
    let checked = 0,
      shared = 0,
      missing = 0,
      annual = 0;
    for (const r of rows)
      for (let h = 0; h < 12; h++) {
        const c = chart(r.input, h, policy);
        const { yearStars, ref, shifted } = compareNatal(c);
        const shift = !!r.lunar[3] && (policy === 'next-month' || (policy === 'split' && r.lunar[2] > 15));
        assert.equal(shifted, shift);
        assert.deepEqual(
          yearStars.map((s) => s.id),
          ids,
        );
        for (const [i, s] of yearStars.entries()) {
          assert.equal(s.name.toLowerCase(), local[i].toLowerCase());
          for (const [side, code] of [
            ['main', shift ? r.next : r.origin],
            ['origin', r.origin],
            ['reference', r.reference],
          ]) {
            assert.equal(s[side].branch, parseInt(code[i], 12));
            assert.equal(s[side].grade, code[6 + i] === '-' ? null : code[6 + i]);
          }
          assert.ok(!s.monthMoved && !s.schoolMoved);
          assert.equal(s.schoolGradeChanged, r.origin[6 + i] === '-' ? null : false);
          if (s.id === 98) s.origin.grade ? shared++ : missing++;
          checked++;
        }
        if (policy !== 'origin-month') continue;
        const baseline = JSON.stringify(ref);
        assert.deepEqual(
          r.annual.map(([t]) => t - ref.year + 1),
          [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 120],
        );
        for (const [target, code] of r.annual) {
          const flow = flowStars(ref, target);
          assert.equal(flow.length, 17);
          const subset = flow.filter((s) => ids.includes(s.ref));
          assert.deepEqual(
            subset.map((s) => s.ref),
            annualIds,
          );
          subset.forEach((s, i) => {
            assert.equal(s.branch, parseInt(code[i], 12));
            assert.equal(s.name, yearStars[i].name);
            assert.ok(!('grade' in s));
            annual++;
          });
        }
        assert.equal(JSON.stringify(ref), baseline);
      }
    assert.deepEqual(
      [checked, shared, missing, annual],
      [30672, 2640, 2472, policy === 'origin-month' ? 214704 : 0],
    );
  });
}
