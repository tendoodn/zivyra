// Adapted from littleduckcoding/horoscope 16b2622 (Apache-2.0, docs/horoscope-Apache-2.0.txt).
// Changed to JS with zero-based branches and explicit years. Comparison only.
import { gradeId, majorPositions, vietChart } from './vn-profile.mjs';
import { names, grades, bacSiCycle, thaiTueCycle, lifeCycle } from './vn-tables.mjs';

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

const classNames = [null, null, 'Thủy nhị cục', 'Mộc tam cục', 'Kim tứ cục', 'Thổ ngũ cục', 'Hỏa lục cục'];
const gradeCode = new Map(Object.entries(gradeId).map(([code, id]) => [id, code]));
function elementRelation(natal, group) {
  const delta = elements.indexOf(group) - elements.indexOf(natal);
  return ['Mệnh Cục bình hòa', 'Mệnh sinh Cục', 'Mệnh khắc Cục', 'Cục khắc Mệnh', 'Cục sinh Mệnh'][
    (delta + 5) % 5
  ];
}

// Comparison only. lasotuvi ace8379 AmDuong.sinhKhac[3][4] returns +1.
// Preserve that asymmetric entry and flag disagreement. Never feed it to chapters.
function boardSummary(chart) {
  const { natalElement: element, classElement: group, palaces } = chart;
  const major = Array(14);
  const codes = Array(14);
  for (const p of palaces)
    for (const star of p.stars) {
      if (star.type !== 'major') continue;
      major[star.ref - 1] = p.branch;
      codes[star.ref - 1] = gradeCode.get(star.brightness) ?? '-';
    }
  return {
    element,
    cuc: classNames.find((name) => name?.startsWith(group)),
    relation: element === 'Thủy' && group === 'Hỏa' ? 'Mệnh sinh Cục' : elementRelation(element, group),
    major,
    grades: codes.join(''),
  };
}
function compareMajors(current, original, ref) {
  const main = boardSummary(current);
  const origin = current === original ? main : boardSummary(original);
  const { major, grades, cuc, relation } = ref;
  const reference = { major, grades, cuc, relation, element: ref.napAm.split(' ').at(-1) };
  const stars = major.map((branch, i) => ({
    name: names[i + 1],
    monthMoved: origin.major[i] !== main.major[i],
    monthGradeChanged: origin.grades[i] !== main.grades[i],
    schoolMoved: origin.major[i] !== branch,
    schoolGradeChanged: origin.grades[i] === '-' || grades[i] === '-' ? null : origin.grades[i] !== grades[i],
  }));
  return { main, origin, reference, stars };
}

