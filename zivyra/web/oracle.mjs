// Trigrams indexed by yang bits, bottom line least significant.
const symbols = ['Khôn', 'Chấn', 'Khảm', 'Đoài', 'Cấn', 'Ly', 'Tốn', 'Càn'];
const prompts = [
  'Lắng nghe trước khi nhận thêm trách nhiệm.',
  'Chọn một bước khởi đầu vừa sức.',
  'Nhận diện rủi ro và tìm người có kinh nghiệm.',
  'Chia sẻ điều làm bạn vui với người liên quan.',
  'Tạm dừng để nhìn rõ giới hạn của mình.',
  'Kiểm tra điều mình biết và điều còn phỏng đoán.',
  'Thử một thay đổi nhỏ và theo dõi tác động.',
  'Chủ động nói rõ mục tiêu và cam kết của mình.',
];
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
export function cast(values) {
  if (values.length !== 6 || !values.every((x) => [6, 7, 8, 9].includes(x))) throw Error('Cần đủ sáu hào');
  const moving = values.flatMap((v, i) => (v === 6 || v === 9 ? [i + 1] : []));
  function read(change) {
    const bits = values.map((x, i) => x % 2 ^ (change && moving.includes(i + 1)));
    const tri = (i) => bits[i] + 2 * bits[i + 1] + 4 * bits[i + 2];
    const lo = tri(0),
      hi = tri(3),
      id = order[hi][lo];
    return {
      id,
      bits,
      title: 'Quẻ ' + id + ' · ' + names[id - 1],
      pair: 'Thượng ' + symbols[hi] + ' · Hạ ' + symbols[lo],
      text: prompts[lo] + (lo === hi ? '' : ' ' + prompts[hi]),
    };
  }
  return { values, moving, main: read(false), next: moving.length ? read(true) : null };
}
export function throwCoins() {
  const coins = crypto.getRandomValues(new Uint8Array(18));
  return cast(
    Array.from({ length: 6 }, (_, i) =>
      coins.slice(i * 3, i * 3 + 3).reduce((sum, x) => sum + 2 + (x & 1), 0),
    ),
  );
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
