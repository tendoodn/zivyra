import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cast } from '../web/oracle.mjs';
import { lines, readingOrder, changeGuide } from '../web/iching.mjs';

// Literal bottom-first lines, Nạp Giáp and five relations, independent of the
// arithmetic and palace traversal under test. Text references in docs/R26-QA.md.
const trigrams = {
  乾: ['111', 'Kim', 'Giáp Tý,Giáp Dần,Giáp Thìn,Nhâm Ngọ,Nhâm Thân,Nhâm Tuất'],
  坤: ['000', 'Thổ', 'Ất Mùi,Ất Tỵ,Ất Mão,Quý Sửu,Quý Hợi,Quý Dậu'],
  兌: ['110', 'Kim', 'Đinh Tỵ,Đinh Mão,Đinh Sửu,Đinh Hợi,Đinh Dậu,Đinh Mùi'],
  離: ['101', 'Hỏa', 'Kỷ Mão,Kỷ Sửu,Kỷ Hợi,Kỷ Dậu,Kỷ Mùi,Kỷ Tỵ'],
  震: ['100', 'Mộc', 'Canh Tý,Canh Dần,Canh Thìn,Canh Ngọ,Canh Thân,Canh Tuất'],
  坎: ['010', 'Thủy', 'Mậu Dần,Mậu Thìn,Mậu Ngọ,Mậu Thân,Mậu Tuất,Mậu Tý'],
  艮: ['001', 'Thổ', 'Bính Thìn,Bính Ngọ,Bính Thân,Bính Tuất,Bính Tý,Bính Dần'],
  巽: ['011', 'Mộc', 'Tân Sửu,Tân Hợi,Tân Dậu,Tân Mùi,Tân Tỵ,Tân Mão'],
};
const phases = { Mộc: 'Dần Mão', Hỏa: 'Tỵ Ngọ', Thổ: 'Thìn Tuất Sửu Mùi', Kim: 'Thân Dậu', Thủy: 'Tý Hợi' };
const gives = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' };
const checks = { Mộc: 'Thổ', Hỏa: 'Kim', Thổ: 'Thủy', Kim: 'Mộc', Thủy: 'Hỏa' };
function placement(tri, i, home) {
  const pair = trigrams[tri][2].split(',')[i];
  const element = Object.keys(phases).find((k) => phases[k].split(' ').includes(pair.split(' ')[1]));
  const root = trigrams[home][1];
  const role =
    element === root
      ? 'Huynh Đệ'
      : gives[root] === element
        ? 'Tử Tôn'
        : gives[element] === root
          ? 'Phụ Mẫu'
          : checks[root] === element
            ? 'Thê Tài'
            : 'Quan Quỷ';
  return { name: pair + ' ' + element, role, element };
}
const entries = readFileSync(new URL('../evidence/r25/zhou.csv', import.meta.url), 'utf8')
  .trim()
  .split('\n')
  .slice(2)
  .map((line) => {
    const [id, , lo, hi, home] = line.split(',');
    const bits = [...(trigrams[lo][0] + trigrams[hi][0])];
    return { id: +id, bits, home, place: (i, base) => placement(i < 3 ? lo : hi, i, base) };
  });
const month = { stem: 3, branch: 9 },
  day = { stem: 9, branch: 5 };
function verify(p, q) {
  assert.equal(p.name, q.name);
  assert.equal(p.role, q.role);
}
test('All 4,096 casts · hidden lines, changing roles in the original palace and priorities for 0–6 moving lines', () => {
  const counts = Array(7).fill(0),
    seen = new Set();
  let hidden = 0,
    moving = 0;
  for (const a of entries) {
    const natal = a.bits.map((_, i) => a.place(i, a.home));
    for (const b of entries) {
      const values = a.bits.map((bit, i) => ({ '01': 6, 11: 7, '00': 8, 10: 9 })[bit + b.bits[i]]);
      seen.add(values.join(''));
      const moves = [],
        still = [];
      a.bits.forEach((bit, i) => (bit === b.bits[i] ? still : moves).push(i + 1));
      counts[moves.length]++;
      const data = cast(values);
      assert.equal(data.main.id, a.id);
      assert.equal(data.next?.id ?? null, a.id === b.id ? null : b.id);
      assert.deepEqual(data.moving, moves);
      const order = readingOrder(data);
      const rules = [
        /tĩnh.*quẻ chủ/,
        new RegExp('hào ' + moves[0] + ' của quẻ chủ'),
        new RegExp('trên .' + moves[1] + '[)]'),
        /cả hai quẻ/,
        new RegExp('dưới .' + still[0] + '[)]'),
        new RegExp('hào ' + still[0] + ' còn tĩnh ở quẻ biến'),
        a.id === 1 ? /Dụng Cửu/ : a.id === 2 ? /Dụng Lục/ : /tra lời quẻ biến/,
      ];
      assert.match(order, rules[moves.length]);
      const board = lines(data, month, day);
      assert.equal(board.rows.length, 6);
      for (const [i, r] of board.rows.entries()) {
        verify(r, natal[i]);
        const pure = placement(a.home, i, a.home);
        if (natal.some((x) => x.role === pure.role)) assert.equal(r.hidden, null);
        else {
          verify(r.hidden, pure);
          hidden++;
        }
        if (a.id === b.id) assert.equal(r.change, null);
        else verify(r.change, b.place(i, a.home));
        assert.equal(r.moving, moves.includes(i + 1));
        if (!moves.includes(i + 1)) assert.equal(r.back, '');
        else {
          moving++;
          const from = natal[i].element,
            to = b.place(i, a.home).element;
          assert.equal(
            r.back,
            from === to
              ? 'tỷ hòa'
              : gives[to] === from
                ? 'hồi đầu sinh'
                : checks[to] === from
                  ? 'hồi đầu khắc'
                  : gives[from] === to
                    ? 'hào gốc sinh hào biến'
                    : 'hào gốc khắc hào biến',
          );
        }
      }
      const guide = changeGuide(board);
      assert.ok(!/undefined|null/.test(guide.join(' ')));
      assert.equal(guide.length, 2);
    }
  }
  assert.equal(seen.size, 4096);
  assert.deepEqual(counts, [64, 384, 960, 1280, 960, 384, 64]);
  assert.equal(moving, 12288);
  assert.equal(hidden, 3584);
});
test('Supplied Cấu → Tụng · hidden wealth under the second line and fire checking metal on line three', () => {
  const data = cast([8, 7, 9, 7, 7, 7]);
  assert.equal(data.main.id, 44);
  assert.equal(data.next.id, 6);
  const board = lines(data, month, day);
  const [, second, third] = board.rows;
  assert.equal(second.name, 'Tân Hợi Thủy');
  verify(second.hidden, { role: 'Thê Tài', name: 'Giáp Dần Mộc' });
  assert.equal(third.name, 'Tân Dậu Kim');
  assert.equal(third.change.name, 'Mậu Ngọ Hỏa');
  assert.ok(third.change.signs.includes('Tuần Không'));
  assert.equal(third.back, 'hồi đầu khắc');
  const [motion, hidden] = changeGuide(board);
  assert.match(motion, /hào 3.*Mậu Ngọ Hỏa.*hồi đầu khắc/i);
  assert.match(hidden, /Càn.*Thê Tài.*Giáp Dần.*hào 2.*Tân Hợi/);
});