// Tables shared by natal and annual placements in horoscope.
const locTon = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
const khoi = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
const viet = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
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
  const cuc = classNames[num];
  const napAm = sounds[Math.floor(((((year - 1984) % 60) + 60) % 60) / 2)];
  const relation = elementRelation(napAm.split(' ').at(-1), cuc.split(' ')[0]);
  const dir = (n.genderForChart === 'male' ? 1 : -1) * (s % 2 ? -1 : 1);
  const start = [8, 11, 5, 8, 2][num - 2];
  const major = majorPositions(day, num);
  const positions = {
    ...[null, ...major],
    27: locTon[s],
    51: wrap(locTon[s] - 1),
    52: wrap(locTon[s] + 1),
    53: wrap(11 - h),
    54: wrap(11 + h),
    // sao.py starts Linh at Tuất and Hỏa at Mão for Sửu/Tỵ/Dậu.
    55: wrap([10, 10, 3, 10][y % 4] - dir * h),
    56: wrap([2, 3, 1, 9][y % 4] + dir * h),
    57: wrap(10 - h),
    58: wrap(4 + h),
    59: khoi[s],
    60: viet[s],
    61: wrap(m + 3),
    62: wrap(11 - m),
    63: wrap(4 + y),
    64: wrap(10 - y),
    69: wrap(6 - y),
    70: wrap(6 + y),
    78: wrap(9 - 3 * y),
    79: wrap(3 - y),
    80: wrap(9 - y),
    98: wrap(2 - 3 * y),
    86: wrap(menh - y),
    87: wrap(than + y),
    100: [7, 4, 5, 2, 3, 9, 11, 9, 10, 6][s],
    101: [9, 8, 0, 11, 3, 2, 6, 5, 6, 5][s],
    104: wrap(5 - 3 * y),
    105: wrap(4 - 3 * y),
    // Both reference stars advance one branch per original lunar month.
    81: wrap(m + 7),
    82: wrap(m + 6),
    84: wrap(6 + h),
    85: wrap(2 + h),
  };
  // SaoGiaiThan delegates to SaoPhuongCac in the pinned horoscope source.
  positions[83] = positions[64];
  // Horoscope puts Thai before Dưỡng. Keep the opposite lasotuvi order intact.
  lifeCycle.forEach((id, i) => {
    positions[id] = wrap(start + dir * i);
  });
  // SaoThaiTue through SaoTrucPhu. The flow year never enters natal positions.
  thaiTueCycle.forEach((id, i) => {
    positions[id] = wrap(y + i);
  });
  // SaoThienDuc follows SaoPhucDuc, SaoNguyetDuc follows SaoTuPhu.
  positions[71] = positions[24];
  positions[72] = positions[20];
  // SaoBacSy co-locates with SaoLocTon. SaoQuanPhur (38) ends the cycle.
  bacSiCycle.forEach((id, i) => {
    positions[id] = wrap(locTon[s] + dir * i);
  });
  positions[65] = wrap(positions[61] + day - 1);
  positions[66] = wrap(positions[62] - day + 1);
  positions[67] = wrap(positions[57] + day - 2);
  positions[68] = wrap(positions[58] - day + 2);
  return {
    year,
    menh,
    than,
    cuc,
    napAm,
    relation,
    soul: names[[9, 10, 27, 58, 2, 4, 14, 4, 2, 58, 27, 10][menh]],
    body: names[[55, 11, 12, 3, 57, 6, 56, 11, 12, 3, 57, 6][y]],
    thai: positions[49],
    duong: positions[50],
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
  const loc = locTon[s];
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
    khoi[s],
    viet[s],
    ...transformed(ref.positions, s),
  ];
  return annualIds.map((id, i) => ({ ref: id, name: names[id], branch: wrap(branches[i]) }));
}

