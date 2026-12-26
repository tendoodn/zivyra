// Adapted from littleduckcoding/horoscope 16b2622 (Apache-2.0, docs/horoscope-Apache-2.0.txt).
// Changed to JS with zero-based branches and explicit years. Comparison only.
import { majorPositions } from './vn-profile.mjs';
import { names, grades } from './vn-tables.mjs';

const wrap = (n) => ((n % 12) + 12) % 12;
const elements = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
const sounds = [
  'Hải Trung Kim',
  'Lư Trung Hỏa',
  'Đại Lâm Mộc',
  'Lộ Bàng Thổ',
  'Kiếm Phong Kim',
  'Sơn Đầu Hỏa',
  'Giản Hạ Thủy',
  'Thành Đầu Thổ',
  'Bạch Lạp Kim',
  'Dương Liễu Mộc',
  'Tuyền Trung Thủy',
  'Ốc Thượng Thổ',
  'Tích Lịch Hỏa',
  'Tùng Bách Mộc',
  'Trường Lưu Thủy',
  'Sa Trung Kim',
  'Sơn Hạ Hỏa',
  'Bình Địa Mộc',
  'Bích Thượng Thổ',
  'Kim Bạch Kim',
  'Phúc Đăng Hỏa',
  'Thiên Hà Thủy',
  'Đại Trạch Thổ',
  'Thoa Xuyến Kim',
  'Tang Đố Mộc',
  'Đại Khê Thủy',
  'Sa Trung Thổ',
  'Thiên Thượng Hỏa',
  'Thạch Lựu Mộc',
  'Đại Hải Thủy',
];
// Lộc, Quyền, Khoa, Kỵ in this source, including Canh and Nhâm.
const changes = [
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
const transformed = (positions, stem) => changes[stem].map((id) => positions[id]);

export function referenceNatal(n) {
  if (n.profile !== 'vn') return null;
  // Reuse UTC+7 and birth-time normalization, retain the original leap month.
  const { year, month: m, day } = n.lunar,
    h = n.branch;
  const s = (year - 4) % 10,
    y = wrap(year - 4);
  const menh = wrap(m + 1 - h),
    than = wrap(m + 1 + h);
  const group = [1, 1, 2, 2, 4, 4, 3, 3, 5, 5, 2, 2][menh];
  const num = [4, 2, 6, 5, 3][(s + group) % 5];
  const cuc = [null, null, 'Thủy nhị cục', 'Mộc tam cục', 'Kim tứ cục', 'Thổ ngũ cục', 'Hỏa lục cục'][num];
  const napAm = sounds[Math.floor(((((year - 1984) % 60) + 60) % 60) / 2)];
  const delta = elements.indexOf(cuc.split(' ')[0]) - elements.indexOf(napAm.split(' ').at(-1));
  const relation = [
    'Mệnh Cục bình hòa',
    'Mệnh sinh Cục',
    'Mệnh khắc Cục',
    'Cục khắc Mệnh',
    'Cục sinh Mệnh',
  ][(delta + 5) % 5];
  const dir = (n.genderForChart === 'male' ? 1 : -1) * (s % 2 ? -1 : 1);
  const start = [8, 11, 5, 8, 2][num - 2];
  const major = majorPositions(day, num);
  const positions = {
    ...[null, ...major],
    57: wrap(10 - h),
    58: wrap(4 + h),
    61: wrap(m + 3),
    62: wrap(11 - m),
  };
  return {
    year,
    menh,
    than,
    cuc,
    napAm,
    relation,
    soul: names[[9, 10, 27, 58, 2, 4, 14, 4, 2, 58, 27, 10][menh]],
    body: names[[55, 11, 12, 3, 57, 6, 56, 11, 12, 3, 57, 6][y]],
    thai: wrap(start - 2 * dir),
    duong: wrap(start - dir),
    major,
    grades: major.map((branch, i) => (i === 6 ? 'MBMBVĐMĐMBVĐ' : grades[i + 1])[branch]).join(''),
    positions,
    hoa: transformed(positions, s),
  };
}

const annualIds = [15, 17, 23, 70, 69, 98, 78, 79, 27, 52, 51, 59, 60, 94, 93, 92, 95];
export function flowStars(ref, year) {
  if (!ref || !Number.isInteger(year) || year < ref.year || year >= ref.year + 120)
    throw RangeError('Năm đối chiếu ngoài phạm vi tuổi mụ 1–120.');
  const y = wrap(year - 4),
    s = (year - 4) % 10;
  const loc = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0][s];
  const branches = [
    y,
    y + 2,
    y + 8,
    y + 6,
    6 - y,
    2 - 3 * y,
    9 - 3 * y,
    3 - y,
    loc,
    loc + 1,
    loc - 1,
    [1, 0, 11, 11, 1, 0, 6, 6, 3, 3][s],
    [7, 8, 9, 9, 7, 8, 2, 2, 5, 5][s],
    ...transformed(ref.positions, s),
  ];
  return annualIds.map((id, i) => ({ name: names[id], branch: wrap(branches[i]) }));
}

// A transformation may land in the same palace on a different host star.
export function compareNatal(chart) {
  const ref = referenceNatal(chart.normalized);
  if (!ref) return null;
  const rows = [];
  const add = (name, main, reference, host = null, otherHost = null) => {
    rows.push({
      name,
      main,
      reference,
      host,
      otherHost,
      different: main !== reference || host !== otherHost,
    });
  };
  const palaces = chart.palaces;
  add('Mệnh', palaces.find((p) => p.isMenh).branch, ref.menh);
  add('Thân', palaces.find((p) => p.isThan).branch, ref.than);
  for (const [i, id] of [49, 50].entries()) {
    const palace = palaces.find((p) => p.stars.some((s) => s.ref === id));
    add(names[id], palace.branch, [ref.thai, ref.duong][i]);
  }
  const hosts = changes[(ref.year - 4) % 10];
  for (const [i, id] of [94, 93, 92, 95].entries()) {
    const palace = palaces.find((p) => p.stars.some((s) => s.marker === id));
    const star = palace.stars.find((s) => s.marker === id);
    add(names[id], palace.branch, ref.hoa[i], names[star.ref], names[hosts[i]]);
  }
  return { ref, rows };
}
