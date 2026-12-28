import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal } from '../src/horoscope-reference.mjs';
import frozen from './fixtures/life-cycle.json' with { type: 'json' };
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
const { rows, ids, local, labels } = frozen;
const groups = ['', '', 'Thủy nhị cục', 'Mộc tam cục', 'Kim tứ cục', 'Thổ ngũ cục', 'Hỏa lục cục'];
test('Tràng Sinh · pinned exports preserve source names, dates, genders and branches', () => {
  assert.deepEqual(ids, [39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]);
  assert.deepEqual(
    labels,
    'Trường Sinh|Mộc Dục|Quan Đới|Lâm Quan|Đế Vượng|Suy|Bệnh|Tử|Mộ|Tuyệt|Thai|Dưỡng'.split('|'),
  );
  assert.deepEqual(
    local,
    'Tràng sinh|Mộc dục|Quan đới|Lâm quan|Đế vượng|Suy|Bệnh|Tử|Mộ|Tuyệt|Thai|Dưỡng'.split('|'),
  );
  const keys = (data) => data.map(({ input, lunar }) => [input, lunar]);
  assert.deepEqual(keys(rows), keys(prior.rows));
  assert.equal(rows.length, 426);
  assert.equal(new Set(rows.map((r) => r.lunar[0] % 60)).size, 60);
});
for (const policy of ['origin-month', 'prev-month', 'split', 'next-month']) {
  test('Tràng Sinh · 5,112 hours and all 3 columns · ' + policy, () => {
    const count = [0, 0, 0, 0];
    for (const r of rows)
      for (let h = 0; h < 12; h++) {
        const c = chart(r.input, h, policy);
        const result = compareNatal(c);
        const { life, majors, rows: axes, ref } = result;
        const shift = !!r.lunar[3] && (policy === 'next-month' || (policy === 'split' && r.lunar[2] > 15));
        assert.equal(result.shifted, shift);
        const main = (shift ? r.next : r.origin)[h];
        for (const [side, code] of [
          ['origin', r.origin[h]],
          ['reference', r.reference[h]],
          ['main', main],
        ]) {
          assert.match(code, /^[0-9AB][2-6][0-9AB]{12}$/);
          assert.equal(axes[0][side], parseInt(code[0], 12));
          assert.equal(majors[side].cuc, groups[code[1]]);
          assert.equal(life.length, 12);
          for (const [i, s] of life.entries()) {
            assert.equal(s.id, ids[i]);
            assert.equal(s.name.toLowerCase(), local[i].toLowerCase());
            assert.equal(s[side].branch, parseInt(code[2 + i], 12));
            assert.equal(s[side].grade, null);
            assert.equal(s.schoolMoved, i >= 10);
            assert.equal(s.monthMoved, main[2 + i] !== r.origin[h][2 + i]);
            assert.equal(s.schoolGradeChanged, null);
          }
          assert.equal(life[10][side].branch, axes[2][side]);
          assert.equal(life[11][side].branch, axes[3][side]);
        }
        assert.equal(ref.thai, life[10].reference.branch);
        assert.equal(ref.duong, life[11].reference.branch);
        count[0] += Number(axes[0].monthChanged);
        count[1] += Number(majors.main.cuc !== majors.origin.cuc);
        count[2] += Number(life[0].monthMoved);
        count[3] += life.filter((s) => s.monthMoved).length;
      }
    assert.deepEqual(
      count,
      policy === 'next-month'
        ? [2808, 1404, 1262, 15144]
        : policy === 'split'
          ? [1464, 732, 658, 7896]
          : [0, 0, 0, 0],
    );
  });
}
