export function rankDay(date, key, year, method = 'lunar') {
  const spirit = date[method === 'solar' ? 'solarSpirit' : 'lunarSpirit'];
  const idx = date.truc;
  const fav = [
    'xuat-hanh',
    'ngay-tot',
    '',
    '',
    'ngay-cuoi khai-truong',
    'dong-tho',
    '',
    '',
    '*',
    '',
    'ngay-tot ngay-cuoi khai-truong xuat-hanh',
    '',
  ];
  const avoid = [
    'dong-tho',
    '',
    '',
    '',
    'xuat-hanh',
    'nhap-trach xuat-hanh khai-truong',
    '*',
    '*',
    '',
    '',
    '',
    key === 'dong-tho' ? '' : '*',
  ];
  const has = (s) => s === '*' || s.split(' ').includes(key);
  const points = has(fav[idx]) ? 6 : has(avoid[idx]) ? (idx === 6 ? -12 : -6) : 0;
  const clash = !!year && Math.abs(((year - 4) % 12) - date.pillars[2].branch) === 6;
  const total = (spirit.bright ? 5 : -3) + points - (clash ? 12 : 0);
  return {
    ...spirit,
    points,
    clash,
    total,
    why:
      spirit.name +
      (spirit.bright ? ' +5' : ' −3') +
      ' · ' +
      date.trucName +
      ' ' +
      (points > 0 ? '+' : '') +
      points +
      (clash ? ' · xung tuổi −12' : ''),
  };
}
