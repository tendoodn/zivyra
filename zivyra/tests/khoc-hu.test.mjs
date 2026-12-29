import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal, flowStars } from '../src/horoscope-reference.mjs';
import frozen from './fixtures/khoc-hu.json' with { type: 'json' };
import prior from './fixtures/year-stars.json' with { type: 'json' };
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
test('Khốc Hư · pinned Python observations keep both identities and every R26 input', () => {
  assert.deepEqual(ids, [69, 70]);
  assert.deepEqual(local, ['Thiên khốc', 'Thiên hư']);
  assert.deepEqual(labels, ['Thiên Khốc', 'Thiên Hư']);
  assert.deepEqual(annualIds, ids);
  assert.deepEqual(annualLabels, ['L. Thiên Khốc', 'L. Thiên Hư']);
  const keys = (set) => set.map(({ input, lunar }) => [input, lunar]);
  assert.deepEqual(keys(rows), keys(prior.rows));
  assert.equal(rows.length, 426);
  assert.equal(new Set(rows.map((r) => r.lunar[0] % 60)).size, 60);
});
for (const policy of ['origin-month', 'prev-month', 'split', 'next-month']) {
  test('Khốc Hư · natal grades and month-policy independence · ' + policy, () => {
    const counts = [{}, {}];
    let annual = 0,
      together = 0;
    for (const r of rows)
      for (let h = 0; h < 12; h++) {
        const chartData = chart(r.input, h, policy);
        const { ref, khocHu, shifted, thaiTue } = compareNatal(chartData);
        const shift = !!r.lunar[3] && (policy === 'next-month' || (policy === 'split' && r.lunar[2] > 15));
        assert.equal(shifted, shift);
        assert.equal(ref.year, r.lunar[0]);
        assert.equal(khocHu.length, 2);
        for (const [i, star] of khocHu.entries()) {
          assert.equal(star.id, ids[i]);
          assert.equal(star.name, labels[i]);
          for (const [side, code] of [
            ['main', shift ? r.next : r.origin],
            ['origin', r.origin],
            ['reference', r.reference],
          ]) {
            assert.equal(star[side].branch, parseInt(code[i], 12));
            assert.equal(star[side].grade, code[i + 2] === '-' ? null : code[i + 2]);
          }
          assert.equal(star.monthMoved, false);
          assert.equal(star.schoolMoved, false);
          const grade = r.origin[i + 2] + r.reference[i + 2];
          counts[i][grade] = (counts[i][grade] ?? 0) + 1;
          assert.equal(star.schoolGradeChanged, grade[0] === '-' ? null : grade[0] !== grade[1]);
        }
        // Thiên Hư co-locates with Tuế Phá but is not its identifier.
        assert.equal(khocHu[1].origin.branch, thaiTue[6].origin.branch);
        if (khocHu[0].main.branch === khocHu[1].main.branch) together++;
        if (policy !== 'origin-month') continue;
        assert.equal(new Set(r.annual).size, 12);
        const initial = JSON.stringify(ref);
        for (let age = 1; age <= 120; age++) {
          const list = flowStars(ref, ref.year + age - 1);
          assert.equal(list.length, 17);
          const pair = list.filter((s) => s.ref === 69 || s.ref === 70);
          assert.equal(pair.length, 2);
          for (const [index, id] of ids.entries()) {
            const observed = pair.find((s) => s.ref === id);
            assert.equal(observed.name, labels[index]);
            assert.equal(observed.branch, parseInt(r.annual[(age - 1) % 12][index], 12));
            assert.ok(!('grade' in observed));
            annual++;
          }
        }
        assert.equal(JSON.stringify(ref), initial);
      }
    assert.equal(together, 840);
    assert.deepEqual(counts, [
      { '-H': 1440, '-Đ': 912, ĐH: 1920, ĐĐ: 840 },
      { '-H': 2016, '-Đ': 624, ĐH: 1632, ĐĐ: 840 },
    ]);
    assert.equal(annual, policy === 'origin-month' ? 1226880 : 0);
  });
}
