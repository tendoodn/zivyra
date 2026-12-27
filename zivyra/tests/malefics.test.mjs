import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal } from '../src/horoscope-reference.mjs';
import { chapters } from '../src/interpretation.mjs';
import { lookup } from '../src/knowledge.mjs';
import data from './fixtures/malefics.json' with { type: 'json' };
import prior from './fixtures/minors.json' with { type: 'json' };
import original from './fixtures/vn.json' with { type: 'json' };

const { ids, rows } = data;
const dateKey = (r) => r.input.slice(0, 3).join();
const decode = (code, i) => ({ branch: parseInt(code[i], 12), grade: code[i + 6] });
test('six stars cover every R18 date, both genders, 60 lunar years and 28 older frozen boards', () => {
  assert.deepEqual(ids, [53, 54, 52, 51, 56, 55]);
  const dates = new Set(prior.rows.map(dateKey));
  assert.equal(dates.size, 213);
  assert.equal(rows.length, 426);
  for (const g of [1, -1]) {
    const sample = rows.filter((r) => r.input[3] === g);
    assert.deepEqual(new Set(sample.map(dateKey)), dates);
    assert.equal(new Set(sample.map((r) => r.lunar[0] % 60)).size, 60);
    assert.equal(sample.filter((r) => r.next).length, 117);
    for (const r of sample) {
      assert.deepEqual(prior.rows.find((x) => dateKey(x) === dateKey(r)).lunar, r.lunar);
      assert.equal(Boolean(r.next), Boolean(r.lunar[3]));
      for (const series of [r.origin, r.reference, ...(r.next ? [r.next] : [])]) {
        assert.equal(series.length, 12);
        for (const code of series) assert.match(code, /^[0-9AB]{6}[ĐH]{6}$/);
      }
    }
  }
  for (const {
    input: [y, m, d, h, g, policy],
    positions,
    brightness,
  } of original) {
    const row = rows.find((r) => r.input.join() === [y, m, d, g].join());
    const selected = policy === 'split' && row.lunar[2] >= 16 && row.next ? row.next : row.origin;
    ids.forEach((id, i) =>
      assert.deepEqual(decode(selected[h], i), { branch: positions[id - 1], grade: brightness[id - 1] }),
    );
  }
});

for (const gender of [1, -1])
  for (const parity of [0, 1]) {
    const genderForChart = gender === 1 ? 'male' : 'female';
    test('six stars, 12 hours and four policies · ' + genderForChart + (parity ? ' Âm' : ' Dương'), () => {
      const seen = new Set();
      let disagreements = 0,
        gradeDifferences = 0;
      for (const {
        input: [year, month, day, g],
        lunar: [ly, lm, ld, leap],
        origin,
        reference,
        next,
      } of rows) {
        if (g !== gender || ly % 2 !== parity) continue;
        for (let h = 0; h < 12; h++) {
          const a = origin[h],
            b = reference[h];
          for (const leapPolicy of ['origin-month', 'prev-month', 'split', 'next-month']) {
            const shifted = !!leap && (leapPolicy === 'next-month' || (leapPolicy === 'split' && ld >= 16));
            const selected = shifted ? next[h] : a;
            const chart = generateChart({
              year,
              month,
              day,
              clockHour: h * 2,
              clockMinute: 0,
              genderForChart,
              calendar: 'solar',
              profile: 'vn',
              unknownTime: false,
              trueSolar: false,
              utcOffsetMinutes: 420,
              lateZi: 'next-day',
              leapPolicy,
            });
            assert.equal(chart.normalized.effective.month, lm + Number(shifted));
            const result = compareNatal(chart);
            assert.equal(result.shifted, shifted);
            assert.deepEqual(
              result.malefics.map((x) => x.id),
              ids,
            );
            for (const [i, star] of result.malefics.entries()) {
              assert.deepEqual(star.main, decode(selected, i));
              assert.deepEqual(star.origin, decode(a, i));
              assert.deepEqual(star.reference, decode(b, i));
              assert.equal(star.monthMoved, a[i] !== selected[i]);
              assert.equal(star.schoolMoved, a[i] !== b[i]);
              assert.equal(star.schoolGradeChanged, a[i + 6] !== b[i + 6]);
              if (leapPolicy === 'origin-month') {
                assert.equal(star.schoolMoved, i >= 4 && (ly - 4) % 4 === 1);
                disagreements += Number(star.schoolMoved);
                gradeDifferences += Number(star.schoolGradeChanged);
              }
            }
            if (leapPolicy !== 'origin-month' && !(shifted && leapPolicy === 'next-month')) continue;
            const reading = chapters(chart);
            for (const [i, j] of [
              [0, 1],
              [4, 5],
              [2, 3],
            ]) {
              const kind = i === 2 ? 'Giáp cung' : 'Đồng cung';
              const x = decode(selected, i).branch,
                y = decode(selected, j).branch;
              const expected = i === 2 ? [(y + 1) % 12] : x === y ? [x] : [];
              if (i === 2) assert.equal(x, (y + 2) % 12);
              const actual = reading.flatMap((r, k) =>
                r.groups.some(
                  (group) =>
                    group.kind === kind && group.members.map((m) => m.ref).join() === [ids[i], ids[j]].join(),
                )
                  ? [k]
                  : [],
              );
              assert.deepEqual(actual, expected);
              if (actual.length) seen.add(i);
            }
          }
        }
      }
      assert.deepEqual(seen, new Set(parity ? [0, 2] : [0, 2, 4]));
      assert.equal(disagreements, parity ? 1224 : 0);
      assert.equal(gradeDifferences, parity ? 1020 : 0);
    });
  }
test('Vietnamese lookup distinguishes flanking and same-palace pairs', () => {
  for (const [name, kind, partner] of [
    ['dia khong', 'Đồng cung', 'Địa Kiếp'],
    ['hoa tinh', 'Đồng cung', 'Linh Tinh'],
    ['kinh duong', 'Giáp cung', 'Đà La'],
  ]) {
    assert.ok(lookup(name, kind).some((x) => x.name.includes(partner)));
  }
  assert.equal(lookup('kinh duong', 'Đồng cung').length, 0);
});
