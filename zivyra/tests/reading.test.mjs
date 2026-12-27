import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters, period } from '../src/interpretation.mjs';
import { meaning, lookup, pairs, trines } from '../src/knowledge.mjs';
const b = {
  profile: 'vn',
  calendar: 'solar',
  year: 2007,
  month: 2,
  day: 17,
  clockHour: 12,
  clockMinute: 0,
  unknownTime: false,
  genderForChart: 'male',
  utcOffsetMinutes: 420,
  trueSolar: false,
  lateZi: 'next-day',
  leapPolicy: 'split',
};
test('local reading remains separate, source-labelled and profile-specific', () => {
  const c = generateChart(b),
    before = structuredClone(c),
    rows = chapters(c);
  assert.equal(new Set(rows.map((r) => r.topic)).size, 12);
  assert.ok(rows.every((r) => r.source.includes('ZIVYRA') && r.lines.length && r.trine.length === 2));
  assert.equal(rows.flatMap((r) => r.lines).filter((s) => s.includes(' Hóa ')).length, 4);
  assert.equal(period(c, 1).decadeTopic, null);
  assert.ok(period(c, 22).minorTopic);
  assert.deepEqual(c, before);
  assert.equal(chapters(generateChart({ ...b, profile: 'iztro' })), null);
  for (let i = 1; i <= 14; i++) assert.ok(meaning(i));
  assert.match(meaning(109), /^Bác Sĩ /);
  assert.equal(meaning(110), null);
});

import samples from './fixtures/vn.json' with { type: 'json' };
import { names } from '../src/vn-tables.mjs';
test('offline glossary covers the 105 actual stars and four distinct markers', () => {
  assert.deepEqual(
    lookup().map((e) => e.name),
    names.slice(1),
  );
  assert.deepEqual(
    ['Chính tinh', 'Phụ tinh', 'Tứ hóa'].map((k) => lookup('', k).length),
    [14, 91, 4],
  );
  for (const entry of lookup()) assert.ok(entry.text.startsWith(entry.name + ' '));
  assert.deepEqual(
    lookup('  QUAN   phu ').map((e) => e.ref),
    [19, 38],
  );
  assert.deepEqual(
    lookup('Quan Phủ'.normalize('NFD')).map((e) => e.ref),
    [38],
  );
  assert.deepEqual(
    lookup('dia khong').map((e) => e.ref),
    [53],
  );
  assert.deepEqual(
    lookup('hoa', 'Tứ hóa').map((e) => e.ref),
    [92, 93, 94, 95],
  );
  assert.deepEqual(lookup('<b>'), []);
});
test('32 same-palace prompts are conditional on both frozen Python positions', () => {
  const seen = new Set();
  for (const {
    input: [year, month, day, h, g, leapPolicy],
    positions,
  } of samples) {
    const c = generateChart({
      ...b,
      year,
      month,
      day,
      clockHour: h * 2,
      genderForChart: g === 1 ? 'male' : 'female',
      leapPolicy,
    });
    const reading = chapters(c);
    for (const [a, z, text] of pairs) {
      const simultaneous = positions[a - 1] === positions[z - 1];
      if (simultaneous) seen.add(text);
      assert.deepEqual(
        reading.map((r, i) => (r.lines.includes(text) ? i : null)).filter((i) => i !== null),
        simultaneous ? [positions[a - 1]] : [],
      );
    }
  }
  assert.equal(seen.size, 32);
});

test('every observed pair of majors has one prompt and glossary entry', () => {
  const observed = new Set();
  for (const { positions } of samples)
    for (let a = 1; a <= 14; a++)
      for (let b = a + 1; b <= 14; b++)
        if (positions[a - 1] === positions[b - 1]) observed.add([a, b].join());
  const majors = pairs.filter(([a, b]) => a <= 14 && b <= 14);
  assert.equal(majors.length, 24);
  assert.deepEqual(new Set(majors.map(([a, b]) => [a, b].join())), observed);
  for (const [a, b, text] of pairs)
    assert.ok(lookup(names[a], 'Đồng cung').some((r) => r.name.includes(names[b]) && r.text === text));
  assert.equal(lookup('tu vi', 'Đồng cung').length, 5);
  assert.equal(lookup('tu vi', 'Tam hợp').length, 1);
  assert.equal(lookup('thien co', 'Tam hợp').length, 1);
  assert.deepEqual(
    lookup('', 'Tam hợp').map((x) => x.text),
    trines.map((t) => t[1]),
  );
});

test('seven trine rules use the actual frozen branches, never borrowed or opposing stars', () => {
  const counts = trines.map(() => 0);
  for (const {
    input: [year, month, day, h, g, leapPolicy],
    positions,
  } of samples) {
    const c = generateChart({
      ...b,
      year,
      month,
      day,
      clockHour: h * 2,
      genderForChart: g === 1 ? 'male' : 'female',
      leapPolicy,
    });
    const reading = chapters(c);
    for (const [index, chapter] of reading.entries()) {
      const expectedPairs = pairs.filter(
        ([a, b]) => positions[a - 1] === index && positions[b - 1] === index,
      );
      const expectedTrines = trines.filter(([refs]) =>
        refs.every((id) => positions[id - 1] % 4 === index % 4),
      );
      assert.equal(
        chapter.groups.filter((g) => ['Đồng cung', 'Tam hợp'].includes(g.kind)).length,
        expectedPairs.length + expectedTrines.length,
      );
      for (const group of chapter.groups)
        for (const member of group.members) {
          assert.equal(member.branch, positions[member.ref - 1]);
          assert.equal(member.name, names[member.ref]);
          if (group.kind === 'Đồng cung') assert.equal(member.branch, index);
          else if (group.kind === 'Tam hợp') assert.equal(member.branch % 4, index % 4);
          else if (group.kind === 'Xung chiếu') {
            assert.deepEqual(new Set(group.members.map((m) => m.branch)), new Set([index, (index + 6) % 12]));
          } else {
            assert.equal(group.kind, 'Giáp cung');
            assert.ok([(index + 1) % 12, (index + 11) % 12].includes(member.branch));
          }
        }
    }
    for (const [j, [refs, text]] of trines.entries()) {
      const expected = Array.from({ length: 12 }, (_, i) => i).filter((i) =>
        refs.every((ref) => positions[ref - 1] % 4 === i % 4),
      );
      counts[j] += expected.length;
      assert.deepEqual(
        reading.flatMap((r, i) => (r.lines.includes(text) ? [i] : [])),
        expected,
      );
    }
  }
  assert.deepEqual(counts, [84, 39, 45, 84, 84, 84, 84]);
});
