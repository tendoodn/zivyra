import { hexagramLessons } from '../src/changes.mjs';
// Trigrams indexed by yang bits, bottom line least significant.
export const symbols = ['Khôn', 'Chấn', 'Khảm', 'Đoài', 'Cấn', 'Ly', 'Tốn', 'Càn'];
// King Wen sequence, columns lower trigram, rows upper.
const order = [
  [2, 24, 7, 19, 15, 36, 46, 11],
  [16, 51, 40, 54, 62, 55, 32, 34],
  [8, 3, 29, 60, 39, 63, 48, 5],
  [45, 17, 47, 58, 31, 49, 28, 43],
  [23, 27, 4, 41, 52, 22, 18, 26],
  [35, 21, 64, 38, 56, 30, 50, 14],
  [20, 42, 59, 61, 53, 37, 57, 9],
  [12, 25, 6, 10, 33, 13, 44, 1],
];
const names =
  'Càn|Khôn|Truân|Mông|Nhu|Tụng|Sư|Tỷ|Tiểu Súc|Lý|Thái|Bĩ|Đồng Nhân|Đại Hữu|Khiêm|Dự|Tùy|Cổ|Lâm|Quán|Phệ Hạp|Bí|Bác|Phục|Vô Vọng|Đại Súc|Di|Đại Quá|Khảm|Ly|Hàm|Hằng|Độn|Đại Tráng|Tấn|Minh Di|Gia Nhân|Khuê|Kiển|Giải|Tổn|Ích|Quải|Cấu|Tụy|Thăng|Khốn|Tỉnh|Cách|Đỉnh|Chấn|Cấn|Tiệm|Quy Muội|Phong|Lữ|Tốn|Đoài|Hoán|Tiết|Trung Phu|Tiểu Quá|Ký Tế|Vị Tế'.split(
    '|',
  );
// Traditional headings transcribed from the book index. See evidence/r25/zhou.csv.
export const zhouNames = Object.freeze(
  '乾 坤 屯 蒙 需 訟 師 比 小畜 履 泰 否 同人 大有 謙 豫 隨 蠱 臨 觀 噬嗑 賁 剝 復 无妄 大畜 頤 大過 坎 離 咸 恒 遯 大壯 晉 明夷 家人 睽 蹇 解 損 益 夬 姤 萃 升 困 井 革 鼎 震 艮 漸 歸妹 豐 旅 巽 兌 渙 節 中孚 小過 既濟 未濟'.split(
    ' ',
  ),
);
export function figure(bits) {
  const tri = (i) => bits[i] + 2 * bits[i + 1] + 4 * bits[i + 2];
  const lo = tri(0),
    hi = tri(3),
    id = order[hi][lo];
  return {
    lo,
    hi,
    id,
    bits,
    title: 'Quẻ ' + id + ' · ' + names[id - 1],
    pair: 'Thượng ' + symbols[hi] + ' · Hạ ' + symbols[lo],
    text: hexagramLessons[id],
  };
}
export function cast(values) {
  if (!Array.isArray(values) || values.length !== 6 || ![...values].every((x) => [6, 7, 8, 9].includes(x)))
    throw Error('Cần đủ sáu hào, mỗi hào từ 6 đến 9.');
  const moving = values.flatMap((v, i) => (v === 6 || v === 9 ? [i + 1] : []));
  const b = values.map((x) => x % 2);
  return {
    values,
    moving,
    main: figure(b),
    support: figure([b[1], b[2], b[3], b[2], b[3], b[4]]),
    next: moving.length ? figure(b.map((x, i) => x ^ moving.includes(i + 1))) : null,
  };
}
export function fromCoins(coins) {
  if (!Array.isArray(coins) || coins.length !== 18 || ![...coins].every((x) => x === 2 || x === 3))
    throw Error('Lượt gieo không hợp lệ.');
  return {
    ...cast(Array.from({ length: 6 }, (_, i) => coins.slice(3 * i, 3 * i + 3).reduce((a, b) => a + b))),
    coins,
  };
}
export function throwCoins() {
  return fromCoins(Array.from(crypto.getRandomValues(new Uint8Array(18)), (b) => 2 + (b & 1)));
}
export function analyzeSim(input) {
  const s = input
    .trim()
    .replace(/[ .()-]/g, '')
    .replace(/^\+84/, '0');
  if (!/^0[35789]\d{8}$/.test(s))
    return ['Cần 10 chữ số di động Việt Nam, bắt đầu bằng 03, 05, 07, 08 hoặc 09.'];
  const results = [];
  const repeat = s.match(/(\d)\1{2,}$/)?.[0];
  if (repeat) results.push('Đuôi lặp ' + repeat.length + ' số · ' + repeat);
  const end = s.slice(-4);
  if (end[0] !== end[1] && end.slice(0, 2) === end.slice(2)) results.push('Cặp lặp · ' + end);
  if (end[0] !== end[1] && end === end.split('').reverse().join('')) results.push('Cặp đảo · ' + end);
  for (let n = s.length; n >= 3; n--) {
    const t = s.slice(-n);
    if ([...t].every((x, i) => +x === +t[0] + i)) {
      results.push('Đuôi tiến liên tiếp · ' + t);
      break;
    }
  }
  for (let n = s.length; n >= 5; n--) {
    const t = s.slice(-n);
    if (new Set(t).size > 1 && t === [...t].reverse().join('')) {
      results.push('Đối xứng · ' + t);
      break;
    }
  }
  return results.length
    ? results
    : ['Đuôi số này không có mẫu lặp, tiến, đảo hoặc đối xứng theo các tiêu chí trên.'];
}
