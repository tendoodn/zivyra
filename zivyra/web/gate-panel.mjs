const pad = (n) => String(n).padStart(2, '0');
const stamp = (t) => [Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60].map(pad).join(':');
export function gatePanel(node, date) {
  const view = node('section', undefined, 'gate-panel');
  view.append(node('p', date.nearTerm, 'hint'));
  const check = date.gate;
  if (!check) return view;
  const { term, month, year, times, spread, minuteDiffers } = check;
  const firstDay = Math.floor(times[0] / 86400) + 1;
  const label = (t, s) =>
    (Math.floor(t / 86400) + 1 === firstDay ? '' : Math.floor(t / 86400) + 1 + '/' + month + ' ') +
    stamp(t).slice(0, s);
  view.append(node('h4', term + ' · ' + firstDay + '/' + month + '/' + year + ' · UTC+7'));
  const table = node('table');
  const head = node('tr');
  head.append(...['Nguồn', 'Giây đầu', 'Phút đầu'].map((t) => node('th', t)));
  table.append(head);
  times.forEach((t, i) => {
    const row = node('tr');
    row.append(
      node('th', ['ZIVYRA', 'Lunar JS', 'ERFA'][i]),
      node('td', label(t, 8)),
      node('td', label(Math.ceil(t / 60) * 60, 5)),
    );
    table.append(row);
  });
  view.append(
    table,
    node(
      'p',
      'Chênh tối đa ' +
        spread +
        ' giây. ' +
        (minuteDiffers ? 'Ba nguồn chưa thống nhất phút bắt đầu.' : 'Cả ba cùng cho một phút bắt đầu.'),
    ),
    node(
      'p',
      'Giây đầu và phút đầu là các mốc tròn đầu tiên từ lúc chuyển tiết. Trụ vẫn theo ZIVYRA. Hai dòng dưới dùng để đối chiếu.',
      'hint',
    ),
  );
  return view;
}
