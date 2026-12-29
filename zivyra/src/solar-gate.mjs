import { solarClock } from './solar-clock.mjs';

// The term is a single instant. Only the sample clock and branch may shift.
// clock counts seconds from the first day of the civil month, UTC+7.
export function solarGate({ year, month }, clock) {
  if (!Number.isInteger(clock) || clock % 60 !== 0 || clock < 0) return [];
  const day = 1 + Math.floor(clock / 86400);
  if (
    year < 1976 ||
    year > 2050 ||
    month < 1 ||
    month > 12 ||
    day > new Date(Date.UTC(year, month, 0)).getUTCDate()
  )
    return [];
  const clockHour = Math.floor(clock / 3600) % 24;
  const clockMinute = (clock / 60) % 60;
  return [102, 105, 110].map((longitude) => {
    try {
      const { dayOffset, hour, minute, second } = solarClock(
        { year, month, day },
        { longitude, utcOffsetMinutes: 420, clockHour, clockMinute },
      );
      const shift = dayOffset * 86400 + hour * 3600 + minute * 60 + second - (clock % 86400);
      return { longitude, dayOffset, hour, minute, second, branch: Math.floor((hour + 1) / 2) % 12, shift };
    } catch (e) {
      if (!e.message.includes('sát ranh')) throw e;
      return { longitude, branch: null };
    }
  });
}
