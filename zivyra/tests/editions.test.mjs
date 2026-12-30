import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters } from '../src/interpretation.mjs';
import { life, together } from '../web/books.mjs';
const charts = [1984, 1985, 2007, 1992, 1998].map((year, i) =>
  generateChart({
    profile: 'vn',
    calendar: 'solar',
    year,
    month: 2,
    day: 17,
    clockHour: 12,
    clockMinute: 0,
    unknownTime: false,
    genderForChart: i ? 'female' : 'male',
    utcOffsetMinutes: 420,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy: 'split',
  }),
);
import { nextMonths } from '../src/almanac.mjs';
import { basic, category, bond, money, palace, focus } from '../web/essays.mjs';
import { meaning } from '../src/knowledge.mjs';
import { house } from '../web/reading.mjs';
const make = (c) => life(c, chapters(c), 2027 - c.normalized.effective.year);
const check = (book) => {
  assert.equal(book[0][0], 'Mười lời đúc kết chính');
  assert.equal(book[0][1].length, 10);
  assert.equal(book[2][0], 'Mười hai cung và cách cục của lá số');
  assert.equal(book[7][0], 'Lời dặn và hậu vận');
  assert.doesNotMatch(JSON.stringify(book), /\?|undefined|NaN|\[object Object\]|tại tại/);
  for (const part of book[0][1]) {
    const [i, j] = part.jump;
    assert.ok(book[i][1][j].note);
  }
};
for (const n of [2, 3, 4, 5])
  test('Đủ cặp, 12 cung, từng đại vận, năm và tháng · ' + n, () => {
    const list = charts.slice(0, n),
      labels = list.map((_, i) => 'Thành viên ' + i),
      before = structuredClone(list);
    const b = together(list, labels, n > 2, 2026);
    check(b);
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) assert.ok(b[2][1][0].text.includes(labels[i] + ' và ' + labels[j]));
    assert.deepEqual(
      b.map((x) => x[1].length),
      [10, 3, 12, 9, 3, n > 2 ? 13 : 11, 12, 3],
    );
    for (const page of b.slice(1))
      for (const x of page[1]) for (const name of labels) assert.ok(x.note.includes(name));
    assert.deepEqual(list, before);
  });
test('Mười hai cung mỗi hồ sơ đều có lời bàn, căn cứ và tên mục theo ảnh', () => {
  for (const c of charts) {
    const b = make(c);
    check(b);
    assert.equal(b[4][0], 'Ba năm vừa qua, từng năm (2023–2025)');
    assert.equal(b[5][0], 'Năm nay và mười năm tới, từng năm (2026–2036)');
    const start = house(c, '命宫').decade[0];
    assert.equal(b[3][0], 'Từng đại vận, từ ' + start + ' đến ' + (start + 89) + ' tuổi');
    for (const x of b[2][1]) assert.ok(x.text.length > 310);
  }
});
test('Cơ bản gồm bốn kết luận có căn cứ về mười cung', () => {
  for (const c of charts) {
    const result = basic(c);
    assert.deepEqual(
      result.map((x) => x[2].length),
      [2, 2, 4, 2],
    );
    for (const x of result.flatMap((x) => x[2])) assert.ok(x.text.length >= 80 && x.note);
    assert.doesNotMatch(JSON.stringify(result), /\?|undefined/);
  }
});
test('Thiếu Âm cùng 108 mục tra cứu có nghĩa trực tiếp', () => {
  for (let i = 1; i <= 109; i++) assert.doesNotMatch(meaning(i), /\?/);
  assert.match(meaning(18), /trợ giúp kín đáo/);
});
test('Vô chính diệu chỉ mượn đối cung, không thêm sao gốc', () => {
  const c = charts[0],
    p = c.palaces.find((x) => !x.stars.some((s) => s.type === 'major'));
  assert.ok(focus(c, p).every((s) => c.palaces[p.oppositeBranch].stars.includes(s)));
  assert.match(palace(c, p), /vô chính diệu/);
});
test('Đủ các nhóm sao, kể cả vòng Tràng Sinh', () => {
  const groups = charts[1].palaces.flatMap((p) => p.stars.map(category));
  assert.equal(groups.filter((x) => x === 'Vòng Tràng Sinh').length, 12);
  assert.equal(groups.filter((x) => x === 'Chính tinh').length, 14);
  assert.ok(groups.includes('Cát tinh') && groups.includes('Sát tinh · Hung tinh'));
});
test('Mốc xem Phu Thê, Tài Bạch và Điền Trạch có đối chiếu vị trí', () => {
  for (const c of charts) {
    const link = money(c, 35);
    if (link) assert.ok(['田宅', '财帛'].includes(c.palaces[link.k.branch].id));
    for (const a of bond(c)) assert.equal(c.palaces[a.minor].id, '夫妻');
  }
});
test('Tháng nhuận không mất, sang Tết đổi năm và tuổi mụ', () => {
  const months = nextMonths(Date.UTC(2025, 4, 29));
  assert.equal(months.length, 12);
  assert.equal(months.filter((x) => x.month === 6).length, 2);
  assert.ok(months.some((x) => x.leapMonth));
  assert.equal(months[11].year, 2026);
  assert.ok(months.every((x) => x.day === 1));
});
test('Năm trước khi sinh và sau tuổi 120 có nhãn rõ', () => {
  const c = charts[0];
  assert.match(life(c, chapters(c), 1)[4][1][0].text, /Trước năm sinh/);
  assert.match(life(c, chapters(c), 120)[5][1][1].text, /phạm vi/);
});
test('Hồ sơ trùng tên giữ được mười cặp, kể cả khi đảo thứ tự', () => {
  const c = charts[0],
    labels = ['Á', 'A\u0301', 'Á (hồ sơ 1)', 'Á', 'Á'];
  const testOrder = (arr) => {
    if (arr.length < 5) {
      for (const i of labels.keys()) if (!arr.includes(i)) testOrder([...arr, i]);
      return;
    }
    const b = together(
      arr.map(() => c),
      arr.map((i) => labels[i]),
      true,
      2026,
    );
    assert.equal(
      new Set(
        b[2][1][0].text
          .split('\n\n')
          .filter((line) => line.startsWith('Á') && line.includes(' và ') && !line.includes(' · ')),
      ).size,
      10,
    );
  };
  testOrder([]);
});
