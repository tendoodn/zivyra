import { readingPanel, referencePanel } from './zhou.mjs';
import { gatePanel } from './gate-panel.mjs';
import { cast, figure, zhouNames, fromCoins, symbols, throwCoins } from './oracle.mjs';
import {
  changeGuide,
  classicalNote,
  counsel,
  lines,
  readingOrder,
  timeFigure,
  topics,
  trigramElement,
} from './iching.mjs';
import { elements } from '../src/four-pillars.mjs';
import { slip } from './export.mjs';

const $ = (id) => document.getElementById(id);
const source = {
  server: 'Ba đồng xu · Máy chủ',
  local: 'Ba đồng xu · Trên thiết bị',
  manual: 'Nhập sáu hào đã gieo',
  time: 'Mai Hoa · Theo thời điểm',
};
function vnClock(ms) {
  const t = new Date(ms + 7 * 3600000);
  return {
    year: t.getUTCFullYear(),
    month: t.getUTCMonth() + 1,
    day: t.getUTCDate(),
    hour: t.getUTCHours(),
    minute: t.getUTCMinutes(),
    second: t.getUTCSeconds(),
    millisecond: t.getUTCMilliseconds(),
  };
}
async function draw(onDevice) {
  if (onDevice) return { ...throwCoins(), at: Date.now(), origin: source.local };
  const r = await fetch('/api/gieo-que', {
    method: 'POST',
    cache: 'no-store',
    credentials: 'omit',
    redirect: 'error',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok) throw Error();
  const { coins, at } = await r.json();
  if (!Number.isSafeInteger(at) || at < Date.UTC(1976, 0) || at > Date.UTC(2051, 0)) throw Error();
  return { ...fromCoins(coins), at, origin: source.server };
}
export function divination({ node, field, fields, out, calendar }) {
  // In-memory only. A pending draw is shared even if the form was edited meanwhile.
  const draws = new Map(),
    extra = $('oracle-reading'),
    learn = $('oracle-learn');
  let token = 0,
    question,
    topic,
    method,
    values,
    when;
  const para = (txt, cls) => node('p', txt, cls);
  function cancel() {
    token++;
    $('run').disabled = false;
    extra.replaceChildren();
  }
  function setup() {
    learn.hidden = false;
    question = field(fields, 'Điều bạn đang phân vân (tùy chọn)', 'textarea', {
      maxLength: 174,
      placeholder: 'Trong ba tháng tới, tôi nên chuẩn bị gì để nhận việc mới?',
    });
    topic = field(fields, 'Việc muốn hỏi', 'select', { name: 'topic' });
    for (const [id, [name]] of Object.entries(topics)) topic.add(new Option(name, id));
    method = field(fields, 'Phép lập quẻ', 'select', { name: 'method' });
    for (const [id, label] of Object.entries(source))
      method.add(
        new Option(
          label,
          id,
          id === (navigator.onLine ? 'server' : 'local'),
          id === (navigator.onLine ? 'server' : 'local'),
        ),
      );
    values = field(fields, 'Hào 1 đến 6 · từ dưới lên', 'text', {
      placeholder: '8 7 7 8 6 8',
      maxLength: 24,
    });
    when = field(fields, 'Thời điểm Việt Nam · UTC+7', 'datetime-local', {
      min: '1976-01-01T00:00',
      max: '2050-12-31T23:59',
    });
    when.defaultValue = new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 16);
    const update = () => {
      const manual = method.value === 'manual',
        byTime = method.value === 'time';
      for (const [input, active] of [
        [values, manual],
        [when, manual || byTime],
      ]) {
        input.required = active;
        input.disabled = input.parentNode.hidden = !active;
      }
      $('run').textContent = manual ? 'Luận sáu hào' : byTime ? 'Lập quẻ Mai Hoa' : 'Gieo sáu hào';
      $('tool-hint').textContent = manual
        ? 'Nhập mỗi hào bằng một số từ 6 đến 9. Ghi đúng giờ gieo để xét tháng và ngày.'
        : byTime
          ? 'Lấy chi năm âm, số tháng, ngày âm và chi giờ Việt Nam. Tháng nhuận giữ số tháng gốc.'
          : (method.value === 'server'
              ? 'Gửi yêu cầu trống để nhận 18 mặt xu và giờ gieo. '
              : 'Máy của bạn tạo 18 mặt xu và ghi giờ gieo. ') +
            'Câu hỏi ở lại trên máy. Cùng câu hỏi trong trang này sẽ mở lại lượt cũ, kể cả khi xóa ô nhập. Tải lại trang sẽ xóa bộ nhớ này.';
    };
    method.onchange = update;
    fields
      .closest('form')
      .addEventListener('reset', () => queueMicrotask(update), { signal: controller.signal });
    update();
    if (!learn.children.length) study();
  }
  let controller = new AbortController();
  function leave() {
    controller.abort();
    controller = new AbortController();
    learn.hidden = true;
  }
  function citation(q) {
    const title = zhouNames[q.id - 1];
    const link = node('a', 'Chu Dịch · ' + title + ' ↗');
    link.href =
      'https://zh.wikisource.org/wiki/' + encodeURIComponent('周易') + '/' + encodeURIComponent(title);
    link.target = '_blank';
    link.rel = 'noreferrer noopener';
    const source = para('', 'hint');
    source.append(link, ' · Lời chiêm nghiệm do ZIVYRA biên soạn.');
    return source;
  }
  function study() {
    learn.append(node('summary', 'Phép lập quẻ và tra cứu 64 quẻ'));
    const grid = node('div', undefined, 'reading-grid');
    for (const [label, txt] of [
      [
        'Kinh và Truyện',
        'Lời quẻ nêu tình thế chung, lời hào xét từng vị trí. Các thiên chú giải như Hệ Từ và Tượng giúp đọc thêm nghĩa. Chuyện Phục Hy vạch quái thuộc truyền thuyết.',
      ],
      [
        'Cỏ thi · Đại Diễn',
        'Từ 50 cọng để riêng một, chia 49 cọng. Biến đầu bỏ 5 hoặc 9, hai biến sau mỗi lần bỏ 4 hoặc 8. Chia số còn lại cho 4. Sáu hào lập từ dưới lên.',
      ],
      [
        'Ba đồng xu',
        'Sấp tính 2, ngửa tính 3. Tổng 6 và 9 là lão âm, lão dương, phải đổi nét. Tổng 7 và 8 giữ nguyên. Tỷ lệ 6, 7, 8, 9 là 2, 6, 6, 2 phần trên 16, khác cỏ thi (1, 5, 7, 3).',
      ],
    ]) {
      const box = node('article', undefined, 'paper');
      box.append(node('h3', label), para(txt));
      grid.append(box);
    }
    learn.append(
      grid,
      para(
        'Hãy hỏi một việc cụ thể, có hạn định và phần mình có thể làm. Giữ lần gieo đầu để suy xét. Khi hoàn cảnh đổi, hãy xác định lại điều thực sự cần hỏi.',
      ),
      para(
        'Bát quái · ' +
          symbols
            .map((s, i) => String.fromCodePoint(0x2637 - i) + ' ' + s + ' ' + elements[trigramElement[i]])
            .join(' · '),
      ),
    );
    const all = Array.from({ length: 64 }, (_, i) =>
      figure(Array.from({ length: 6 }, (_, j) => (i >> j) & 1)),
    ).sort((a, b) => a.id - b.id);
    const choose = field(learn, 'Tra theo thứ tự Văn Vương', 'select'),
      text = para('');
    all.forEach((q) => choose.add(new Option(q.title, q.id)));
    const source = node('div');
    choose.onchange = () => {
      const q = all[choose.selectedIndex];
      text.textContent = q.pair + '. ' + q.text;
      source.replaceChildren(citation(q), referencePanel(node, q));
    };
    learn.append(text, source);
    choose.onchange();
  }
  function display(data, date, reused) {
    const { main, support, next, moving } = data;
    data.time = new Date(data.at).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }) + ' · UTC+7';
    data.order = readingOrder(data);
    data.note = classicalNote(data);
    const save = node('button', 'Tải phiếu xăm PDF', 'primary');
    save.id = 'slip';
    save.onclick = async () => {
      save.disabled = true;
      try {
        await slip(data);
      } catch {
        out.append(para('Chưa tạo được PDF. Hãy thử lại.'));
      } finally {
        save.disabled = false;
      }
    };
    out.append(
      node('small', (reused ? 'Mở lại · ' : '') + data.origin, 'rubric'),
      node('h3', main.title + (next ? ' → ' + next.title : '')),
      para(data.time, 'hint'),
      para(data.question),
      para('Hào từ dưới lên · ' + data.values.join(' · ')),
      para('Hào động · ' + (moving.join(', ') || 'Không có')),
      para(data.order),
      save,
      para('Phiếu có ghi câu hỏi. Hãy giữ riêng tư.', 'hint'),
    );
    const grid = node('div', undefined, 'reading-grid');
    for (const [i, q] of [main, support, next].entries()) {
      const card = node('article', undefined, 'paper');
      card.append(node('small', ['01 · Quẻ chủ', '02 · Quẻ hỗ', '03 · Quẻ biến'][i], 'rubric'));
      if (!q)
        card.append(
          node('h3', 'Sáu hào đều tĩnh'),
          para(
            'Không lập thêm quẻ biến. Hãy trở về lời quẻ chủ, xem điều gì đang giữ cho tình thế còn nguyên.',
          ),
        );
      else {
        card.append(node('h3', q.title), para(q.pair, 'hint'));
        const bars = node('div', undefined, 'six-bars');
        for (let j = 5; j >= 0; j--)
          bars.append(
            node(
              'div',
              undefined,
              'bar ' + (q.bits[j] ? '' : 'yin ') + (!i && moving.includes(j + 1) ? 'moving' : ''),
            ),
          );
        card.append(bars, para(q.text), citation(q));
      }
      grid.append(card);
    }
    extra.append(
      grid,
      para(
        'Quẻ hỗ lấy hào 2–3–4 làm hạ quái và 3–4–5 làm thượng quái. Chỉ dẫn chọn lời theo số hào động phỏng theo Chu Hi. Lời bàn bên trên do ZIVYRA viết.',
        'hint',
      ),
    );
    extra.append(readingPanel(node, data, citation));
    if (data.note) extra.append(node('h3', 'Lời bàn từ Chu Dịch'), para(data.note));
    if (data.method) {
      data.advice = topics[data.topic][2];
      extra.append(
        node('h3', 'Mai Hoa · Thể và Dụng'),
        para(data.method),
        para(
          'Cộng thứ tự chi năm (Tý là 1), tháng và ngày âm để an quái trên. Thêm thứ tự chi giờ để an quái dưới và hào động. Quái chứa hào động là Dụng.',
        ),
        para(data.advice),
      );
      return;
    }
    if (date.nearTerm) out.append(gatePanel(node, date));
    const board = lines(data, date.pillars[1], date.pillars[2]),
      focus = counsel(board, data.topic);
    const changes = board.rows.filter((r) => r.moving);
    const movement =
      changes.length === 1
        ? 'Hào ' +
          changes[0].n +
          ' · ' +
          changes[0].role +
          ' chuyển thành ' +
          changes[0].change.role +
          ' (' +
          changes[0].back +
          '). '
        : '';
    data.advice = focus.headline + ' ' + movement + focus.advice;
    const summary = node('article', undefined, 'paper');
    summary.append(
      node('small', 'Dụng thần · ' + focus.title, 'rubric'),
      node('h3', focus.headline),
      ...focus.facts.map((t) => para(t)),
      para(focus.guide),
      para(focus.advice),
    );
    const guide = node('details');
    guide.id = 'change-guide';
    guide.append(
      node('summary', 'Cách đọc hào biến và phục thần'),
      ...changeGuide(board).map((text) => para(text)),
      para(
        'Hào động đổi nét âm dương. Hào tĩnh giữ nét, nhưng khi quái đổi, can chi ở cùng hàng cũng có thể đổi. Chỉ xét chiều sinh khắc ngược ở hàng có hào động.',
        'hint',
      ),
    );
    extra.append(summary, node('h3', 'Lục Hào · Nạp Giáp'), para(board.summary), guide);
    for (const row of [...board.rows].reverse()) {
      const n = row.n,
        cell = node('div', undefined, 'yao' + (focus.focus.includes(n) ? ' focus-line' : ''));
      const left = node('div'),
        right = node('div');
      left.append(
        node('b', 'Hào ' + n + ' ' + row.position + ' · ' + row.spirit),
        para(
          ['Lão âm', 'Thiếu dương', 'Thiếu âm', 'Lão dương'][data.values[n - 1] - 6] +
            ' (' +
            data.values[n - 1] +
            ') · ' +
            row.structure,
          'hint',
        ),
      );
      if (data.coins)
        left.append(
          node(
            'small',
            data.coins
              .slice(n * 3 - 3, n * 3)
              .map((v) => (v === 3 ? 'Ngửa' : 'Sấp'))
              .join(' · '),
          ),
        );
      right.append(node('b', row.name + ' · ' + row.role), para(row.signs.join(' · '), 'hint'));
      if (row.change)
        right.append(
          para(
            (row.moving ? 'Động → ' : 'Trong quẻ biến · ') +
              row.change.name +
              ' · ' +
              row.change.role +
              (row.moving ? ' · ' + row.back + ' · ' + row.change.signs.join(', ') : ''),
          ),
        );
      if (row.hidden)
        right.append(
          para(
            'Phục thần · ' + row.hidden.name + ' · ' + row.hidden.role + ' · ' + row.hidden.signs.join(', '),
          ),
        );
      cell.append(left, right);
      extra.append(cell);
    }
    extra.append(
      para(
        'Thế chỉ người hỏi, Ứng chỉ phía đối diện. Lục Thân cả hai quẻ đều lấy hành cung quẻ chủ làm mốc. Tháng đổi lúc giao tiết, ngày đổi lúc 0 giờ Việt Nam. Đây là cách đọc tham khảo, chưa xét đủ hợp, hóa và thời điểm ứng nghiệm.',
        'hint',
      ),
    );
  }
  async function submit() {
    const id = ++token,
      kind = method.value,
      q = question.value.trim().normalize('NFC'),
      key = q.replace(/\s+/g, ' ').toLocaleLowerCase('vi');
    const selected = topic.value;
    $('run').disabled = true;
    let data,
      reused = false;
    try {
      if (kind === 'manual' || kind === 'time') {
        const at = Date.parse(when.value + '+07:00');
        const input = values.value.trim();
        if (kind === 'manual' && !/^[6-9](?:[\s,]*[6-9]){5}$/.test(input)) throw Error();
        data = {
          ...(kind === 'manual' ? cast(input.match(/[6-9]/g).map(Number)) : {}),
          at,
          origin: source[kind],
        };
      } else {
        out.textContent = 'Đang nhận sáu lượt đồng xu…';
        reused = draws.has(key);
        if (!reused)
          draws.set(
            key,
            draw(kind === 'local').catch((e) => {
              draws.delete(key);
              throw e;
            }),
          );
        data = await draws.get(key);
      }
      if (id !== token) return;
      calendar.run({ date: vnClock(data.at), single: true }, out, ({ date }) => {
        if (id === token)
          display(
            { ...data, ...(kind === 'time' ? timeFigure(date) : {}), question: q, topic: selected },
            date,
            reused,
          );
      });
    } catch {
      if (id === token)
        out.textContent =
          kind === 'manual'
            ? 'Cần sáu số 6, 7, 8 hoặc 9 theo thứ tự hào 1 đến 6.'
            : 'Chưa nhận được lượt gieo. Không tự gieo lại. Bạn có thể chọn gieo trên thiết bị.';
    } finally {
      if (id === token) $('run').disabled = false;
    }
  }
  return { setup, submit, cancel, leave };
}
