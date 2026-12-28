import assert from 'node:assert/strict';
import test from 'node:test';
import { calendarDay, viewYear } from '../src/almanac.mjs';
import { cast, analyzeSim } from '../web/oracle.mjs';
test('Tết 2026 starts at midnight in Vietnam independent of browser zone', () => {
  const t = Date.parse('2026-02-17T00:00:00+07:00');
  assert.equal(viewYear(t - 1), 2025);
  assert.equal(viewYear(t), 2026);
  assert.equal(viewYear(Date.UTC(2060, 0)), null);
});
test('Owner calendar example, 27 December 2026', () => {
  const d = calendarDay({ year: 2026, month: 12, day: 27 });
  assert.deepEqual(
    [d.lunar.day, d.lunar.month, d.pillars[2].stem, d.pillars[2].branch, d.name],
    [19, 11, 1, 11, 'Chu Tước'],
  );
  assert.deepEqual(
    d.hours.filter((x) => x.bright).map((x) => x.branch),
    [1, 4, 6, 7, 10, 11],
  );
});
test('King Wen sequence and moving lines from bottom', () => {
  assert.equal(cast([7, 7, 7, 7, 7, 7]).main.id, 1);
  const c = cast([6, 8, 8, 8, 8, 8]);
  assert.equal(c.main.id, 2);
  assert.equal(c.next.id, 24);
  assert.equal(cast([7, 8, 7, 8, 7, 8]).main.id, 63);
  assert.equal(
    new Set(
      Array.from(
        { length: 64 },
        (_, k) => cast(Array.from({ length: 6 }, (_, i) => ((k >> i) & 1 ? 7 : 8))).main.id,
      ),
    ).size,
    64,
  );
});
test('SIM formats, patterns and invalid length', () => {
  for (const [end, label] of [
    ['7777', 'lặp'],
    ['2332', 'đảo'],
    ['2323', 'Cặp lặp'],
    ['3456', 'tiến'],
    ['12321', 'Đối xứng'],
  ]) {
    const s = end.length === 5 ? '0900012321' : '+84 90000' + end;
    assert.ok(analyzeSim(s).join().includes(label));
  }
  assert.match(analyzeSim('09')[0], /10 chữ/);
});
