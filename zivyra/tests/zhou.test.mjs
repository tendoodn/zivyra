import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { passage, selectedPassages } from '../web/zhou.mjs';
import { cast, zhouNames } from '../web/oracle.mjs';
const records = readFileSync(new URL('../evidence/r25/zhou.csv', import.meta.url), 'utf8')
  .trim()
  .split('\n')
  .slice(2)
  .map((line) => line.split(','));
const signs = { 乾: '999', 坤: '666', 兌: '996', 離: '969', 震: '966', 坎: '696', 艮: '669', 巽: '699' };
test('Received text · pinned 64 judgments, 64 Great Images, 384 bottom-up lines and two uses', () => {
  const raw = readFileSync(new URL('../src/zhou-lines.json', import.meta.url));
  assert.equal(
    createHash('sha256').update(raw).digest('hex'),
    '6c794d6ee0b29f1016d493b7d2bca334f14e1e74cd0a8497bcf4a7a7a4e76302',
  );
  const chapters = JSON.parse(raw);
  assert.equal(chapters.length, 64);
  assert.equal(records.length, 64);
  const notes = new Set();
  for (const [id, name, lower, upper] of records) {
    const chapter = chapters[id - 1];
    assert.equal(name, chapter.name);
    assert.equal(name, zhouNames[id - 1]);
    const statement = passage(+id, 0);
    assert.equal(statement.quote, chapter.statement);
    assert.equal(statement.image, chapter.image);
    assert.equal(chapter.lines.length, +id <= 2 ? 7 : 6);
    const chars = signs[lower] + signs[upper];
    for (let n = 0; n <= chapter.lines.length; n++) {
      const p = passage(+id, n);
      assert.doesNotMatch(p.quote + (p.image || ''), /[a-zA-Z0-9<>]|一作/);
      if (p.note) notes.add(p.note);
      assert.equal(!!p.note, [1, 2, 6, 44, 46, 48, 53, 57].includes(+id));
      if (n === 0) continue;
      assert.equal(p.image, null);
      assert.equal(p.quote, chapter.lines[n - 1]);
      if (n === 7) continue;
      const sign = chars[n - 1] === '9' ? '九' : '六';
      const rank = '初二三四五上'[n - 1];
      assert.equal(p.quote.slice(0, 2), [1, 6].includes(n) ? rank + sign : sign + rank);
      assert.ok(p.title.includes(sign === '九' ? 'Cửu' : 'Lục'));
    }
  }
  assert.equal(notes.size, 58);
  assert.equal(passage(1, 7).title, 'Dụng Cửu');
  assert.equal(passage(2, 7).title, 'Dụng Lục');
  assert.throws(() => passage(3, 7), RangeError);
});
test('Priority images · example words are preserved without editorial variants', () => {
  for (const [id, n, word] of [
    [46, 5, '升階'],
    [48, 0, '羸其瓶'],
    [53, 2, '鴻漸于磐'],
    [57, 5, '先庚三日'],
    [44, 3, '其行次且'],
    [6, 1, '不永所事'],
    [46, 4, '王用享于岐山'],
  ]) {
    assert.ok(passage(id, n).quote.includes(word));
  }
  assert.ok(passage(46, 0).image.includes('地中生木'));
  assert.ok(passage(57, 0).image.includes('隨風'));
});
test('All 4096 casts point at the right primary text, secondary text and figure', () => {
  const counts = Array(7).fill(0);
  for (let code = 0; code < 4096; code++) {
    const v = Array.from({ length: 6 }, (_, i) => 6 + ((code >> (2 * i)) & 3));
    const data = cast(v),
      active = [],
      still = [];
    v.forEach((x, i) => ([6, 9].includes(x) ? active : still).push(i + 1));
    const size = active.length;
    counts[size]++;
    const start = data.main.id,
      finish = data.next?.id;
    const expect = [
      [[start, 0]],
      [[start, active[0]]],
      [
        [start, Math.max(...active)],
        [start, Math.min(...active)],
      ],
      [
        [start, 0],
        [finish, 0],
      ],
      [
        [finish, Math.min(...still)],
        [finish, Math.max(...still)],
      ],
      [[finish, still[0]]],
      start <= 2 ? [[start, 7]] : [[finish, 0]],
    ][size];
    const result = selectedPassages(data);
    assert.deepEqual(
      result.map((p) => [p.figure.id, p.number]),
      expect,
    );
    for (const p of result) {
      assert.equal(p.which, p.figure.id === start ? 'chủ' : 'biến');
      assert.ok(passage(p.figure.id, p.number).quote);
    }
  }
  assert.deepEqual(counts, [64, 384, 960, 1280, 960, 384, 64]);
});
