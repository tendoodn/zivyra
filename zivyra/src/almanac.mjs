import { solarToVn, shiftDay } from './calendar-vn.mjs';
import { SunPosition } from 'astronomy-engine';
export function vietnamTime(ms) {
  const d = new Date(ms + 7 * 3600000);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    hour: d.getUTCHours(),
    minute: d.getUTCMinutes(),
  };
}
export function viewYear(ms) {
  const d = vietnamTime(ms);
  if (!Number.isFinite(ms) || d.year < 1976 || d.year > 2050) return null;
  return solarToVn(d).year;
}
// Day and hour indices per lunar-javascript 1.7.7 TianShen offset/type.
// The solar-term month is evaluated in Vietnam, independently of the lunar month.
const spirits = [
  'Thanh Long',
  'Minh Đường',
  'Thiên Hình',
  'Chu Tước',
  'Kim Quỹ',
  'Thiên Đức',
  'Bạch Hổ',
  'Ngọc Đường',
  'Thiên Lao',
  'Huyền Vũ',
  'Tư Mệnh',
  'Câu Trần',
];
function slot(parent, branch) {
  const id = (branch + 28 - 2 * parent) % 12;
  return { name: spirits[id], bright: [0, 1, 4, 5, 7, 10].includes(id) };
}
export function calendarDay(d) {
  const lunar = solarToVn(d);
  const { year, month, day, hour = 12, minute = 0, second = 0, millisecond = 0 } = d;
  if (
    !Number.isInteger(hour) ||
    hour < 0 ||
    hour > 23 ||
    !Number.isInteger(minute) ||
    minute < 0 ||
    minute > 59 ||
    !Number.isInteger(second) ||
    second < 0 ||
    second > 59 ||
    !Number.isInteger(millisecond) ||
    millisecond < 0 ||
    millisecond > 999
  )
    throw Error('Giờ không hợp lệ');
  const utc = Date.UTC(year, month - 1, day);
  const jd = utc / 86400000 + 2440588;
  const instant = utc + ((hour - 7) * 60 + minute) * 60000 + second * 1000 + millisecond;
  const angle = (ms) => (SunPosition(new Date(ms)).elon + 45) % 360;
  const longitude = angle(instant);
  const sector = Math.floor(longitude / 30);
  // Warn on both sides of a transition. Only evaluate extra positions near a boundary.
  const nearTerm =
    Math.abs(((longitude + 15) % 30) - 15) < 0.002 &&
    Math.floor(angle(instant - 120000) / 30) !== Math.floor(angle(instant + 120000) / 30)
      ? 'Sát giờ giao tiết (trong khoảng hai phút). Các bảng tiết khí có thể lệch nhau vài chục giây. Hãy đối chiếu giờ ghi sinh hoặc giờ gieo trước khi chốt trụ.'
      : null;
  const y = year - (month <= 2 && sector >= 10 ? 1 : 0);
  const pair = (s, b) => ({ stem: s % 10, branch: b % 12 });
  const yr = pair(y - 4, y - 4),
    mo = pair(yr.stem * 2 + 2 + sector, sector + 2),
    dy = pair(jd + 9, jd + 1);
  const hours = Array.from({ length: 12 }, (_, b) => ({
    ...pair(dy.stem * 2 + b, b),
    ...slot(dy.branch, b),
  }));
  const endMonth =
    (Math.floor(((SunPosition(new Date(utc + 17 * 3600000 - 1)).elon + 45) % 360) / 30) + 2) % 12;
  const truc = (dy.branch - endMonth + 12) % 12;
  return {
    solarYear: y,
    nearTerm,
    truc,
    trucName: trucNames[truc],
    endMonth,
    lunarSpirit: folkSlot(lunar.month + 1, dy.branch),
    solarSpirit: folkSlot(endMonth, dy.branch),
    day,
    lunar,
    pillars: [yr, mo, dy, hours[Math.floor((hour + 1) / 2) % 12]],
    hours,
    ...slot(mo.branch, dy.branch),
  };
}
export function monthDays(d) {
  return Array.from({ length: new Date(Date.UTC(d.year, d.month, 0)).getUTCDate() }, (_, i) =>
    calendarDay({ year: d.year, month: d.month, day: i + 1 }),
  );
}

// Folk calendar uses the whole civil day of giao tiết for Trực; the Four Pillars
// and divination clock above retain the actual time within that day.
const trucNames = 'Kiến Trừ Mãn Bình Định Chấp Phá Nguy Thành Thu Khai Bế'.split(' ');
function folkSlot(parent, branch) {
  const item = slot(parent, branch);
  return {
    ...item,
    name:
      { 'Thiên Đức': 'Kim Đường', 'Huyền Vũ': 'Nguyên Vũ', 'Câu Trần': 'Câu Trận' }[item.name] || item.name,
  };
}

// Month starts after the lunar month containing the reading instant, UTC+7.
export function nextMonths(ms) {
  if (viewYear(ms) === null) return [];
  let d = vietnamTime(ms);
  const result = [];
  for (let i = 0; i < 12; i++) {
    const next = shiftDay(d, 30 - solarToVn(d).day);
    if (next.year > 2050) break;
    d = solarToVn(next).day === 1 ? next : shiftDay(next, 1);
    if (d.year > 2050) break;
    result.push(solarToVn(d));
  }
  return result;
}
