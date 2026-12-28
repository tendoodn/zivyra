// Four Pillars is separate from natal Tử Vi and from the civil almanac.
// Hidden stems in lunar-javascript 1.7.7 LunarUtil.ZHI_HIDE_GAN order, 0 = Giáp.
const hidden = [
  [9],
  [5, 9, 7],
  [0, 2, 4],
  [1],
  [4, 1, 9],
  [2, 6, 4],
  [3, 5],
  [5, 3, 1],
  [6, 8, 4],
  [7],
  [4, 7, 3],
  [8, 0],
];
const tenths = [[], [10], [7, 3], [6, 3, 1]];
export const elements = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
const group = (x) => Math.floor(x / 2);
export function elementDistance(day, other) {
  return (group(other) - group(day) + 5) % 5;
}
export function tenGod(day, other) {
  const roles = [
    ['Tỷ Kiên', 'Kiếp Tài'],
    ['Thực Thần', 'Thương Quan'],
    ['Thiên Tài', 'Chính Tài'],
    ['Thất Sát', 'Chính Quan'],
    ['Thiên Ấn', 'Chính Ấn'],
  ];
  return roles[elementDistance(day, other)][(day + other) % 2];
}
// At 23h both schools advance the hour stem. Only the day pillar is optional.
// Never advance the moment used to evaluate the solar term.
export function birthPillars(pillars, hour, policy) {
  if (!['zi', 'midnight'].includes(policy)) throw Error('Mốc đổi ngày không hợp lệ');
  if (hour !== 23) return pillars;
  const [y, m, d] = pillars;
  const next = { stem: (d.stem + 1) % 10, branch: (d.branch + 1) % 12 };
  return [y, m, policy === 'zi' ? next : d, { stem: (next.stem * 2) % 10, branch: 0 }];
}
export function assessPillars(pillars) {
  const day = pillars[2].stem;
  const scores = elements.map(() => 0);
  const rows = pillars.map(({ stem, branch }, i) => {
    scores[group(stem)] += 10;
    const stems = hidden[branch];
    const concealed = stems.map((s, index) => {
      const w = tenths[stems.length][index];
      scores[group(s)] += w;
      return { stem: s, role: tenGod(day, s) };
    });
    return { role: i === 2 ? 'Nhật chủ' : tenGod(day, stem), concealed };
  });
  const seasonStem = hidden[pillars[1].branch][0];
  const state = ['Vượng', 'Hưu', 'Tù', 'Tử', 'Tướng'][elementDistance(day, seasonStem)];
  return { rows, season: elements[group(seasonStem)], state, percent: scores.map((x) => x * 1.25) };
}
