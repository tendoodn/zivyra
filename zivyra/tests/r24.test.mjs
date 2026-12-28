// Hand-entered examples from the supplied articles. Exhaustion below checks
// structure only. No oracle, chart or calendar output is used as a golden file.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import handler from '../pages/_worker.js';
import { rankDay } from '../src/day-rank.mjs';
import { calendarDay } from '../src/almanac.mjs';
import { cast, fromCoins } from '../web/oracle.mjs';
import { counsel, lines, readingOrder, timeFigure, palace } from '../web/iching.mjs';
import { folkYear, cungPhi, numberReading } from '../web/folk.mjs';
import { toanThu, schools } from '../web/method.mjs';
import { generateChart } from '../src/engine.mjs';
import { names } from '../src/vn-tables.mjs';

test('Pages restricts dynamic route, forbids requests containing questions and issues one no-store receipt', async () => {
  const route = JSON.parse(await readFile('pages/_routes.json'));
  assert.deepEqual(route, { version: 1, include: ['/api/gieo-que'], exclude: [] });
  const root = 'https://example.invalid',
    url = root + '/api/gieo-que';
  const call = (headers = {}, body = null, path = url) =>
    handler.fetch(new Request(path, { method: 'POST', headers: { Origin: root, ...headers }, body }));
  assert.equal((await handler.fetch(new Request(url))).status, 405);
  assert.equal((await call({ Origin: 'https://other.invalid' })).status, 403);
  assert.equal((await call({}, 'anything')).status, 400);
  assert.equal((await call({ 'Content-Length': '0' }, 'anything')).status, 400);
  assert.equal((await call({ 'Content-Length': '1' })).status, 400);
  assert.equal((await call({}, '')).status, 200);
  assert.equal((await call({ 'Content-Length': '0' }, new Uint8Array())).status, 200);
  assert.equal((await call({}, null, url + '?x=1')).status, 400);
  assert.equal(await handler.fetch(new Request(root), { ASSETS: { fetch: () => 123 } }), 123);
  const start = Date.now(),
    r = await call();
  assert.equal(r.headers.get('Cache-Control'), 'no-store');
  const data = await r.json();
  assert.deepEqual(Object.keys(data).sort(), ['at', 'coins']);
  assert.ok(data.at >= start && data.at <= Date.now());
  assert.equal(data.coins.length, 18);
  assert.ok(data.coins.every((n) => n === 2 || n === 3));
});
test('Sấp 2, ngửa 3, six groups, reject incomplete and sparse receipts', () => {
  assert.deepEqual(
    fromCoins([2, 2, 2, 3, 3, 3, 2, 3, 2, 3, 2, 3, 3, 3, 2, 2, 2, 3]).values,
    [6, 9, 7, 8, 8, 7],
  );
  for (const v of [null, [], Array(18), Array(18).fill(4), [3, 3]]) assert.throws(() => fromCoins(v));
  for (const v of [Array(6), [8, 8, 7, 6, 7, 10], null]) assert.throws(() => cast(v));
});
test('Tiệm, Tổn, Thái and Chu Hi reading priorities', () => {
  for (const [v, main, next, regex] of [
    [867877, 53, 57, /hào 2/],
    [798687, 41, 21, /trên \(4\)/],
    [779888, 11, 19, /hào 3/],
    [999999, 1, 2, /Dụng Cửu/],
    [666666, 2, 1, /Dụng Lục/],
  ]) {
    const q = cast([...String(v)].map(Number));
    assert.deepEqual([q.main.id, q.next.id], [main, next]);
    assert.match(readingOrder(q), regex);
  }
  assert.match(readingOrder(cast([9, 8, 6, 6, 9, 8])), /dưới \(2\)/);
  assert.match(readingOrder(cast([9, 6, 6, 6, 8, 9])), /hào 5/);
});
test('4096 states, all 8 palaces × 8 stages, mutual and changed line structure', () => {
  const ids = new Set(),
    stages = new Set();
  for (let k = 0; k < 4096; k++) {
    const v = Array.from({ length: 6 }, (_, j) => 6 + ((k >> (2 * j)) & 3)),
      q = cast(v);
    const p = palace(q.main);
    ids.add(q.main.id);
    stages.add(p.base + p.stage);
    assert.equal(Math.abs(p.self - p.other), 3);
    assert.deepEqual(
      q.support.bits,
      [1, 2, 3, 2, 3, 4].map((i) => v[i] % 2),
    );
    assert.deepEqual(
      (q.next || q.main).bits,
      v.map((x) => Number(x === 6 || x === 7)),
    );
    assert.equal(
      q.next === null,
      v.every((n) => n === 7 || n === 8),
    );
    assert.doesNotMatch(readingOrder(q), /undefined/);
  }
  assert.equal(ids.size, 64);
  assert.equal(stages.size, 64);
});
const example = (day, hour, minute, values) => {
  const d = calendarDay({ year: 2026, month: 9, day, hour, minute });
  const q = cast(values);
  const board = lines(q, d.pillars[1], d.pillars[2]);
  return { q, board, rows: board.rows };
};
test('14 Sep Truân → Tỷ, hidden Tài under line 3', () => {
  const { q, board, rows } = example(14, 15, 0, [9, 8, 8, 8, 7, 8]);
  assert.deepEqual([q.main.id, q.support.id, q.next.id, board.self, board.other], [3, 23, 8, 2, 5]);
  assert.match(board.summary, /Khảm.*Đinh Dậu.*Tân Mão.*Ngọ và Mùi/);
  assert.equal(rows[2].hidden.name, 'Mậu Ngọ Hỏa');
  assert.ok(rows[2].hidden.signs.includes('Tuần Không'));
  assert.deepEqual(counsel(board, 'money').focus, [3]);
});
test('16 Sep Cấu → Tụng, active Hợi and hidden Dần', () => {
  const { q, board, rows } = example(16, 8, 30, [8, 7, 9, 7, 7, 7]);
  assert.deepEqual([q.main.id, q.next.id, board.self, board.other], [44, 6, 1, 4]);
  assert.equal(rows[1].name, 'Tân Hợi Thủy');
  assert.equal(rows[1].spirit, 'Thanh Long');
  assert.equal(rows[1].hidden.name, 'Giáp Dần Mộc');
  assert.ok(rows[1].signs.includes('ám động'));
  assert.equal(rows[2].back, 'hồi đầu khắc');
  assert.ok(rows[2].change.signs.includes('Tuần Không'));
});
test('20 Sep Hằng → Tiểu Quá, preserve multiple matches', () => {
  const { q, board } = example(20, 12, 0, [8, 9, 7, 7, 8, 8]);
  assert.deepEqual([q.main.id, q.next.id, board.self, board.other], [32, 62, 3, 6]);
  assert.deepEqual(counsel(board, 'husband').focus, [3, 5]);
  assert.deepEqual(counsel(board, 'wife').focus, [1, 6]);
  assert.deepEqual(counsel(board, 'love').focus, [6]);
});
test('22 Sep Thăng → Tỉnh, transformed role uses Chấn, not Khảm', () => {
  const { q, board, rows } = example(22, 9, 30, [8, 7, 7, 8, 6, 8]);
  assert.deepEqual([q.main.id, q.next.id, board.self, board.other], [46, 48, 4, 1]);
  assert.deepEqual(counsel(board, 'work').focus, [3, 6]);
  assert.deepEqual(counsel(board, 'money').focus, [1, 4]);
  assert.deepEqual(
    [rows[4].name, rows[4].role, rows[4].change.name, rows[4].change.role, rows[4].back],
    ['Quý Hợi Thủy', 'Phụ Mẫu', 'Mậu Tuất Thổ', 'Thê Tài', 'hồi đầu khắc'],
  );
});
test('Mai Hoa, lunar 15/8 year Ngọ hour Thìn', () => {
  const q = timeFigure({
    lunar: { year: 2026, month: 8, day: 15 },
    pillars: [null, null, null, { branch: 4 }],
  });
  assert.deepEqual([q.main.id, q.support.id, q.next.id, q.moving], [63, 64, 36, [5]]);
  assert.match(q.method, /Ly Hỏa.*Khảm Thủy.*Dụng khắc Thể/);
});
test('Hàn lộ and lunar month change occur on different days', () => {
  for (const [day, truc, a, b] of [
    [7, 'Chấp', 'Thanh Long', 'Thanh Long'],
    [8, 'Chấp', 'Minh Đường', 'Câu Trận'],
    [9, 'Phá', 'Thiên Hình', 'Thanh Long'],
    [13, 'Khai', 'Kim Quỹ', 'Kim Quỹ'],
  ]) {
    const d = calendarDay({ year: 2026, month: 10, day });
    assert.deepEqual([d.trucName, d.lunarSpirit.name, d.solarSpirit.name], [truc, a, b]);
  }
  const d = calendarDay({ year: 2026, month: 10, day: 13 });
  assert.deepEqual(
    d.hours.flatMap((h, i) => (h.bright ? [i] : [])),
    [0, 1, 4, 5, 7, 10],
  );
  assert.equal(rankDay(d, 'xuat-hanh').total, 11);
  assert.equal(rankDay(d, 'xuat-hanh', 1986).total, -1);
  const e = calendarDay({ year: 2026, month: 10, day: 8 });
  assert.equal(rankDay(e, 'dong-tho').total, 11);
  assert.equal(rankDay(e, 'nhap-trach', null, 'solar').total, -9);
});
test('1985 and 36 tuổi mụ, Tam Tai and age 66', () => {
  assert.deepEqual(folkYear(1985, 2026), {
    age: 42,
    kim: 'Tử',
    cycle: ['Hợi', 'Tý', 'Sửu'],
    tai: 0,
    house: 5,
  });
  assert.equal(folkYear(1985, 2027).house, 0);
  assert.equal(folkYear(1991, 2026).house, 2);
  assert.equal(folkYear(1961, 2026).kim, 'Thê');
  assert.equal(folkYear(1995, 2026).tai, 2);
  assert.throws(() => folkYear(2026, 2025));
});
test('Bát Trạch, century change and male/female central palace', () => {
  for (const [y, a, b] of [
    [1990, 'Khảm', 'Cấn'],
    [2000, 'Ly', 'Càn'],
    [1992, 'Cấn', 'Đoài'],
    [1994, 'Càn', 'Ly'],
  ])
    assert.deepEqual(
      ['male', 'female'].map((g) => cungPhi(y, g).name),
      [a, b],
    );
  assert.deepEqual(
    cungPhi(1990, 'male').directions.map((t) => t.split(' · ')[0]),
    ['Đông Nam', 'Đông', 'Nam', 'Bắc', 'Tây Nam', 'Đông Bắc', 'Tây Bắc', 'Tây'],
  );
  assert.throws(() => cungPhi(2100, 'male'));
});
test('51K-678.39, Hà Đồ and Mai Hoa plate example', () => {
  const r = numberReading('51K-678.39', true, 1990);
  assert.deepEqual(
    [r.digits, r.even, r.lead, r.sheng, r.ke, r.nut, r.oracle.main.id, r.oracle.moving, r.oracle.next.id],
    ['67839', 2, 'Mộc', 1, 2, 3, 42, [3], 37],
  );
  assert.match(r.ownerText, /Mộc khắc mệnh/);
  assert.match(numberReading('67839', true, 1994).ownerText, /Mộc sinh mệnh/);
});
test('Registration part only, leading zeros, series separators, no nút on SIM', () => {
  assert.equal(numberReading('29-X1 034.56', true).digits, '03456');
  assert.equal(numberReading('29A-1234', true).digits, '1234');
  assert.equal(numberReading('0011', true).lead, 'Thủy');
  assert.equal(numberReading('+84 900 001 234', false).nut, null);
  for (const s of ['123456', '29A12345', '12.34', '-1000']) assert.throws(() => numberReading(s, true));
});
test('All ten supplied transformation rows, as a separate overlay', () => {
  const expected = [
    'Liêm Trinh|Phá Quân|Vũ Khúc|Thái Dương',
    'Thiên Cơ|Thiên Lương|Tử Vi|Thái Âm',
    'Thiên Đồng|Thiên Cơ|Văn Xương|Liêm Trinh',
    'Thái Âm|Thiên Đồng|Thiên Cơ|Cự Môn',
    'Tham Lang|Thái Âm|Hữu Bật|Thiên Cơ',
    'Vũ Khúc|Tham Lang|Thiên Lương|Văn Khúc',
    'Thái Dương|Vũ Khúc|Thái Âm|Thiên Đồng',
    'Cự Môn|Thái Dương|Văn Khúc|Văn Xương',
    'Thiên Lương|Tử Vi|Tả Phù|Vũ Khúc',
    'Phá Quân|Cự Môn|Thái Âm|Tham Lang',
  ];
  expected.forEach((row, i) =>
    assert.equal(
      toanThu(i)
        .map((id) => names[id])
        .join('|'),
      row,
    ),
  );
  const c = generateChart({
    year: 1990,
    month: 7,
    day: 25,
    clockHour: 1,
    clockMinute: 30,
    profile: 'vn',
    calendar: 'solar',
    genderForChart: 'male',
    unknownTime: false,
    utcOffsetMinutes: 420,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy: 'split',
  });
  const before = JSON.stringify(c);
  const r = schools(c, { decade: null, year: 2032, stem: 8 });
  assert.match(r.rows[0], /Thái Âm hóa Khoa.*Thiên Đồng hóa Kỵ/);
  assert.match(r.rows[1], /Tả Phù hóa Khoa/);
  assert.equal(r.groups.length, 4);
  assert.equal(r.pairs.length, 6);
  assert.equal(JSON.stringify(c), before);
});
test('Different readings use the actual element relation, changing paperwork and hidden role', () => {
  const office = example(22, 9, 30, [8, 7, 7, 8, 6, 8]);
  const work = counsel(office.board, 'work').facts.join(' ');
  assert.match(work, /Thế sinh Dụng/);
  assert.match(work, /Hào 5 động từ Phụ Mẫu sang Thê Tài.*hồi đầu khắc.*giấy tờ/);
  const love = example(20, 21, 0, [8, 9, 7, 7, 8, 8]);
  assert.match(counsel(love.board, 'wife').facts.join(' '), /Ứng sinh Thế.*trùng Ứng/);
  assert.match(counsel(love.board, 'husband').facts.join(' '), /trùng Thế/);
  const hidden = example(16, 8, 30, [8, 7, 9, 7, 7, 7]);
  assert.match(
    counsel(hidden.board, 'money').facts.join(' '),
    /Giáp Dần Mộc được sinh bởi phi thần Tân Hợi Thủy/,
  );
});
