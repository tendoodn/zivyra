import { solarGate } from '../src/solar-gate.mjs';
import { BRANCH_VN } from './labels.mjs';
// The UTC+7 two-hour periods open at 01:00, 03:00 ... 23:00.
// The gate times are the first whole seconds, not minute-rounded inputs.
export function hourBoundary(times) {
  const start = Math.floor(times[0] / 7200) * 7200 + 3600;
  const offsets = times.map((t) => t - start);
  if (Math.min(...offsets.map(Math.abs)) > 300) return null;
  const hour = (start / 3600) % 24;
  return { hour, branch: ((hour + 1) / 2) % 12, offsets };
}
const pad = (n) => String(n).padStart(2, '0');
const stamp = (t) => [Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60].map(pad).join(':');
// Compare whole-second thresholds only. Never alter a pillar or apply majority voting.
export function gateStatus({ times, month }, clock) {
  const after = times.map((t) => clock >= t);
  const fields = month === 2 ? 'năm và tháng' : 'tháng';
  return { after, fields, split: new Set(after).size > 1 };
}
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
  if (Number.isInteger(date.clock)) {
    const { after, fields, split } = gateStatus(check, date.clock);
    const names = ['ZIVYRA', 'Lunar JS', 'ERFA'];
    const list = (value) => names.filter((_, i) => after[i] === value).join(' và ');
    const box = node('section', undefined, 'gate-choice');
    box.append(
      node('h4', label(date.clock, 8) + ' · ' + (after[0] ? 'Đã sang ' : 'Chưa sang ') + term),
      node(
        'p',
        split
          ? list(true) + ' đã qua mốc giao tiết. ' + list(false) + ' còn ở tiết trước.'
          : 'Cả ba nguồn cùng phía mốc giao tiết.',
      ),
    );
    if (split)
      box.append(
        node(
          'p',
          'Lá số dùng mốc ZIVYRA. Nếu giờ ghi chỉ chính xác tới phút, hãy đối chiếu trụ ' +
            fields +
            ' ở hai phút ' +
            label(Math.ceil(Math.min(...times) / 60) * 60 - 60, 5) +
            ' và ' +
            label(Math.ceil(Math.max(...times) / 60) * 60, 5) +
            '.',
          'hint',
        ),
      );
    if (month === 2)
      box.append(
        node('p', 'Lập Xuân đổi cả trụ năm và trụ tháng của Bát Tự. Năm âm lịch vẫn đổi vào Tết.', 'hint'),
      );
    view.append(box);
    const rows = solarGate(check, date.clock);
    if (rows.length) {
      const demo = node('details');
      demo.className = 'solar-gate';
      demo.append(
        node('summary', 'So giờ mặt trời tại lúc giao tiết'),
        node(
          'p',
          'Cùng lúc ' +
            label(date.clock, 8) +
            ' (UTC+7), đồng hồ mặt trời ở ba kinh độ mẫu có thể chỉ ba giờ khác nhau. Mốc ' +
            term +
            ' vẫn là một thời điểm.',
        ),
      );
      const list = node('ul');
      for (const r of rows) {
        const when = r.dayOffset === -1 ? ' hôm trước' : r.dayOffset === 1 ? ' hôm sau' : '';
        list.append(
          node(
            'li',
            r.longitude +
              '° Đông · ' +
              (r.branch === null
                ? 'Sát ranh ±2 phút, chưa chọn giờ chi'
                : [r.hour, r.minute, r.second].map(pad).join(':') + when + ' · giờ ' + BRANCH_VN[r.branch]),
          ),
        );
      }
      demo.append(
        list,
        node(
          'p',
          'Giờ mặt trời chỉ để đối chiếu. Bốn trụ trên vẫn tính theo giờ Việt Nam. Không lấy giờ đã hiệu chỉnh để xét lại tiết khí.',
          'hint',
        ),
      );
      view.append(demo);
    }
  }
  const boundary = hourBoundary(times);
  if (boundary) {
    const { hour, branch, offsets } = boundary;
    const label = (offset) =>
      offset === 0 ? 'đúng mốc' : (offset < 0 ? 'trước ' : 'sau ') + Math.abs(offset) + ' giây';
    const line = node(
      'p',
      'Giờ ' +
        BRANCH_VN[branch] +
        ' bắt đầu lúc ' +
        pad(hour) +
        ':00. So với mốc này, giây đầu của ZIVYRA ' +
        label(offsets[0]) +
        ', Lunar JS ' +
        label(offsets[1]) +
        ', ERFA ' +
        label(offsets[2]) +
        '. Đổi tiết xét trụ tháng. Giờ chi đổi theo đồng hồ UTC+7.',
      'hour-boundary',
    );
    view.append(line);
  }
  return view;
}
