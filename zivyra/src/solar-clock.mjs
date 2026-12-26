// NOAA fractional-year approximation, explicit east longitude. No location inference.
export function solarClock(s, b) {
  if (b.longitude < 102 || b.longitude > 110 || b.utcOffsetMinutes !== 420)
    throw Error('HOLD: giờ mặt trời thử nghiệm trong khoảng 102–110° Đông, UTC+7');
  const jan = Date.UTC(s.year, 0, 1),
    days = (Date.UTC(s.year + 1, 0, 1) - jan) / 86400000;
  const minutes = b.clockHour * 60 + b.clockMinute;
  const g =
    ((2 * Math.PI) / days) *
    ((Date.UTC(s.year, s.month - 1, s.day) - jan) / 86400000 + minutes / 1440 - 0.5);
  const eot =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(g) -
      0.032077 * Math.sin(g) -
      0.014615 * Math.cos(2 * g) -
      0.040849 * Math.sin(2 * g));
  const shift = 4 * b.longitude - b.utcOffsetMinutes + eot;
  const seconds = Math.round((minutes + shift) * 60);
  const local = (seconds + 86400) % 86400;
  if (Math.abs((local % 7200) - 3600) <= 120 || Math.min(local, 86400 - local) <= 120)
    throw Error('HOLD: giờ mặt trời xấp xỉ sát ranh ngày hoặc giờ chi (±2 phút)');
  return {
    dayOffset: Math.floor(seconds / 86400),
    hour: Math.floor(local / 3600),
    minute: Math.floor(local / 60) % 60,
    second: local % 60,
    correctionSeconds: seconds - minutes * 60,
    longitude: b.longitude,
  };
}
