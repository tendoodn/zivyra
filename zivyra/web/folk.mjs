import { elements } from '../src/four-pillars.mjs';
import { natalForYear } from '../src/vn-profile.mjs';
import { symbols, analyzeSim } from './oracle.mjs';
import { maiHoa, trigramElement } from './iching.mjs';
import { BRANCH_VN as chi, STEM_VN as can } from './labels.mjs';
const yearName = (y) => can[(y - 4) % 10] + ' ' + chi[(y - 4) % 12];
function checkYear(year) {
  if (!Number.isInteger(year) || year < 1900 || year > 2099)
    throw Error('Hãy nhập năm âm lịch từ 1900 đến 2099.');
}
export function folkYear(birth, year) {
  checkYear(birth);
  checkYear(year);
  const age = year - birth + 1;
  if (age < 10) throw Error('Chọn năm xem từ 10 tuổi mụ trở đi để tính đủ ba phép.');
  const start = [2, 11, 8, 5][(birth - 4) % 4];
  const cycle = [start, (start + 1) % 12, (start + 2) % 12];
  return {
    age,
    kim: { 1: 'Thân', 3: 'Thê', 6: 'Tử', 8: 'Súc' }[age % 9] || null,
    cycle: cycle.map((i) => chi[i]),
    tai: cycle.indexOf((year - 4) % 12) + 1,
    house: (Math.floor(age / 10) - 1 + (age % 10)) % 6,
  };
}
const directions = ['Tây Nam', 'Đông', 'Bắc', 'Tây', 'Đông Bắc', 'Nam', 'Đông Nam', 'Tây Bắc'];
const energy = ['Phục Vị', 'Họa Hại', 'Tuyệt Mệnh', 'Thiên Y', 'Sinh Khí', 'Lục Sát', 'Ngũ Quỷ', 'Diên Niên'];
export function cungPhi(year, gender) {
  checkYear(year);
  if (!['male', 'female'].includes(gender)) throw Error('Chọn giới tính theo quy ước cung phi.');
  const male = gender === 'male',
    yy = year % 100;
  const value = male ? (year < 2000 ? 100 : 99) - yy : yy + (year < 2000 ? -4 : 6);
  const digit = ((value % 9) + 9) % 9 || 9;
  const n = digit === 5 ? (male ? 2 : 8) : digit;
  const code = [null, 2, 0, 1, 6, null, 7, 3, 4, 5][n];
  return {
    code,
    n,
    digit,
    name: symbols[code],
    group: [1, 3, 4, 9].includes(n) ? 'Đông' : 'Tây',
    element: elements[trigramElement[code]],
    directions: [4, 3, 7, 0, 2, 6, 5, 1].map((i) => directions[code ^ i] + ' · ' + energy[i]),
  };
}
export function numberReading(input, plate, owner) {
  const clean = input.toUpperCase().trim();
  const digits = plate
    ? clean.match(/^(?:\d{2}[- ]?[A-Z](?:[A-Z0-9])?[- ]+)?(\d{3}\.?\d{2}|\d{4})$/)?.[1].replace('.', '')
    : clean.replace(/[ .()-]/g, '').replace(/^\+84/, '0');
  if (plate && !digits)
    throw Error(
      'Nhập 4 hoặc 5 số đăng ký, hoặc ghi đủ như 51K-678.39. Tách phần sê-ri bằng dấu gạch hoặc khoảng trắng.',
    );
  if (!plate && !/^0[35789]\d{8}$/.test(digits)) throw Error(analyzeSim(input)[0]);
  const raw = [...digits].map(Number),
    length = raw.length;
  const even = raw.filter((x) => x % 2 === 0).length;
  const seq = raw.map((x) => [2, 4, 1, 0, 3][x % 5]);
  const counts = elements.map((_, i) => seq.filter((e) => e === i).length);
  const lead = seq.findLast((e) => counts[e] === Math.max(...counts));
  const distance = (a, b) => (b - a + 5) % 5;
  const edges = seq.slice(1).map((e, i) => distance(seq[i], e));
  const sheng = edges.filter((n) => n === 1 || n === 4).length,
    ke = edges.filter((n) => n === 2 || n === 3).length;
  const sum = raw.reduce((a, b) => a + b),
    first = raw.slice(0, Math.floor(length / 2)).reduce((a, b) => a + b);
  const oracle = maiHoa(first, sum - first, sum);
  let personal = null,
    ownerText = '';
  if (owner) {
    checkYear(owner);
    const natal = elements.indexOf(natalForYear(owner));
    const index = (e) => [80, 100, 0, 50, 50][distance(e, natal)];
    personal = (3 * index(lead) + index(seq.at(-1))) / 4;
    ownerText =
      'Nạp âm ' +
      yearName(owner) +
      ' thuộc ' +
      elements[natal] +
      '. Hành chủ đạo ' +
      elements[lead] +
      ' ' +
      ['đồng hành với', 'sinh', 'khắc', 'chịu khắc từ', 'nhận sinh từ'][distance(lead, natal)] +
      ' mệnh. Hành cuối là ' +
      elements[seq.at(-1)] +
      '.';
  }
  const parts = [
    Math.min(100, (250 * Math.min(even, length - even)) / length),
    50 + (50 * (sheng - ke)) / edges.length,
    personal,
    [80, 100, 0, 60, 40][oracle.delta],
    plate ? (sum % 10 === 9 ? 100 : sum % 10 === 8 ? 80 : sum % 10 === 0 ? 0 : 50) : null,
  ];
  const weights = plate ? [20, 20, 25, 25, 10] : [20, 25, 25, 30, 0];
  const total = weights.reduce((a, w, i) => a + (parts[i] === null ? 0 : w), 0);
  const score = Math.round(parts.reduce((a, s, i) => a + (s ?? 0) * weights[i], 0) / total);
  return {
    digits,
    even,
    seq: seq.map((e) => elements[e]),
    lead: elements[lead],
    sheng,
    ke,
    oracle,
    parts,
    weights,
    ownerText,
    score,
    nut: plate ? sum % 10 : null,
    sum,
  };
}
export function folkText(key, fields) {
  const value = (name) => fields.querySelector('[name="' + name + '"]')?.value;
  const birth = Number(value('birth'));
  if (key === 'xem-tuoi') {
    const year = +value('year'),
      r = folkYear(birth, year);
    return [
      yearName(year) + ' · ' + r.age + ' tuổi mụ',
      'Sinh năm ' + yearName(birth) + '. Tính cả năm sinh là một tuổi, qua Tết tăng một tuổi.',
      'Kim Lâu · ' +
        r.age +
        ' chia 9 dư ' +
        (r.age % 9) +
        ', ' +
        (r.kim ? 'ứng Kim Lâu ' + r.kim : 'không phạm theo cách chia 9') +
        '. Dân gian còn có cách xét số cuối tuổi, dễ cho kết quả khác.',
      'Tam Tai · Tuổi ' +
        chi[(birth - 4) % 12] +
        ' xét ba năm ' +
        r.cycle.join(', ') +
        '. Năm này ' +
        (r.tai ? 'là năm thứ ' + r.tai : 'nằm ngoài ba chi ấy') +
        '.',
      'Hoang Ốc · ' +
        ['Nhất Cát', 'Nhì Nghi', 'Tam Địa Sát', 'Tứ Tấn Tài', 'Ngũ Thọ Tử', 'Lục Hoang Ốc'][r.house] +
        ([0, 1, 3].includes(r.house) ? ' (thuận theo tục lệ).' : ' (theo tục lệ thường cân nhắc thêm).') +
        ' Lấy 10 tuổi ở Nhất Cát, mỗi chục tuổi tiến một cung rồi đếm tiếp phần lẻ.',
      'Cưới hỏi thường xét Kim Lâu của cô dâu. Làm nhà xét tuổi người đứng ra lo việc. Nên bàn kỹ điều kiện của gia đình trước khi chọn năm.',
    ];
  }
  if (key === 'cung-phi') {
    const p = cungPhi(birth, value('gender')),
      other = Number(value('other'));
    const lines = [
      'Cung ' + p.name + ' · ' + p.element + ' · ' + p.group + ' tứ mệnh',
      yearName(birth) +
        ' có nạp âm hành ' +
        natalForYear(birth) +
        '. Số cung phi ' +
        p.digit +
        (p.digit === 5 ? ' quy về ' + p.n : '') +
        '. Nạp âm căn cứ can chi, cung phi còn xét giới tính.',
      'Bốn hướng thuận theo Bát Trạch',
      ...p.directions.slice(0, 4),
      'Bốn hướng cần cân nhắc',
      ...p.directions.slice(4),
    ];
    if (other) {
      const q = cungPhi(other, value('gender2'));
      lines.push(
        'Đối chiếu với ' +
          yearName(other) +
          ' · Cung ' +
          q.name +
          ' gặp ' +
          p.name +
          ' thành ' +
          energy[p.code ^ q.code] +
          '. Đây là quan hệ hai quái. Tình nghĩa vẫn do cách hai người đối đãi với nhau.',
      );
    }
    return lines;
  }
  const plate = key === 'bien-so',
    input = value('digits'),
    r = numberReading(input, plate, birth);
  return [
    plate ? 'Dãy đăng ký · ' + r.digits : 'Dấu ấn dãy số',
    ...(plate ? [] : analyzeSim(input)),
    'Chỉ số ZIVYRA · ' +
      r.score +
      '/100. Dùng để so các dãy cùng loại và cùng điều kiện, không biểu thị xác suất hay giá trị mua bán.',
    r.even +
      ' số chẵn (âm), ' +
      (r.digits.length - r.even) +
      ' số lẻ (dương). Theo Hà Đồ · ' +
      r.seq.join(' · ') +
      '. Chủ đạo ' +
      r.lead +
      '. ' +
      r.sheng +
      ' cặp sinh, ' +
      r.ke +
      ' cặp khắc, còn lại đồng hành.',
    ...(r.ownerText ? [r.ownerText] : []),
    ...(plate ? ['Tổng ' + r.sum + ' · ' + r.nut + ' nút. Chỉ tính phần đăng ký.'] : []),
    r.oracle.main.title + ' · động hào ' + r.oracle.moving[0] + ' → ' + r.oracle.next.title,
    r.oracle.method,
    r.oracle.main.text,
    r.oracle.next.text,
    'Điểm thành phần và trọng số',
    ...r.parts.flatMap((s, i) =>
      s === null
        ? []
        : [
            ['Âm dương', 'Ngũ hành', 'Nạp âm', 'Thể Dụng', 'Số nút'][i] +
              ' · ' +
              s.toFixed(1) +
              '/100 × ' +
              r.weights[i],
          ],
    ),
    'Lấy trung bình theo trọng số đang dùng. Bỏ phần nạp âm nếu thiếu năm sinh. Xem quy ước chi tiết ở Nguồn & phương pháp.',
  ];
}