// A different month and a different transformation table can affect the same row.
// Compare each separately, holding the other factor fixed.
function project(palaces) {
  const rows = ['isMenh', 'isThan'].map((flag) => ({
    branch: palaces.find((p) => p[flag]).branch,
    host: null,
  }));
  for (const id of [49, 50, 94, 93, 92, 95]) {
    const matches = (s) => s.ref === id || s.marker === id;
    const palace = palaces.find((p) => p.stars.some(matches));
    rows.push({ branch: palace.branch, host: id < 92 ? null : names[palace.stars.find(matches).ref] });
  }
  return rows;
}
const minorIds = [61, 62, 57, 58, 59, 60, 63, 64, 65, 66, 67, 68, 84, 85];
const maleficIds = [53, 54, 52, 51, 56, 55];
const wealthIds = [27, ...bacSiCycle];
const yearStarIds = [98, 78, 79, 80, 104, 105];
const khocHuIds = [69, 70];
const comparedIds = [
  86, 87,
  100,
  101,
  83,
  81,
  82,
  71,
  72,
  ...khocHuIds,
  ...yearStarIds,
  ...minorIds,
  ...maleficIds,
  ...wealthIds,
  ...thaiTueCycle,
  ...lifeCycle,
];
// horoscope sao.py uses 1-based enum TI = Tý, TY = Tỵ.
// A missing grade stays null, including when both sources omit it.
const referenceGrades = {
  17: 'HHĐĐHHHHĐĐHH',
  23: 'HHĐĐHHHHĐĐHH',
  27: 'M-MM-ĐM-BB-Đ',
  30: 'HHĐĐHHHHĐĐHH',
  36: 'HHĐĐHHHHĐĐHH',
  51: 'HĐHHĐHHĐHHĐH',
  52: 'HĐHHĐHHĐHHĐH',
  53: 'HHĐHHĐHHĐHHĐ',
  54: 'HHĐHHĐHHĐHHĐ',
  55: 'HHĐĐĐĐĐHHHHH',
  56: 'HHĐĐĐĐĐHHHHH',
  57: 'HĐHHĐĐHĐHĐĐH',
  58: 'ĐĐHHĐHHĐHHĐĐ',
  69: 'ĐHĐHHHĐHĐHHH',
  70: 'ĐHĐHHHĐHĐHHH',
  98: '--Đ--Đ--H--H',
};
function compareMinors(chart, original, ref) {
  function selected(board) {
    const values = new Map();
    for (const { branch, stars } of board.palaces)
      for (const s of stars)
        if (comparedIds.includes(s.ref))
          values.set(s.ref, { branch, grade: gradeCode.get(s.brightness) ?? null });
    return values;
  }
  const current = selected(chart);
  const base = chart === original ? current : selected(original);
  const compare = (id) => {
    const main = current.get(id),
      origin = base.get(id);
    const branch = ref.positions[id];
    const code = referenceGrades[id]?.[branch];
    const reference = { branch, grade: code && code !== '-' ? code : null };
    return {
      id,
      name: names[id],
      main,
      origin,
      reference,
      monthMoved: main.branch !== origin.branch,
      schoolMoved: origin.branch !== branch,
      schoolGradeChanged:
        origin.grade === null || reference.grade === null ? null : origin.grade !== reference.grade,
    };
  };
  const minors = minorIds.map(compare);
  const [khoi, viet] = [59, 60].map((id) => minors.find((s) => s.id === id));
  const khoiViet =
    !khoi.schoolMoved && !viet.schoolMoved
      ? 'same'
      : khoi.origin.branch === viet.reference.branch && viet.origin.branch === khoi.reference.branch
        ? 'swapped'
        : 'different';
  const stars = wealthIds.map(compare);
  function direction(side) {
    const ring = stars.slice(1).map((star) => star[side].branch);
    if (ring[0] !== stars[0][side].branch) return null;
    return [1, -1].find((d) => ring.every((v, i) => v === wrap(ring[0] + d * i))) ?? null;
  }
  const thaiTue = thaiTueCycle.map(compare);
  const wealth = {
    stars,
    control: thaiTue.find((s) => s.id === 19),
    directions: { main: direction('main'), origin: direction('origin'), reference: direction('reference') },
  };
  return {
    minors,
    malefics: maleficIds.map(compare),
    khoiViet,
    wealth,
    thaiTue,
    life: lifeCycle.map(compare),
    yearStars: yearStarIds.map(compare),
    taiTho: [86, 87].map(compare),
    quanPhuc: [100, 101].map(compare),
    phuong: [83, 64].map(compare),
    giai: [81, 82].map(compare),
    duc: [71, 72].map(compare),
    khocHu: khocHuIds.map(compare),
  };
}
export function compareNatal(chart) {
  const n = chart.normalized;
  const ref = referenceNatal(n);
  if (!ref) return null;
  const shifted = n.effective.month !== n.lunar.month || n.effective.year !== n.lunar.year;
  const main = project(chart.palaces);
  const original = shifted ? vietChart({ ...n, effective: n.lunar }) : chart;
  const origin = shifted ? project(original.palaces) : main;
  const labels = ['Mệnh', 'Thân', ...[49, 50, 94, 93, 92, 95].map((id) => names[id])];
  const other = [ref.menh, ref.than, ref.thai, ref.duong, ...ref.hoa];
  const stem = (ref.year - 4) % 10;
  const rows = labels.map((name, i) => {
    const { branch, host } = main[i];
    const original = origin[i];
    const reference = other[i],
      otherHost = i < 4 ? null : names[changes[stem][i - 4]];
    return {
      name,
      main: branch,
      reference,
      host,
      otherHost,
      origin: original.branch,
      originHost: original.host,
      different: branch !== reference || host !== otherHost,
      monthChanged: branch !== original.branch || host !== original.host,
      schoolChanged: original.branch !== reference || original.host !== otherHost,
    };
  });
  return {
    ref,
    rows,
    stem,
    shifted,
    majors: compareMajors(chart, original, ref),
    ...compareMinors(chart, original, ref),
  };
}
