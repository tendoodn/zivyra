// Run this script in each source tree with the same five synthetic charts.
// Count identical sentences that reappear on a different annual or monthly page.
// Omit evidence and headings. Do not strip roles, years or names of stars.
import { generateChart } from '../src/engine.mjs';
import { chapters } from '../src/interpretation.mjs';
import { nextMonths } from '../src/almanac.mjs';
import { life, together } from '../web/books.mjs';

const samples = [1984, 1985, 2007, 1992, 1998].map((year, i) =>
  generateChart({
    profile: 'vn',
    calendar: 'solar',
    year,
    month: 2,
    day: 17,
    clockHour: 12,
    clockMinute: 0,
    unknownTime: false,
    genderForChart: i ? 'female' : 'male',
    utcOffsetMinutes: 420,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy: 'split',
  }),
);
const tally = (pages) => {
  const seen = new Set();
  let repeated = 0,
    total = 0;
  for (const page of pages) {
    const phrases = new Set(
      page.text
        .replace(/\s+/gu, ' ')
        .split(/[.!?] /u)
        .filter((s) => s.length > 55),
    );
    for (const line of phrases) {
      if (seen.has(line)) repeated++;
      seen.add(line);
      total++;
    }
  }
  return [total, repeated];
};
console.log('year,size,annualSentences,annualRepeated,monthlySentences,monthlyRepeated');
for (const year of [2025, 2026, 2033]) {
  const dates = nextMonths(Date.UTC(year, 4, 29));
  for (const size of [1, 2, 3, 4, 5]) {
    const charts = samples.slice(0, size);
    const book =
      size === 1
        ? life(charts[0], chapters(charts[0]), year - 1984 + 1, dates)
        : together(charts, 'ABCDE'.slice(0, size).split(''), size > 2, year, dates);
    console.log([year, size, ...tally([...book[4][1], ...book[5][1]]), ...tally(book[6][1])].join(','));
  }
}
