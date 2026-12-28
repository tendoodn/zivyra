// Vietnamese reference, adapted from doanguyen/lasotuvi (MIT). Branch 0 = Tý.
// No Chinese calendar conversion or iztro configuration is used by this profile.
import { names, grades } from './vn-tables.mjs';
const wrap = (n) => ((n % 12) + 12) % 12;
const houses = '命宫 父母 福德 田宅 官禄 仆役 迁移 疾厄 财帛 子女 夫妻 兄弟'.split(' ');
const elements = { K: 'Kim', T: 'Thủy', H: 'Hỏa', O: 'Thổ', M: 'Mộc' };
const napAm = (stem, branch) => 'KTHOM'[(Math.floor(stem / 2) + Math.floor((branch % 6) / 2)) % 5];
const classes = { K: '金四局', T: '水二局', H: '火六局', O: '土五局', M: '木三局' };
const number = { K: 4, T: 2, H: 6, O: 5, M: 3 };
export const gradeId = Object.freeze({ M: '庙', V: '旺', B: '平', H: '陷', Đ: '得' });
// Lộc, Quyền, Khoa, Kỵ. Canh and Nhâm differ across schools.
const transformations = [
  [2, 14, 4, 5],
  [6, 12, 1, 8],
  [3, 6, 57, 2],
  [8, 3, 6, 10],
  [9, 8, 62, 6],
  [4, 9, 12, 58],
  [5, 4, 3, 8],
  [10, 5, 58, 57],
  [12, 1, 7, 4],
  [14, 10, 8, 9],
];
// Expose a copy for separate year and decade readings, without changing natal placements.
export const transformHosts = (stem) => [...transformations[stem]];
const pair = (s, b) => ({ stem: s % 10, branch: wrap(b) });
const yearPair = (y) => pair(y - 4, y - 4);
export function natalForYear(year) {
  const { stem, branch } = yearPair(year);
  return elements[napAm(stem, branch)];
}
function pillars(n) {
  const { year, month } = n.effective,
    s = n.adjustedSolar;
  const jd = Date.UTC(s.year, s.month - 1, s.day) / 86400000 + 2440588;
  const day = pair(jd + 9, jd + 1);
  return {
    year: yearPair(year),
    month: pair(2 * yearPair(year).stem + month + 1, month + 1),
    day,
    hour: pair(2 * day.stem + n.branch, n.branch),
  };
}
export function majorPositions(d, cuc) {
  const steps = Math.ceil(d / cuc),
    gap = steps * cuc - d;
  const zi = 1 + steps + (gap % 2 ? -gap : gap),
    fu = 4 - zi;
  return [
    zi,
    zi + 4,
    zi - 5,
    zi - 4,
    zi - 3,
    zi - 1,
    fu,
    fu + 1,
    fu + 2,
    fu + 3,
    fu + 4,
    fu + 5,
    fu + 6,
    fu + 10,
  ].map(wrap);
}
function placements({ m, d, h, y, s, menh, than, dir, cuc }) {
  const loc = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0][s],
    ma = 2 - 3 * y;
  const khoi = [1, 0, 11, 9, 7, 0, 7, 6, 5, 3][s];
  const co = 2 + 3 * Math.floor((y + 1) / 3);
  const ring = (start, step) => Array.from({ length: 12 }, (_, i) => start + i * step);
  // ace8379 App.py orders Thai at -1 and Dưỡng at -2. Disputed, see R03 QA.
  const life = ring([8, 11, 5, 8, 2][cuc - 2], dir);
  [life[10], life[11]] = [life[11], life[10]];
  // Keep the source's stable 1-based IDs. Hóa markers are attached to their stars below.
  return [
    null,
    ...majorPositions(d, cuc),
    ...ring(y, 1),
    ...ring(loc, dir),
    ...life,
    loc - 1,
    loc + 1,
    11 - h,
    11 + h,
    [10, 3, 3, 10][y % 4] - dir * h,
    [2, 10, 1, 9][y % 4] + dir * h,
    10 - h,
    4 + h,
    khoi,
    8 - khoi,
    m + 3,
    11 - m,
    4 + y,
    10 - y,
    m + d + 2,
    12 - m - d,
    8 - h + d,
    6 + h - d,
    6 - y,
    6 + y,
    y + 9,
    y + 5,
    m + 8,
    m,
    m,
    loc + 8,
    loc + 5,
    ma + 7,
    3 - y,
    9 - y,
    6 + 2 * m,
    m + 6,
    10 - y,
    6 + h,
    2 + h,
    menh + y,
    than + y,
    menh + 5,
    menh + 7,
    4,
    10,
    null,
    null,
    null,
    null,
    co,
    co - 4,
    ma,
    [9, 1, 5][y % 3],
    [7, 4, 5, 2, 3, 9, 11, 9, 10, 6][s],
    [9, 8, 0, 11, 3, 2, 6, 5, 6, 5][s],
    [9, 10, 7, 4, 5, 6, 8, 3, 11, 2][s],
    [5, 6, 0, 5, 6, 8, 2, 6, 9, 10][s],
    ma + 3,
    ma + 2,
    loc + 3,
    y - m + h + 1,
    y + 1,
    loc,
  ];
}
export function vietChart(n) {
  const { month: m, day: d } = n.effective,
    h = n.branch;
  const canChi = pillars(n),
    { stem: s, branch: y } = canChi.year;
  const sex = n.genderForChart === 'male' ? 1 : -1,
    dir = sex * (s % 2 ? -1 : 1);
  const menh = wrap(m + 1 - h),
    than = wrap(m + 1 + h);
  const stemAt = (b) => (2 * s + 2 + wrap(b - 2)) % 10;
  const element = napAm(stemAt(menh), menh),
    cuc = number[element];
  const firstMinor = wrap(10 - 3 * y);
  const palaces = Array.from({ length: 12 }, (_, branch) => {
    const start = cuc + 10 * wrap(dir * (branch - menh));
    return {
      id: houses[wrap(branch - menh)],
      branch,
      stem: stemAt(branch),
      isMenh: branch === menh,
      isThan: branch === than,
      decade: [start, start + 9],
      minorYearBranch: wrap(y + sex * (branch - firstMinor)),
      tuan: wrap(branch - y + s - 10) < 2,
      triet: wrap(branch - 8 + 2 * (s % 5)) < 2,
      stars: [],
      oppositeBranch: wrap(branch + 6),
      trine: [wrap(branch + 4), wrap(branch + 8)],
    };
  });
  const positions = placements({ m, d, h, y, s, menh, than, dir, cuc });
  for (let ref = 1; ref <= 109; ref++) {
    if (ref >= 92 && ref <= 95) continue;
    const branch = wrap(positions[ref]),
      t = transformations[s].indexOf(ref);
    const marker = [94, 93, 92, 95][t];
    palaces[branch].stars.push({
      id: 'vn-' + ref,
      ref,
      type: ref <= 14 ? 'major' : 'minor',
      brightness: gradeId[grades[ref]?.[branch]] ?? null,
      transformation: '禄权科忌'[t] ?? null,
      marker: marker ?? null,
      markerBrightness: gradeId[grades[marker]?.[branch]] ?? null,
    });
  }
  const majors = (p) => p.stars.filter((a) => a.type === 'major');
  for (const p of palaces)
    p.borrowedStars = majors(p).length ? [] : majors(palaces[p.oppositeBranch]).map((a) => a.id);
  const stars = palaces.flatMap((p) => p.stars);
  if (stars.length !== 105 || stars.filter((a) => a.marker).length !== 4 || stars.some((a) => !names[a.ref]))
    throw Error('HOLD: sai bảng sao Việt');
  return {
    schemaVersion: 2,
    engineVersion: 'vn-lasotuvi-ace8379-r03',
    status: 'CANDIDATE_NOT_CERTIFIED',
    normalized: n,
    policyId: n.policyId,
    yearStem: s,
    yearBranch: y,
    canChi,
    polarity: s % 2 ? 'Âm' : 'Dương',
    natalElement: elements[napAm(s, y)],
    classElement: elements[element],
    fiveElementsClass: classes[element],
    soul: null,
    body: null,
    palaces,
    interpretation: null,
    warnings: ['Hồ sơ Việt thử nghiệm. Thứ tự Thai, Dưỡng, Mệnh chủ và Thân chủ chờ thẩm định.'],
  };
}
// Nominal lunar age, not Gregorian birthday or system clock.
export function annual(chart, age) {
  if (chart.engineVersion !== 'vn-lasotuvi-ace8379-r03' || !Number.isInteger(age) || age < 1 || age > 120)
    throw Error('HOLD: tiểu vận hỗ trợ tuổi mụ 1–120 ở hồ sơ Việt');
  const year = chart.normalized.effective.year + age - 1;
  const { stem, branch } = yearPair(year);
  return {
    year,
    age,
    stem,
    branch,
    minor: chart.palaces.find((p) => p.minorYearBranch === branch).branch,
    decade: chart.palaces.find((p) => age >= p.decade[0] && age <= p.decade[1])?.branch ?? null,
  };
}
