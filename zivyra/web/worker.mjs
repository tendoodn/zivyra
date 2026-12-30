import { generateChart } from '../src/engine.mjs';
import { calendarDay, monthDays, nextMonths, viewYear } from '../src/almanac.mjs';
import { termCheck } from '../src/term-check.mjs';
self.onmessage = ({ data }) => {
  try {
    if (data.date) {
      const date = calendarDay(data.date);
      if (date.nearTerm) {
        date.gate = termCheck(data.date);
        const { day, hour = 12, minute = 0, second = 0 } = data.date;
        date.clock = (day - 1) * 86400 + hour * 3600 + minute * 60 + second;
      }
      self.postMessage({
        ok: true,
        date,
        days: data.single ? [] : monthDays(data.date),
      });
    } else if (data.people)
      self.postMessage({ ok: true, charts: data.people.map(generateChart), year: viewYear(data.at), months: nextMonths(data.at) });
    else self.postMessage({ ok: true, chart: generateChart(data.birth), year: viewYear(data.at), months: nextMonths(data.at) });
  } catch (e) {
    self.postMessage({
      ok: false,
      message:
        typeof e?.message === 'string' && e.message.startsWith('HOLD:')
          ? e.message
          : 'Không thể lập lá số với thông tin đã nhập. Kiểm tra ngày và quy tắc lịch.',
    });
  }
};
