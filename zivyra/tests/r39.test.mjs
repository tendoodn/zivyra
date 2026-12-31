import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters, period } from '../src/interpretation.mjs';
import { life, together } from '../web/books.mjs';
import { conjunctions, jointReading, natalSupport, schoolNote, axisReading } from '../web/synthesis.mjs';
import { monthsAt, monthIntro, monthlyPosition } from '../web/period-reading.mjs';
import { pairReadings } from '../src/editorial.mjs';
import { majors, house } from '../web/reading.mjs';
import { toanThu, overlay } from '../web/method.mjs';
import { names } from '../src/vn-tables.mjs';
import { nextMonths } from '../src/almanac.mjs';
import { solarToVn } from '../src/calendar-vn.mjs';
const reference = {
  profile: 'vn',
  calendar: 'solar',
  year: 1994,
  month: 8,
  day: 12,
  clockHour: 10,
  clockMinute: 30,
  genderForChart: 'female',
  unknownTime: false,
  utcOffsetMinutes: 420,
  trueSolar: false,
  lateZi: 'next-day',
  leapPolicy: 'split',
};
const chart = generateChart(reference);
const charts = Array.from({ length: 28 }, (_, i) => generateChart({ ...reference, day: i + 1 }));
test('Đủ 24 bộ chính tinh thực, thứ tự sao không làm thay lời luận', () => {
  assert.deepEqual(Object.keys(conjunctions).sort(), Object.keys(pairReadings).sort());
  const seen = new Set();
  for (const c of charts)
    for (const p of c.palaces) {
      const local = majors(p),
        remote = majors(c.palaces[p.oppositeBranch]),
        line = jointReading(c, p);
      if (local.length === 2) {
        const key = local
          .map((x) => x.ref)
          .sort((a, b) => a - b)
          .join(',');
        seen.add(key);
        assert.ok(line.includes(conjunctions[key]));
        assert.equal(line, jointReading(c, { ...p, stars: p.stars.slice().reverse() }));
      } else if (local.length === 0 && remote.length === 2) {
        assert.match(line, /cùng chiếu từ .* vô chính diệu/);
        assert.doesNotMatch(line, /đồng cung/);
      } else assert.equal(line, '');
    }
  assert.equal(seen.size, 24);
});
test('Phân biệt đồng cung, tam hợp, đối cung và không đủ bộ trợ tinh', () => {
  const p = house(chart, '命宫');
  for (const [offset, word] of [
    [0, 'cùng ở'],
    [4, 'tam hợp'],
    [6, 'xung chiếu'],
    [1, ''],
  ]) {
    const c = structuredClone(chart);
    for (const q of c.palaces) q.stars = [];
    c.palaces[p.branch].stars.push({ ref: 57 });
    c.palaces[(p.branch + offset) % 12].stars.push({ ref: 58 });
    const t = natalSupport(c, c.palaces[p.branch]);
    if (word) assert.ok(t.includes(word) && t.includes('Văn Xương') && t.includes('Văn Khúc'));
    else assert.equal(t, '');
  }
});
test('Ba cung chiếu giữ nguyên mọi vị trí sao, không ghép cấu hình khác', () => {
  for (const c of charts) {
    const snapshot = structuredClone(c);
    for (const p of c.palaces) {
      const text = axisReading(c, p);
      for (const s of majors(c.palaces[p.oppositeBranch])) assert.ok(text.includes(names[s.ref]));
      assert.doesNotMatch(text, /undefined|NaN|\?/);
    }
    assert.deepEqual(c, snapshot);
  }
});
test('Bảng Toàn Thư từ tài liệu Louis, đủ 10 can, tách hai can khác bảng đang an', () => {
  const table = [
    [2, 14, 4, 5],
    [6, 12, 1, 8],
    [3, 6, 57, 2],
    [8, 3, 6, 10],
    [9, 8, 62, 6],
    [4, 9, 12, 58],
    [5, 4, 8, 3],
    [10, 5, 58, 57],
    [12, 1, 61, 4],
    [14, 10, 8, 9],
  ];
  const copy = structuredClone(chart);
  for (const [i, row] of table.entries()) {
    assert.deepEqual(toanThu(i), row);
    const t = schoolNote(chart, i);
    if (i === 6) assert.match(t, /Thiên Đồng.*Thái Âm.*Thái Âm.*Thiên Đồng/);
    else if (i === 8) assert.match(t, /Thiên Phủ.*Tả Phù/);
    else assert.equal(t, '');
  }
  assert.deepEqual(chart, copy);
});
test('Ví dụ Giáp Tuất có tiểu hạn Thân, tháng sinh 7, giờ Tỵ. Kiểm phép đếm thử, không xác nhận trường phái', () => {
  const result = monthsAt(2026).map((d) => monthlyPosition(chart, d));
  assert.deepEqual(
    result.map((x) => x.p.branch),
    [7, 8, 9, 10, 11, 0, 1, 2, 3, 4, 5, 6],
  );
  assert.ok(result.every((x) => x.a.minor === 8 && x.first === 7));
  assert.equal(monthlyPosition(chart, { year: 2026, month: 0 }), null);
});
test('Không quay về tháng Giêng khi hết lịch Việt, kể cả sách chung', () => {
  const empty = nextMonths(Date.UTC(2050, 11, 30));
  assert.deepEqual(empty, []);
  assert.deepEqual(monthsAt(2050, empty), []);
  assert.deepEqual(monthsAt(2051), []);
  assert.equal(monthsAt(2050).at(-1).month, solarToVn({ year: 2050, month: 12, day: 31 }).month);
  const partial = nextMonths(Date.UTC(2050, 7, 1));
  assert.ok(partial.length > 0 && partial.length < 12);
  assert.match(monthIntro(2050, partial), /Chỉ hiển thị/);
  for (const b of [
    life(chart, chapters(chart), 57, empty),
    together(charts.slice(0, 2), ['An', 'Bình'], false, 2050, empty),
  ]) {
    assert.equal(b[6][1].length, 0);
    assert.match(b[6][2], /Không còn tháng/);
  }
});
test('Tháng sáu nhuận 2025 cùng cung tháng chính và bước sang tháng bảy đúng một cung', () => {
  const list = nextMonths(Date.UTC(2025, 4, 29));
  const index = list.findIndex((x) => x.leapMonth);
  assert.ok(index > 0);
  const positions = list.slice(index - 1, index + 2).map((d) => monthlyPosition(chart, d).p.branch);
  assert.equal(positions[0], positions[1]);
  assert.equal(positions[2], (positions[1] + 1) % 12);
  assert.equal(monthlyPosition(chart, { year: 2027, month: 1 }).a.age, 34);
});
test('Mười lời mở sách gia đình đều có đủ thành viên, ngay cả khi trùng lá số', () => {
  const labels = ['Châu', 'Hải', 'Minh', 'Lan', 'Sơn'];
  const b = together([chart, chart, ...charts.slice(0, 3)], labels, true, 2026);
  for (const entry of b[0][1]) for (const label of labels) assert.ok(entry.text.includes(label));
  for (const x of b[6][1]) for (const label of labels) assert.ok(x.text.includes(label));
});
test('Duyên Phận đối chiếu Lộc và Kỵ hai chiều, không đổi sao giữa hai người', () => {
  const input = [chart, charts[1]],
    before = structuredClone(input);
  const text = together(input, ['An', 'Bình'], false, 2026)[2][1][0].text;
  for (const c of input)
    for (const p of c.palaces)
      for (const s of p.stars.filter((s) => [94, 95].includes(s.marker))) {
        assert.ok(text.includes(names[s.ref] + ' hóa ' + (s.marker === 94 ? 'Lộc' : 'Kỵ')));
      }
  assert.deepEqual(input, before);
});
test('Sách phân biệt lặp can sau mười năm và tiểu hạn sau mười hai năm', () => {
  const b = life(chart, chapters(chart), 33);
  assert.match(b[5][1][7].text, /Năm 2023 cũng mang can/);
  assert.match(b[5][1][9].text, /sau mười hai năm/);
  assert.match(b[5][1][4].text, /Khác biệt can Canh/);
});
test('Đại vận đầu đọc theo tuổi trẻ, mốc tiểu hạn từng người nằm đúng trong vận', () => {
  const pair = [chart, charts[1]];
  const b = together(pair, ['An', 'Bình'], false, 2026);
  const [young, ...others] = b[3][1];
  assert.equal(young.text.match(/Với trẻ/g)?.length, 2);
  assert.doesNotMatch(young.text, /bảo lãnh|quyền sở hữu|đổi nghề/);
  let hits = 0;
  for (const [i, section] of others.entries()) {
    for (const [j, c] of pair.entries()) {
      // The joint timeline precedes the two readings, each of which may span paragraphs.
      const names = ['An', 'Bình'];
      const paragraphs = section.text.split('\n\n');
      const at = paragraphs.findIndex(t => t.startsWith(names[j] + ' · '));
      assert.ok(at >= 0);
      const stop = paragraphs.findIndex((t, n) => n > at &&
        (t.startsWith('Bình · ') || t.startsWith('Tiểu hạn từng năm')));
      const row = paragraphs.slice(at, stop < 0 ? undefined : stop).join(' ');
      assert.match(row, /Giao vận /);
      const p = [...c.palaces].sort((a, b) => a.decade[0] - b.decade[0])[i + 1];
      const f = overlay(c, p.stem);
      for (const m of row.matchAll(/(\d{4}) \((\d+) tuổi mụ\)/g)) {
        const age = Number(m[2]);
        assert.ok(p.decade[0] <= age && age <= p.decade[1]);
        const a = period(c, age);
        assert.equal(a.year, Number(m[1]));
        assert.equal(a.minor, f[row.slice(m.index).includes('tiểu hạn đi qua cung có Lộc') ? 0 : 3].branch);
        hits++;
      }
    }
  }
  assert.ok(hits > 1);
});
