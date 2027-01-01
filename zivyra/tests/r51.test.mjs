import test from 'node:test';
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters } from '../src/interpretation.mjs';
import { life } from '../web/books.mjs';
const charts = [1976, 1978, 1996, 1998, 2020].map((year, i) =>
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
import { monthsAt, monthlyPosition } from '../web/period-reading.mjs';
import { decadeExamples, returnVisit } from '../web/decade-stories.mjs';
import { period } from '../src/interpretation.mjs';
import { toanThu } from '../web/method.mjs';
import { transformHosts } from '../src/vn-profile.mjs';
import { names } from '../src/vn-tables.mjs';
import { pairScenes } from '../web/gate-pairs.mjs';

test('Bảng người dùng cung cấp · đủ mười can và 24 bộ đồng cung, không nhập hai trường phái', () => {
  // Independent transcription of the supplied table. Columns in order Lộc, Quyền, Khoa, Kỵ.
  const table = [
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
  ].map((s) => s.split('|'));
  let total = 0;
  for (const [stem, expected] of table.entries()) {
    const classic = toanThu(stem),
      base = transformHosts(stem);
    assert.deepEqual(
      classic.map((ref) => names[ref]),
      expected,
    );
    const local = expected.slice();
    if (stem === 6) local.splice(2, 2, 'Thiên Đồng', 'Thái Âm');
    if (stem === 8) local[2] = 'Thiên Phủ';
    assert.deepEqual(
      base.map((ref) => names[ref]),
      local,
    );
    for (const key of Object.keys(pairScenes)) {
      const ids = key.split(',').map(Number);
      assert.deepEqual(
        ids.map((ref) => classic.indexOf(ref)),
        ids.map((ref) => expected.indexOf(names[ref])),
      );
      assert.deepEqual(
        ids.map((ref) => base.indexOf(ref)),
        ids.map((ref) => local.indexOf(names[ref])),
      );
      total++;
    }
  }
  assert.equal(total, 240);
});

test('Sang Tết mới nhắc lại trọng tâm năm, tháng nhuận không đổi chỗ', () => {
  const dates = monthsAt(2025);
  assert.equal(dates.length, 13);
  const k = dates.findIndex((d) => d.leapMonth);
  const c = charts[2];
  const age = 2025 - c.normalized.effective.year + 1;
  assert.equal(monthlyPosition(c, dates[k - 1]).p.id, monthlyPosition(c, dates[k]).p.id);
  const full = life(c, chapters(c), age).plain.parts[6];
  assert.equal(full.length, 13);
  assert.match(full[k].text, /Tháng nhuận trở lại việc của tháng 6/);
  const window = [...dates.slice(-4), ...monthsAt(2026).slice(0, 8)];
  const rows = life(c, chapters(c), age, window).plain.parts[6];
  assert.deepEqual(
    rows.flatMap((row, i) => (row.text.startsWith('Trong năm ' + window[i].year + ', hãy để ý xem ') ? [i] : [])),
    [0, 4],
  );
  assert.doesNotMatch(rows.map((r) => r.text).join(' '), /Cả năm cần chú ý|tam hợp|tiểu hạn|xung chiếu/i);
});

test('Nối mốc 12 năm khi đổi chặng và không dùng lời của hồ sơ khác', () => {
  const stages = charts.map((c) => [...c.palaces].sort((a, b) => a.decade[0] - b.decade[0]));
  const people = ['Ông', 'Bà', 'Bố', 'Mẹ', 'Con'];
  const group = new Map(),
    single = charts.map(() => new Map());
  for (let n = 0; n < 9; n++) {
    const shared = decadeExamples(charts, people, stages, n, group);
    for (const [j, c] of charts.entries()) {
      const a = stages[j][n].decade[0],
        now = period(c, a);
      const sentence = returnVisit(c, a);
      if (n < 2) assert.equal(sentence, '');
      else {
        assert.equal(now.minor, period(c, a - 12).minor);
        assert.ok(sentence.startsWith(now.year - 12 + ' và ' + now.year + ' · '));
      }
      const alone = decadeExamples([c], [''], [stages[j]], n, single[j]).filter((s) => /^\d{4} · /.test(s));
      assert.equal(alone.length, 10);
      for (const line of alone) {
        const [title, example, ...personal] = line.split('. ');
        const head = people[j] + ' · ' + title + '. ';
        const match = shared.filter((s) => s.startsWith(head));
        assert.equal(match.length, 1);
        assert.ok(example.length && personal.length);
        assert.ok(match[0].endsWith(personal.join('. ')));
      }
    }
  }
});

test('Cùng một mặt đời sống sau 12 năm có hoàn cảnh khác, cả 90 năm theo đúng tuổi', () => {
  for (const c of charts) {
    const stages = [...c.palaces].sort((a, b) => a.decade[0] - b.decade[0]);
    const seen = new Map();
    const histories = new Map();
    for (let n = 0; n < 9; n++) {
      const lines = decadeExamples([c], [''], [stages], n, histories);
      for (const line of lines.filter((s) => /^\d{4} · /.test(s))) {
        const [, year, age, example] = line.match(/^(\d{4}) · (\d+) tuổi mụ · [^.]+\. ([^.]+)\./);
        const a = period(c, Number(age));
        assert.equal(a.year, Number(year));
        assert.doesNotMatch(line, /undefined|NaN|\?|tập tập|\.  /);
        assert.ok(example.length > 40);
        assert.notEqual(example, seen.get(a.year - 12));
        seen.set(a.year, example);
      }
    }
    assert.equal(seen.size, 90);
  }
});

test('Ba góc kể cho mỗi lứa tuổi, dùng một lần trong cả chín chặng của sách chung', async () => {
  const { sharedScenes } = await import('../web/shared-scenes.mjs');
  assert.deepEqual(sharedScenes.map((area) => area.length), Array(12).fill(9));
  assert.equal(new Set(sharedScenes.flat(2)).size, 216);
  const group = new Map();
  const stages = charts.map((c) => [...c.palaces].sort((a, b) => a.decade[0] - b.decade[0]));
  for (let n = 0; n < 9; n++) {
    const rows = decadeExamples(charts, ['A', 'B', 'C', 'D', 'E'], stages, n, group);
    assert.equal(rows.filter((s) => /^[A-E] · /.test(s)).length, 50);
  }
  const seen = group.get('illustrations');
  assert.ok(seen.size >= 250);
  assert.ok([...seen].every((s) => s.length > 40 && !/[?.]/.test(s)));
});
