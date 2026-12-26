import { vietChart } from './vn-profile.mjs';
import { solarClock } from './solar-clock.mjs';
import { astro } from 'iztro';
import { validateBirth } from './birth-contract.mjs';
import { solarToVn, vnToSolar, solarToCn, cnToSolar, shiftDay, CALENDAR_VERSION } from './calendar-vn.mjs';
export const ENGINE_VERSION = 'iztro-2.6.1-reference-r02';
export const BRANCHES = Object.freeze([
  '子',
  '丑',
  '寅',
  '卯',
  '辰',
  '巳',
  '午',
  '未',
  '申',
  '酉',
  '戌',
  '亥',
]);
export const STEMS = Object.freeze(['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']);
const MAJORS = '紫微 天机 太阳 武曲 天同 廉贞 天府 太阴 贪狼 巨门 天相 天梁 七杀 破军'.split(' ');
const PALACES = '命宫 兄弟 夫妻 子女 财帛 疾厄 迁移 仆役 官禄 田宅 福德 父母'.split(' ');
const dateString = (d) => [d.year, d.month, d.day].join('-');
const sameLunar = (a, b) =>
  a.year === b.year && a.month === b.month && a.day === b.day && a.leapMonth === b.leapMonth;
const mod = (n, m) => ((n % m) + m) % m;
export function normalizeBirth(raw) {
  const b = validateBirth(raw);
  const cn = b.calendar === 'lunar-cn-reference';
  if (b.utcOffsetMinutes !== (cn ? 480 : 420))
    throw new Error(
      'HOLD: chỉ hỗ trợ UTC+7 Việt Nam hoặc UTC+8 tham chiếu Trung Quốc; múi giờ khác chưa kiểm chứng',
    );
  const profile = raw.profile === undefined ? 'iztro' : raw.profile;
  if (!['vn', 'iztro'].includes(profile) || (cn && profile === 'vn'))
    throw Error('HOLD: hồ sơ an sao không tương thích với lịch');
  if (b.trueSolar && profile !== 'vn')
    throw new Error('HOLD: hiệu chỉnh giờ mặt trời thật chưa kiểm chứng');
  if (!cn && (b.year < (b.calendar === 'solar' ? 1976 : 1975) || b.year > 2050))
    throw new Error('HOLD: lịch Việt chỉ hỗ trợ 1976–2050');
  const d = { year: b.year, month: b.month, day: b.day, leapMonth: b.leapMonth ?? false };
  const convert = cn ? solarToCn : solarToVn;
  const solar =
    b.calendar === 'solar'
      ? { year: b.year, month: b.month, day: b.day }
      : cn
        ? cnToSolar(d)
        : vnToSolar(d);
  const correction = b.trueSolar ? solarClock(solar, b) : null;
  const hour = correction?.hour ?? b.clockHour;
  const local = shiftDay(solar, correction?.dayOffset ?? 0);
  if (!cn) solarToVn(local);
  const adjustedSolar = hour === 23 && b.lateZi === 'next-day' ? shiftDay(local, 1) : local;
  const lunar = convert(adjustedSolar);
  const branch = Math.floor((hour + 1) / 2) % 12;
  const effective = { ...lunar };
  if (lunar.leapMonth && b.leapPolicy !== 'origin-month') {
    effective.leapMonth = false;
    if (b.leapPolicy === 'next-month' || (b.leapPolicy === 'split' && lunar.day >= 16)) {
      effective.month = (lunar.month % 12) + 1;
      if (effective.month === 1) effective.year++;
    }
  }
  return {
    solar,
    adjustedSolar,
    lunar,
    effective,
    branch,
    clockHour: b.clockHour,
    clockMinute: b.clockMinute,
    offset: b.utcOffsetMinutes,
    calendarProfile: cn ? 'CN_REFERENCE' : 'VN_UTC7_CANDIDATE',
    profile,
    correction,
    policyId:
      (profile === 'vn' ? 'vn-r03:' + (correction ? 'noaa:' : 'civil:') : 'r02-reference:') +
      b.lateZi +
      ':' +
      b.leapPolicy,
    genderForChart: b.genderForChart,
    lateZi: b.lateZi,
    leapPolicy: b.leapPolicy,
  };
}
function assertChart(p) {
  if (
    p.length !== 12 ||
    new Set(p.map((x) => x.branch)).size !== 12 ||
    new Set(p.map((x) => x.id)).size !== 12 ||
    p.some((x) => x.branch < 0 || x.stem < 0 || !PALACES.includes(x.id)) ||
    p.filter((x) => x.isMenh).length !== 1 ||
    p.filter((x) => x.isThan).length !== 1
  )
    throw new Error('HOLD: cấu trúc 12 cung không hợp lệ');
  const stars = p.flatMap((x) => x.stars.filter((s) => s.type === 'major').map((s) => s.id));
  if (stars.length !== 14 || new Set(stars).size !== 14 || MAJORS.some((s) => !stars.includes(s)))
    throw new Error('HOLD: 14 chính tinh không hợp lệ');
  if (p.flatMap((x) => x.stars).filter((s) => s.transformation !== null).length !== 4)
    throw new Error('HOLD: tứ hóa không hợp lệ');
  if (p.some((x) => !x.decade || x.decade[1] - x.decade[0] !== 9))
    throw new Error('HOLD: đại hạn không hợp lệ');
}
/** Candidate natal DTO. No horoscope(), system clock, remote data, or interpretation. */
export function generateChart(raw) {
  const n = normalizeBirth(raw),
    l = n.effective;
  if (n.profile === 'vn') return { ...vietChart(n), calendarVersion: CALENDAR_VERSION };
  // The dependency internally maps lunar tuples to Chinese solar dates. Fail closed if tuple does not exist.
  // Never pass the Vietnamese Gregorian date into bySolar; never silently clamp day 30.
  let surrogate;
  try {
    surrogate = cnToSolar(l);
  } catch {
    throw new Error(
      'HOLD: ngày âm không biểu diễn được trong engine tham chiếu; hãy chọn hồ sơ Việt nếu sử dụng lịch Việt',
    );
  }
  if (!sameLunar(solarToCn(surrogate), l)) throw new Error('HOLD: engine không khớp ngày âm');
  const conf = astro.getConfig();
  if (Object.keys(conf.mutagens).length || Object.keys(conf.brightness).length)
    throw new Error('HOLD: cấu hình engine đã bị thay đổi');
  astro.config({
    yearDivide: 'normal',
    horoscopeDivide: 'normal',
    ageDivide: 'normal',
    dayDivide: 'current',
    algorithm: 'default',
  });
  const a = astro.byLunar(
    dateString(l),
    n.branch,
    n.genderForChart === 'male' ? '男' : '女',
    l.leapMonth,
    false,
    'zh-CN',
  );
  const actual = a.rawDates.lunarDate;
  if (
    !sameLunar(
      { year: actual.lunarYear, month: actual.lunarMonth, day: actual.lunarDay, leapMonth: actual.isLeap },
      l,
    ) ||
    a.rawDates.chineseDate.yearly[0] !== STEMS[mod(l.year - 4, 10)] ||
    a.rawDates.chineseDate.yearly[1] !== BRANCHES[mod(l.year - 4, 12)]
  )
    throw new Error('HOLD: engine đã đổi ngày hoặc năm âm');
  const palaces = a.palaces
    .map((p) => ({
      id: p.name,
      branch: BRANCHES.indexOf(p.earthlyBranch),
      stem: STEMS.indexOf(p.heavenlyStem),
      isMenh: p.name === '命宫',
      isThan: p.isBodyPalace === true,
      decade: p.decadal?.range ? [...p.decadal.range] : null,
      stars: [
        ...p.majorStars.map((s) => [s, 'major']),
        ...p.minorStars.map((s) => [s, 'minor']),
        ...p.adjectiveStars.map((s) => [s, 'adjective']),
      ].map(([s, type]) => ({
        id: s.name,
        type,
        brightness: s.brightness || null,
        transformation: s.mutagen || null,
      })),
    }))
    .sort((p, q) => p.branch - q.branch);
  assertChart(palaces);
  for (const p of palaces) {
    p.oppositeBranch = (p.branch + 6) % 12;
    p.borrowedStars = p.stars.some((s) => s.type === 'major')
      ? []
      : palaces
          .find((q) => q.branch === p.oppositeBranch)
          .stars.filter((s) => s.type === 'major')
          .map((s) => s.id);
  }
  return {
    schemaVersion: 1,
    engineVersion: ENGINE_VERSION,
    calendarVersion: CALENDAR_VERSION,
    status: 'CANDIDATE_NOT_CERTIFIED',
    normalized: n,
    policyId: n.policyId,
    yearStem: STEMS.indexOf(a.rawDates.chineseDate.yearly[0]),
    yearBranch: BRANCHES.indexOf(a.rawDates.chineseDate.yearly[1]),
    fiveElementsClass: a.fiveElementsClass,
    soul: a.soul,
    body: a.body,
    palaces,
    interpretation: null,
    warnings: [
      'Chưa nghiệm thu an sao theo trường phái Việt Nam và parity upstream.',
      'Không dùng ngày dương tham chiếu của iztro làm ngày sinh thật.',
      'Kho luận giải chưa được cấp phép và xác minh payload.',
    ],
  };
}
