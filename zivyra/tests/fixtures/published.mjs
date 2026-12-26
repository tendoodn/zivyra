// First days and fifteenths, transcribed from amlichvn.net/en/calendar/{2025,2026}/
const published = [
  [
    2025,
    '0129 0212 0228 0314 0329 0412 0428 0512 0527 0610 0625 0709 0725 0808 0823 0906 0922 1006 1021 1104 1120 1204 1220 0103 0119 0202',
  ],
  [
    2026,
    '0217 0303 0319 0402 0417 0501 0517 0531 0615 0629 0714 0728 0813 0827 0911 0925 1010 1024 1109 1123 1209 1223 0108 0122',
  ],
];

// A signed month distinguishes the repeated sixth month without a calendar algorithm.
const labels = {
  2025: [1, 2, 3, 4, 5, 6, -6, 7, 8, 9, 10, 11, 12],
  2026: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
};
export const publishedDates = published.flatMap(([year, dates]) =>
  dates.split(' ').map((md, i) => {
    const month = labels[year][Math.floor(i / 2)];
    const lunar = { year, month: Math.abs(month), day: i % 2 ? 15 : 1, leapMonth: month < 0 };
    const solar = {
      year: year + Number(i >= (year === 2025 ? 23 : 22)),
      month: +md.slice(0, 2),
      day: +md.slice(2),
    };
    return { solar, lunar };
  }),
);
