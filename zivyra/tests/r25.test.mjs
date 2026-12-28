import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import lunar from 'lunar-javascript';
import { cast, figure, zhouNames, symbols } from '../web/oracle.mjs';
import { lines, counsel, palace } from '../web/iching.mjs';
import { calendarDay } from '../src/almanac.mjs';
import { rankDay } from '../src/day-rank.mjs';
import { kimLauCheck, folkYear, cungPhi } from '../web/folk.mjs';
import { publishedDates } from './fixtures/published.mjs';
const records = readFileSync(new URL('../evidence/r25/zhou.csv', import.meta.url), 'utf8')
  .trim()
  .split('\n')
  .slice(2)
  .map((line) => line.split(','));
// Bottom-up yang bits. Independent transcription of the Nạp Giáp reference, lines 34–41.
const tri = '坤震坎兌艮離巽乾';
const stems = {
  乾: 'Giáp Tý,Giáp Dần,Giáp Thìn,Nhâm Ngọ,Nhâm Thân,Nhâm Tuất',
  坎: 'Mậu Dần,Mậu Thìn,Mậu Ngọ,Mậu Thân,Mậu Tuất,Mậu Tý',
  艮: 'Bính Thìn,Bính Ngọ,Bính Thân,Bính Tuất,Bính Tý,Bính Dần',
  震: 'Canh Tý,Canh Dần,Canh Thìn,Canh Ngọ,Canh Thân,Canh Tuất',
  巽: 'Tân Sửu,Tân Hợi,Tân Dậu,Tân Mùi,Tân Tỵ,Tân Mão',
  離: 'Kỷ Mão,Kỷ Sửu,Kỷ Hợi,Kỷ Dậu,Kỷ Mùi,Kỷ Tỵ',
  坤: 'Ất Mùi,Ất Tỵ,Ất Mão,Quý Sửu,Quý Hợi,Quý Dậu',
  兌: 'Đinh Tỵ,Đinh Mão,Đinh Sửu,Đinh Hợi,Đinh Dậu,Đinh Mùi',
};
const expected = (lo, hi) => [...stems[lo].split(',').slice(0, 3), ...stems[hi].split(',').slice(3)];
const bits = (lo, hi) => [lo, hi].flatMap((c) => [1, 2, 4].map((b) => Number(!!(tri.indexOf(c) & b))));
const month = { stem: 2, branch: 2 };
test('Chu Dịch · 64 headings, lower/upper, eight palaces, Thế/Ứng and 384 can chi', () => {
  assert.equal(records.length, 64);
  assert.deepEqual(symbols, 'Khôn Chấn Khảm Đoài Cấn Ly Tốn Càn'.split(' '));
  assert.equal(new Set(records.map((r) => r[4] + r[5])).size, 64);
  for (const [i, [id, name, lo, hi, home, stage, digest]] of records.entries()) {
    assert.equal(+id, i + 1);
    assert.match(digest, /^[a-f0-9]{64}$/);
    const input = bits(lo, hi),
      q = figure(input);
    assert.equal(q.id, +id);
    assert.equal(zhouNames[i], name);
    const p = palace(q);
    assert.equal(tri[p.base], home);
    assert.equal(
      p.stage,
      ['Thuần', 'Nhất thế', 'Nhị thế', 'Tam thế', 'Tứ thế', 'Ngũ thế', 'Du hồn', 'Quy hồn'][stage],
    );
    assert.equal(p.self, [6, 1, 2, 3, 4, 5, 4, 3][stage]);
    assert.equal(p.other, [3, 4, 5, 6, 1, 2, 1, 6][stage]);
    const board = lines(cast(input.map((x) => (x ? 7 : 8))), month, month);
    assert.deepEqual(
      board.rows.map((r) => r.name.split(' ').slice(0, 2).join(' ')),
      expected(lo, hi),
    );
  }
});
test('Tuần Không across sixty days, every line and every flipped line · Lục Thân follows the original palace', () => {
  const empty = ['Tuất Hợi', 'Thân Dậu', 'Ngọ Mùi', 'Thìn Tỵ', 'Dần Mão', 'Tý Sửu'];
  const roleByHome = {
    金: ['Thê Tài', 'Quan Quỷ', 'Phụ Mẫu', 'Huynh Đệ', 'Tử Tôn'],
    木: ['Huynh Đệ', 'Tử Tôn', 'Thê Tài', 'Quan Quỷ', 'Phụ Mẫu'],
    水: ['Tử Tôn', 'Thê Tài', 'Quan Quỷ', 'Phụ Mẫu', 'Huynh Đệ'],
    火: ['Phụ Mẫu', 'Huynh Đệ', 'Tử Tôn', 'Thê Tài', 'Quan Quỷ'],
    土: ['Quan Quỷ', 'Phụ Mẫu', 'Huynh Đệ', 'Tử Tôn', 'Thê Tài'],
  };
  for (let d = 0; d < 60; d++)
    for (const [, , lo, hi, home] of records) {
      const data = cast(bits(lo, hi).map((x) => (x ? 9 : 6)));
      const board = lines(data, month, { stem: d % 10, branch: d % 12 });
      for (const r of board.rows)
        for (const item of [r, r.change]) {
          const [, chi] = item.name.split(' ');
          assert.equal(item.signs.includes('Tuần Không'), empty[Math.floor(d / 10)].split(' ').includes(chi));
          const idx = ['Dần Mão', 'Tỵ Ngọ', 'Thìn Tuất Sửu Mùi', 'Thân Dậu', 'Tý Hợi'].findIndex((a) =>
            a.split(' ').includes(chi),
          );
          assert.equal(item.role, roleByHome['土木水金土火木金'[tri.indexOf(home)]][idx]);
        }
    }
});
test('Multiple roles are all shown, even in a still figure', () => {
  // Càn · two parents (Thìn, Tuất).
  for (const input of [
    [7, 7, 7, 7, 7, 7],
    [7, 7, 9, 7, 7, 7],
  ]) {
    const ans = counsel(lines(cast(input), month, month), 'study');
    assert.deepEqual(ans.focus, [3, 6]);
    assert.match(ans.guide, /2 hào/);
    assert.ok(ans.facts.some((s) => s.includes('Giáp Thìn')));
    assert.ok(ans.facts.some((s) => s.includes('Nhâm Tuất')));
  }
});
test('Civil midnight UTC+7 · 50 published dates, including leap six and Tết', () => {
  for (const { solar, lunar: vn } of publishedDates) {
    const { year, month, day } = solar;
    const prev = new Date(Date.UTC(year, month - 1, day - 1));
    const left = calendarDay({
      year: prev.getUTCFullYear(),
      month: prev.getUTCMonth() + 1,
      day: prev.getUTCDate(),
      hour: 23,
      minute: 59,
      second: 59,
      millisecond: 999,
    });
    const right = calendarDay({ ...solar, hour: 0 });
    const ref = lunar.Solar.fromYmd(year, month, day).getLunar();
    assert.deepEqual(right.lunar, vn);
    assert.deepEqual(right.pillars[2], { stem: ref.getDayGanIndex(), branch: ref.getDayZhiIndex() });
    assert.equal(left.pillars[2].branch, (ref.getDayZhiIndex() + 11) % 12);
    assert.equal(left.pillars[2].stem, (ref.getDayGanIndex() + 9) % 10);
    assert.equal(left.pillars[3].branch, 0);
    assert.equal(right.pillars[3].branch, 0);
    if (vn.day === 1) assert.ok([29, 30].includes(left.lunar.day));
  }
});
test('Tết and Lập Xuân in either order, alert at both sides only near the change', () => {
  for (const [year, day, solar, traditional] of [
    [1990, 1, 1989, 1990],
    [2024, 6, 2024, 2023],
    [2025, 6, 2025, 2025],
  ]) {
    const d = calendarDay({ year, month: 2, day });
    assert.equal(d.solarYear, solar);
    assert.equal(d.lunar.year, traditional);
    assert.equal(d.nearTerm, null);
    for (const gender of ['male', 'female'])
      assert.equal(cungPhi(solar, gender).name === cungPhi(traditional, gender).name, solar === traditional);
  }
  for (const minute of [1, 2, 3])
    assert.match(calendarDay({ year: 2026, month: 2, day: 4, hour: 3, minute }).nearTerm, /giao tiết/);
  assert.equal(calendarDay({ year: 2026, month: 2, day: 4, hour: 3, minute: 8 }).nearTerm, null);
});
test('Kim Lâu digit sum vs independent ages, no annual penalties in day ranking', () => {
  const ages = [
    12, 15, 17, 19, 21, 24, 26, 28, 30, 33, 35, 37, 39, 42, 44, 46, 48, 51, 53, 55, 57, 60, 62, 64, 66, 69,
    71, 73, 75,
  ];
  for (let n = 12; n <= 75; n++) {
    assert.equal(!!folkYear(2027 - n, 2026).kim, ages.includes(n));
    assert.equal([1, 3, 6, 8].includes(+kimLauCheck(n).split(' → ').at(-1)), ages.includes(n));
  }
  const d = calendarDay({ year: 2026, month: 10, day: 8 });
  for (const method of ['lunar', 'solar'])
    for (const y of [null, 1986, 1998]) {
      const r = rankDay(d, 'dong-tho', y, method);
      assert.equal(r.layers.length, 3);
      assert.equal(
        r.layers.reduce((n, l) => n + l[2], 0),
        r.total,
      );
    }
  assert.deepEqual(rankDay(d, 'dong-tho', 1986), rankDay(d, 'dong-tho', 1998));
});
