// Independent UTC+7 transition seconds from scripts/audit-terms.mjs --data.
// These values explain discrepancies only. They never assign a pillar.
import observations from './term-reference.json' with { type: 'json' };
import { SunPosition } from 'astronomy-engine';

const terms =
  'Tiểu Hàn|Lập Xuân|Kinh Trập|Thanh Minh|Lập Hạ|Mang Chủng|Tiểu Thử|Lập Thu|Bạch Lộ|Hàn Lộ|Lập Đông|Đại Tuyết'.split(
    '|',
  );
const day = 86400;

// Called by the worker only for a user-selected instant close to a gate.
export function termCheck({ year, month, day: date, hour = 12, minute = 0, second = 0 }) {
  const pair = observations[year - 1976]?.[month - 1];
  if (!pair) return null;
  const start = Date.UTC(year, month - 1, 1, -7);
  const clock = (date - 1) * day + hour * 3600 + minute * 60 + second;
  const sector = (s) => Math.floor(((SunPosition(new Date(start + s * 1000)).elon + 45) % 360) / 30);
  let low = clock - 122,
    high = clock + 122;
  const from = sector(low);
  if (sector(high) === from) return null;
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2);
    if (sector(mid) === from) low = mid;
    else high = mid;
  }
  const times = [high, ...pair];
  return {
    term: terms[month - 1],
    month,
    year,
    times,
    spread: Math.max(...times) - Math.min(...times),
    minuteDiffers: new Set(times.map((t) => Math.ceil(t / 60))).size > 1,
  };
}
