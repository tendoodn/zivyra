import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal } from '../src/horoscope-reference.mjs';
import { publishedDates } from './fixtures/published.mjs';
import { chapters } from '../src/interpretation.mjs';
import { flanks, lookup } from '../src/knowledge.mjs';
import fixtures from './fixtures/minors.json' with { type: 'json' };
import originals from './fixtures/vn.json' with { type: 'json' };
import majors from './fixtures/majors.json' with { type: 'json' };

const { ids, rows } = fixtures;
const branches = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ');
const policies = ['origin-month', 'prev-month', 'split', 'next-month'];
function decode(series, h) {
  const code = series[h];
  assert.match(code, /^[0-9AB]{14}[ĐH]{2}$/);
  return ids.map((id, i) => ({
    branch: parseInt(code[i], 12),
    grade: id === 57 ? code[14] : id === 58 ? code[15] : null,
  }));
}
test('frozen Python vectors cover R17, published month 12, and all 12 hours', () => {
  const inputSet = new Set(majors.map(({ input: [y, m, d, , g] }) => [y, m, d, g].join()));
  for (const { solar, lunar } of publishedDates.filter((x) => x.lunar.month === 12)) {
    const input = [solar.year, solar.month, solar.day, lunar.day === 1 ? 1 : -1].join();
    inputSet.add(input);
    assert.deepEqual(rows.find((r) => r.input.join() === input).lunar, [lunar.year, 12, lunar.day, 0]);
  }
  assert.equal(rows.length, 215);
  assert.deepEqual(new Set(rows.map((r) => r.input.join())), inputSet);
  assert.equal(new Set(rows.map((r) => r.lunar[1])).size, 12);
  assert.equal(rows.filter((x) => x.next).length, 119);
  for (const row of rows) {
    assert.equal(row.origin.length, 12);
    assert.equal(row.reference.length, 12);
    assert.equal(row.next?.length, row.lunar[3] ? 12 : undefined);
  }
  for (const {
    input: [y, m, d, h, g, policy],
    positions,
    brightness,
  } of originals) {
    const row = rows.find((r) => r.input.join() === [y, m, d, g].join());
    const series = policy === 'split' ? row.next : row.origin;
    assert.deepEqual(
      decode(series, h),
      ids.map((id) => ({
        branch: positions[id - 1],
        grade: brightness[id - 1] === '-' ? null : brightness[id - 1],
      })),
    );
  }
});

for (const [h, branch] of branches.entries())
  test('14 minor stars from two Python programs · ' + branch, () => {
    for (const {
      input: [year, month, day, gender],
      lunar: [ly, lm, ld, leap],
      origin,
      reference,
      next,
    } of rows) {
      const base = decode(origin, h),
        other = decode(reference, h);
      for (const leapPolicy of policies) {
        const shifted = Boolean(
          leap && (leapPolicy === 'next-month' || (leapPolicy === 'split' && ld >= 16)),
        );
        const selected = shifted ? decode(next, h) : base;
        const chart = generateChart({
          year,
          month,
          day,
          clockHour: h * 2,
          clockMinute: 0,
          genderForChart: gender === 1 ? 'male' : 'female',
          calendar: 'solar',
          profile: 'vn',
          unknownTime: false,
          trueSolar: false,
          utcOffsetMinutes: 420,
          lateZi: 'next-day',
          leapPolicy,
        });
        assert.deepEqual(chart.normalized.lunar, {
          year: ly,
          month: lm,
          day: ld,
          leapMonth: Boolean(leap),
        });
        assert.equal(chart.normalized.branch, h);
        assert.equal(chart.normalized.effective.month, lm + Number(shifted));
        const result = compareNatal(chart);
        if (leapPolicy === 'origin-month' || (leapPolicy === 'next-month' && shifted)) {
          const reading = chapters(chart);
          for (const [a, b, text] of flanks) {
            if (a === 52) continue; // Kình Đà covered by malefics.test.mjs
            const x = selected[ids.indexOf(a)].branch,
              y = selected[ids.indexOf(b)].branch;
            // Independent directed distance on the two frozen branches.
            const gap = (y - x + 12) % 12;
            const expected = gap === 2 ? [(x + 1) % 12] : gap === 10 ? [(y + 1) % 12] : [];
            assert.deepEqual(
              reading.flatMap((r, i) => (r.lines.includes(text) ? [i] : [])),
              expected,
            );
            assert.deepEqual(
              reading.flatMap((r, i) =>
                r.groups.some(
                  (g) => g.kind === 'Giáp cung' && g.members[0].ref === a && g.members[1].ref === b,
                )
                  ? [i]
                  : [],
              ),
              expected,
            );
          }
        }
        assert.equal(result.shifted, shifted);
        assert.deepEqual(
          result.minors.map((x) => x.id),
          ids,
        );
        for (const [i, r] of result.minors.entries()) {
          assert.deepEqual(r.main, selected[i]);
          assert.deepEqual(r.origin, base[i]);
          assert.deepEqual(r.reference, other[i]);
          assert.equal(r.schoolMoved, base[i].branch !== other[i].branch);
          assert.equal(r.monthMoved, selected[i].branch !== base[i].branch);
          assert.equal(
            r.schoolGradeChanged,
            base[i].grade === null ? null : base[i].grade !== other[i].grade,
          );
        }
      }
    }
  });

