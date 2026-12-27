import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { compareNatal, flowStars } from '../src/horoscope-reference.mjs';
import { lookup } from '../src/knowledge.mjs';
import { chapters } from '../src/interpretation.mjs';
import frozen from './fixtures/thai-tue.json' with { type: 'json' };
import prior from './fixtures/wealth.json' with { type: 'json' };
import old from './fixtures/vn.json' with { type: 'json' };
const { rows, ids, labels, annualIds } = frozen;
const ring = ids.slice(0, -1);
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
const read = (code, i) => ({
  branch: parseInt(code[i], 12),
  grade: code[13 + i] === '-' ? null : code[13 + i],
});
test('Thái Tuế sources preserve twelve identities, Tử Phù spelling and separate Quan Phủ control', () => {
  assert.deepEqual(ids, [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 38]);
  assert.deepEqual(
    labels,
    'Thái Tuế|Thiếu Dương|Tang Môn|Thiếu Âm|Quan Phù|Tử Phủ|Tuế Phá|Long Đức|Bạch Hổ|Phúc Đức|Điếu Khách|Trực Phù|Quan Phủ'.split(
      '|',
    ),
  );
  assert.deepEqual(
    rows.map((r) => [r.input, r.lunar]),
    prior.rows.map((r) => [r.input, r.lunar]),
  );
  assert.equal(rows.length, 426);
  for (const [i, r] of rows.entries()) {
    assert.equal(!!r.next, !!r.lunar[3]);
    for (const key of ['origin', 'reference', ...(r.next ? ['next'] : [])]) {
      const v = r[key];
      assert.match(v, /^[0-9AB]{13}[ĐHMVB-]{13}$/);
      assert.equal(new Set(v.slice(0, 12)).size, 12);
      for (let j = 0; j < 12; j++) assert.equal(read(v, j).branch, (r.lunar[0] - 4 + j) % 12);
      assert.equal(v[4], prior.rows[i][key][13]);
      assert.equal(v[12], prior.rows[i][key][12]);
    }
  }
  for (const {
    input: [y, m, d, , g, p],
    positions,
    brightness,
  } of old) {
    const r = rows.find((x) => x.input.join() === [y, m, d, g].join());
    const v = p === 'split' && r.lunar[2] > 15 && r.next ? r.next : r.origin;
    ids.forEach((id, i) =>
      assert.deepEqual(read(v, i), {
        branch: positions[id - 1],
        grade: brightness[id - 1] === '-' ? null : brightness[id - 1],
      }),
    );
  }
});
for (const g of [1, -1])
  for (const parity of [0, 1]) {
    test('Thái Tuế Python vs JS · ' + (parity ? 'Âm' : 'Dương') + (g === 1 ? ' nam' : ' nữ'), () => {
      const cases = rows.filter((r) => r.input[3] === g && r.lunar[0] % 2 === parity);
      assert.equal(new Set(cases.map((r) => r.lunar[0] % 60)).size, 30);
      for (const r of cases) {
        const [year, m, day, l] = r.lunar;
        for (let h = 0; h < 12; h++)
          for (const policy of ['origin-month', 'prev-month', 'split', 'next-month']) {
            const c = chart(r.input, h, policy),
              { thaiTue, wealth, ref, shifted } = compareNatal(c);
            const shift = !!l && (policy === 'next-month' || (policy === 'split' && day >= 16));
            assert.equal(shifted, shift);
            assert.deepEqual(c.normalized.lunar, { year, month: m, day, leapMonth: !!l });
            assert.equal(c.normalized.effective.month, shift ? (m % 12) + 1 : m);
            assert.equal(c.normalized.branch, h);
            assert.deepEqual(
              thaiTue.map((s) => s.id),
              ring,
            );
            assert.equal(wealth.control, thaiTue[4]);
            const all = [...thaiTue, wealth.stars.at(-1)];
            for (const [i, s] of all.entries()) {
              assert.equal(s.id, ids[i]);
              assert.equal(s.name, s.id === 20 ? 'Tử Phù' : labels[i]);
              assert.deepEqual(s.origin, read(r.origin, i));
              assert.deepEqual(s.reference, read(r.reference, i));
              assert.deepEqual(s.main, read(shift ? r.next : r.origin, i));
              assert.equal(s.schoolGradeChanged, null);
              assert.equal(s.schoolMoved, false);
              assert.equal(s.monthMoved, false);
            }
            if (policy === 'origin-month') {
              for (const [target, ...pos] of r.annual) {
                const flows = flowStars(ref, target).filter((x) => ring.includes(x.ref));
                assert.deepEqual(
                  flows.map((f) => f.ref),
                  annualIds,
                );
                assert.deepEqual(
                  flows.map((f) => f.branch),
                  pos,
                );
                assert.deepEqual(
                  ring.map((id) => ref.positions[id]),
                  ring.map((_, i) => read(r.reference, i).branch),
                );
              }
            }
          }
      }
    });
  }
test('Thái Tuế glossary separates similarly named stars and records the second spelling', () => {
  const kind = 'Vòng Thái Tuế';
  assert.deepEqual(
    lookup('', kind).map((x) => x.ref),
    ring,
  );
  assert.deepEqual(
    lookup('quan phu', kind).map((x) => x.ref),
    [19],
  );
  assert.deepEqual(lookup('Quan Phủ', kind), []);
  assert.deepEqual(
    lookup('Tử Phủ', kind).map((x) => x.ref),
    [20],
  );
  assert.match(lookup('Tử Phù', kind)[0].text, /horoscope.*Tử Phủ/);
  assert.deepEqual(annualIds, [15, 17, 23]);
});
test('four natal trines use frozen members, no substitution by an annual star or the other Quan', () => {
  for (const r of rows.filter((_, i) => i % 2 === 0)) {
    const c = chart(r.input, 0, 'origin-month');
    const original = chapters(c);
    for (const ids of [
      [15, 19, 23],
      [16, 20, 24],
      [17, 21, 25],
      [18, 22, 26],
    ]) {
      const seen = original.flatMap((ch, i) =>
        ch.groups.some((g) => g.kind === 'Tam hợp' && g.members.map((s) => s.ref).join() === ids.join())
          ? [i]
          : [],
      );
      assert.deepEqual(
        seen,
        ids.map((id) => read(r.origin, id - 15).branch).sort((a, b) => a - b),
      );
    }
    for (const p of c.palaces) p.stars = p.stars.filter((s) => s.ref !== 19);
    assert.ok(chapters(c).every((ch) => !ch.groups.some((g) => g.members.some((s) => s.ref === 19))));
  }
});
