import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters } from '../src/interpretation.mjs';
import { domains, pairReadings, cycleLines } from '../src/editorial.mjs';
import { pillarReading } from '../src/changes.mjs';
import { BRANCH_VN, STEM_VN } from '../web/labels.mjs';
import { cast } from '../web/oracle.mjs';
import { life } from '../web/books.mjs';
import { core, highlights } from '../web/reading.mjs';
import { nameReading, cleanName } from '../web/names.mjs';

const input = {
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

test('Họ tên tự nguyện, giữ dấu và ưu tiên ý người đặt tên', () => {
  assert.deepEqual(nameReading('  ', 'ghi chú'), []);
  assert.equal(cleanName('  Nguyễn    Minh   An '), 'Nguyễn Minh An');
  const parts = nameReading('Nguyễn Minh An', 'Được yên lòng');
  assert.equal(parts[0].text, '“Được yên lòng”');
  assert.equal(parts.at(-1).title, 'Hai tiếng Minh An');
  assert.match(nameReading('Dương'.normalize('NFD'))[0].text, /biển rộng/);
  assert.match(nameReading('Duong')[0].text, /chưa đủ/);
  assert.match(nameReading('Xyz')[0].text, /chưa đủ/);
});
test('Luận Thiên Cơ miếu vượng ở Quan Lộc chỉ khi đủ điều kiện', () => {
  const star = (ref, brightness) => ({ ref, brightness, type: 'major' });
  const p = { branch: 6, id: '官禄', stars: [star(6, '庙')] };
  assert.match(core({}, p), /kỹ thuật/);
  assert.match(core({}, { ...p, stars: [star(6, '旺'), star(12, '旺')] }), /Cùng Thiên Lương/);
  assert.doesNotMatch(core({}, { ...p, stars: [star(6, '陷')] }), /kỹ thuật/);
  assert.doesNotMatch(core({}, { ...p, id: '命宫' }), /kỹ thuật/);
});
test('Đủ chủ đề cho 12 cung, 14 chính tinh, 24 cặp và 12 vị trí vòng Thái Tuế', () => {
  assert.equal(Object.keys(domains).length, 12);
  for (const d of Object.values(domains)) {
    assert.equal(d.motifs.length, 14);
    assert.ok(d.motifs.every(Boolean));
  }
  assert.equal(Object.keys(pairReadings).length, 24);
  assert.equal(cycleLines.length, 12);
});
test('Quẻ tĩnh có 64 lời bàn riêng, hào 9 của Càn đổi thành Khôn khi cả sáu cùng động', () => {
  const readings = new Set();
  for (let bits = 0; bits < 64; bits++) {
    const { main, next } = cast(Array.from({ length: 6 }, (_, i) => (bits & (1 << i) ? 7 : 8)));
    assert.ok(main.text?.length > 40);
    readings.add(main.text);
    assert.equal(next, null);
  }
  assert.equal(readings.size, 64);
  const { main, next } = cast(Array(6).fill(9));
  assert.equal(main.id, 1);
  assert.equal(next.id, 2);
});
test('Nhật chủ Mộc sinh Hỏa, khắc Thổ, bị Kim khắc và được Thủy sinh', () => {
  const stem = (stem) => ({ stem, branch: 2 });
  const read = (x) => pillarReading([stem(x), stem(0), stem(0), stem(0)], STEM_VN, BRANCH_VN)[2];
  assert.match(read(2), /sinh Hỏa/);
  assert.match(read(4), /khắc Thổ/);
  assert.match(read(6), /bị khắc bởi Kim/);
  assert.match(read(8), /được sinh bởi Thủy/);
});
test('Mười lời mở sách trỏ đúng đoạn có căn cứ, giữ nguyên kết quả an sao', () => {
  const chart = generateChart(input),
    copy = structuredClone(chart),
    reading = chapters(chart);
  const pages = life(chart, reading, 20);
  assert.deepEqual(
    pages.map((x) => x[1].length),
    [10, 3, 12, 12, 3, 11, 12, 3, 7],
  );
  for (const {
    jump: [i, j],
    note,
  } of pages[0][1]) {
    assert.ok(note);
    assert.ok(pages[i][1][j].note);
  }
  for (const entry of pages[2][1]) assert.match(entry.note, /Đối cung.*Tam hợp/);
  assert.equal(life({ ...chart, engineVersion: 'other' }, reading, 20), null);
  assert.deepEqual(chart, copy);
});
test('Kiểm tra tính toàn vẹn lời văn trên 60 năm, quét 12 giờ chi, hai giới, không làm chuẩn an sao', () => {
  for (let i = 0; i < 60; i++) {
    const chart = generateChart({
      ...input,
      day: 1,
      month: 6,
      year: 1980 + i,
      clockHour: 2 * (i % 12),
      genderForChart: i % 3 ? 'male' : 'female',
    });
    const text = JSON.stringify([life(chart, chapters(chart), 20), highlights(chart)]);
    assert.doesNotMatch(text, /undefined|NaN|\[object Object\]|tại tại/);
  }
});

// Independent inputs and expected data transcribed from Louis's five supplied articles.
// These check the specified fields only. Conflicting schools are recorded separately.
import { annual } from '../src/vn-profile.mjs';
import { yearlySeat, yearLines, guide, overlay } from '../web/method.mjs';
import { calendarDay } from '../src/almanac.mjs';
import { assessPillars, birthPillars, tenGod } from '../src/four-pillars.mjs';
import lunar from 'lunar-javascript';
const branches = (c, key) => c.palaces.filter((p) => p[key]).map((p) => p.branch);

test('Tuần theo sáu tuần Giáp, Triệt theo mười can · bảng 60 năm từ Giáp Tý', () => {
  const tuan = [
    [10, 11],
    [8, 9],
    [6, 7],
    [4, 5],
    [2, 3],
    [0, 1],
  ];
  const triet = [
    [8, 9],
    [6, 7],
    [4, 5],
    [2, 3],
    [0, 1],
  ];
  for (let i = 0; i < 60; i++) {
    const c = generateChart({ ...input, year: 1984 + i, month: 6, day: 15 });
    assert.deepEqual(branches(c, 'tuan'), tuan[Math.floor(i / 10)]);
    assert.deepEqual(branches(c, 'triet'), triet[i % 5]);
  }
});
test('Nữ 12/08/1994 10:30 · bảy bước, đại hạn và năm 2026 theo hồ sơ minh họa', () => {
  const c = generateChart({
    ...input,
    genderForChart: 'female',
    year: 1994,
    month: 8,
    day: 12,
    clockHour: 10,
    clockMinute: 30,
  });
  const before = structuredClone(c);
  assert.deepEqual([c.normalized.lunar.day, c.normalized.lunar.month, c.normalized.branch], [6, 7, 5]);
  assert.equal(c.fiveElementsClass, '火六局');
  assert.deepEqual(branches(c, 'isMenh'), [3]);
  assert.deepEqual(branches(c, 'isThan'), [1]);
  assert.deepEqual(branches(c, 'tuan'), [8, 9]);
  assert.deepEqual(branches(c, 'triet'), [8, 9]);
  for (const [branch, ref, brightness] of [
    [3, 8, '陷'],
    [1, 6, '得'],
    [7, 12, '得'],
    [11, 5, '陷'],
    [9, 3, '陷'],
  ]) {
    assert.equal(c.palaces[branch].stars.find((x) => x.ref === ref)?.brightness, brightness);
  }
  assert.deepEqual(
    [6, 16, 26, 36].map((i) => annual(c, i).decade),
    [3, 2, 1, 0],
  );
  const a = annual(c, 33);
  assert.deepEqual([a.year, a.decade, a.minor, a.branch, yearlySeat(c, a)], [2026, 1, 8, 6, 3]);
  assert.deepEqual(
    overlay(c, 0).map((x) => [x.ref, x.branch]),
    [
      [2, 6],
      [14, 0],
      [4, 10],
      [5, 11],
    ],
  );
  assert.deepEqual(
    overlay(c, a.stem).map((x) => x.ref),
    [3, 6, 57, 2],
  );
  assert.deepEqual(
    overlay(c, 3).map((x) => x.ref),
    [8, 3, 6, 10],
  );
  assert.match(yearLines(c, a).join(' '), /Liêm Trinh vốn hóa Lộc ở Điền Trạch/);
  assert.equal(guide(c, 33).length, 7);
  assert.deepEqual(c, before);
});
test('Nam 25/07/1990 01:30 · so Tuần Triệt, không gộp hai bảng Tứ Hóa Canh', () => {
  const c = generateChart({ ...input, year: 1990, month: 7, day: 25, clockHour: 1, clockMinute: 30 });
  assert.deepEqual(branches(c, 'tuan'), [10, 11]);
  assert.deepEqual(branches(c, 'triet'), [6, 7]);
  assert.deepEqual(branches(c, 'isMenh'), [6]);
  assert.deepEqual(branches(c, 'isThan'), [8]);
  assert.equal(c.palaces[6].stars.filter((s) => s.type === 'major').length, 0);
  assert.deepEqual(
    [3, 13, 43, 53].map((i) => annual(c, i).decade),
    [6, 7, 10, 11],
  );
  const otherSchool = [8, 3]; // Khoa Thái Âm, Kỵ Thiên Đồng in the example
  assert.notDeepEqual(
    overlay(c, 6)
      .slice(2)
      .map((x) => x.ref),
    otherSchool,
  );
  assert.match(guide(c, 37)[5].note, /Canh.*ngược/);
});
test('Bát Tự 31/01/1990 14:20 trước Lập Xuân và 20/06/1995 07:40 sau Mang chủng', () => {
  for (const [d, pairs, ratio] of [
    [
      [1990, 1, 31, 14, 20],
      [
        [5, 5],
        [3, 1],
        [2, 8],
        [1, 7],
      ],
      [13.75, 36.25, 30, 12.5, 7.5],
    ],
    [
      [1995, 6, 20, 7, 40],
      [
        [1, 11],
        [8, 6],
        [8, 6],
        [0, 4],
      ],
      [32.5, 17.5, 15, 0, 35],
    ],
  ]) {
    const [year, month, day, hour, minute] = d;
    const p = calendarDay({ year, month, day, hour, minute }).pillars;
    assert.deepEqual(
      p.map((x) => [x.stem, x.branch]),
      pairs,
    );
    const result = assessPillars(p);
    assert.deepEqual(result.percent, ratio);
    if (year === 1995) {
      assert.deepEqual(
        result.rows.map((x) => x.role),
        ['Thương Quan', 'Tỷ Kiên', 'Nhật chủ', 'Thực Thần'],
      );
      assert.equal(result.state, 'Tù');
      assert.deepEqual(
        result.rows[3].concealed.map((x) => x.role),
        ['Thất Sát', 'Thương Quan', 'Kiếp Tài'],
      );
    }
  }
});
test('Đối chiếu thứ tự tàng can của 12 chi từ thư viện MIT và mười vai với Nhật chủ Nhâm', () => {
  const { GAN, ZHI, ZHI_HIDE_GAN } = lunar.LunarUtil;
  for (let b = 0; b < 12; b++) {
    const { rows } = assessPillars(Array(4).fill({ stem: 8, branch: b }));
    assert.deepEqual(
      rows[0].concealed.map((s) => GAN[s.stem + 1]),
      ZHI_HIDE_GAN[ZHI[b + 1]],
    );
  }
  assert.deepEqual(
    Array.from({ length: 10 }, (_, x) => tenGod(8, x)),
    [
      'Thực Thần',
      'Thương Quan',
      'Thiên Tài',
      'Chính Tài',
      'Thất Sát',
      'Chính Quan',
      'Thiên Ấn',
      'Chính Ấn',
      'Tỷ Kiên',
      'Kiếp Tài',
    ],
  );
});
test('Tý muộn · Quý Hợi sang Giáp Tý, giữ nguyên thời điểm tiết khí và cùng can giờ', () => {
  const p = [
    { stem: 1, branch: 1 },
    { stem: 4, branch: 2 },
    { stem: 9, branch: 11 },
    { stem: 8, branch: 0 },
  ];
  assert.deepEqual(birthPillars(p, 23, 'zi'), [p[0], p[1], { stem: 0, branch: 0 }, { stem: 0, branch: 0 }]);
  assert.deepEqual(birthPillars(p, 23, 'midnight'), [p[0], p[1], p[2], { stem: 0, branch: 0 }]);
  assert.deepEqual(birthPillars(p, 22, 'zi'), p);
});