test('seven flanking pairs in the glossary, never two stars on the same side', () => {
  assert.equal(lookup('', 'Giáp cung').length, 7);
  assert.equal(lookup('ta phu', 'Giáp cung').length, 1);
  assert.equal(lookup('van khuc', 'Giáp cung').length, 1);
  assert.deepEqual(
    flanks.map(([a, b]) => [a, b]),
    [
      [61, 62],
      [57, 58],
      [59, 60],
      [63, 64],
      [65, 66],
      [52, 51],
      [67, 68],
    ],
  );
});

test('Canh has two distinct branch pairs, only Đinh Mậu Nhâm swap Khôi and Việt', () => {
  const counts = { same: 0, swapped: 0, different: 0 };
  for (const {
    input: [year, month, day, g],
    lunar: [ly],
    origin,
    reference,
  } of rows) {
    const pair = (code) => [59, 60].map((id) => code[ids.indexOf(id)]).join('');
    const a = pair(origin[0]),
      b = pair(reference[0]);
    const expected = a === b ? 'same' : a === b[1] + b[0] ? 'swapped' : 'different';
    if (expected === 'different') {
      assert.equal((ly - 4) % 10, 6);
      assert.deepEqual([a, b], ['71', '62']);
    }
    const chart = generateChart({
      year,
      month,
      day,
      clockHour: 0,
      clockMinute: 0,
      genderForChart: g === 1 ? 'male' : 'female',
      calendar: 'solar',
      profile: 'vn',
      unknownTime: false,
      trueSolar: false,
      utcOffsetMinutes: 420,
      lateZi: 'next-day',
      leapPolicy: 'origin-month',
    });
    assert.equal(compareNatal(chart).khoiViet, expected);
    counts[expected] += 12;
  }
  assert.deepEqual(counts, { same: 1500, swapped: 840, different: 240 });
});
test('Thai Phụ and Phong Cáo flank Văn Khúc at distance two for each hour',()=>{
  for(const r of rows)for(const series of [r.origin,r.reference,r.next].filter(Boolean))
    series.forEach((s,h)=>{
      assert.equal(parseInt(s[3],12),(4+h)%12);
      assert.equal(parseInt(s[12],12),(6+h)%12);
      assert.equal(parseInt(s[13],12),(2+h)%12);
    });
});
test('Tam Thai and Bát Tọa count from Tả and Hữu using lunar day across leap policies',()=>{
  for(const r of rows)for(const series of [r.origin,r.reference,r.next].filter(Boolean))
    for(const s of series){
      const n=i=>parseInt(s[i],12);
      assert.equal(n(8),(n(0)+r.lunar[2]-1)%12);
      assert.equal(n(9),(n(1)+37-r.lunar[2])%12);
    }
});
test('Ân Quang and Thiên Quý mirror across Sửu and Mùi, including lunar day one',()=>{
  for(const r of rows)for(const series of [r.origin,r.reference,r.next].filter(Boolean))
    for(const s of series){
      const n=i=>parseInt(s[i],12), delta=r.lunar[2]-2;
      assert.equal(n(10),(n(2)+delta+12)%12);
      assert.equal(n(11),(n(3)-delta+36)%12);
      assert.equal((n(10)+n(11))%12,2);
    }
});
