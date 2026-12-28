import { birthPillars, assessPillars, elements } from '../src/four-pillars.mjs';
import { pillarReading } from '../src/changes.mjs';
import { BRANCH_VN as chi, STEM_VN as can, vn } from './labels.mjs';
import { throwCoins, analyzeSim } from './oracle.mjs';
import { reader, together } from './books.mjs';
import { slip } from './export.mjs';
const $ = (id) => document.getElementById(id);
const pair = (p) => can[p.stem] + ' ' + chi[p.branch];
const dateVN = () => new Date(Date.now() + 7 * 3600000).toISOString();
const pad = (x) => String(x).padStart(2, '0');
// The lunar calendar supplies one day classification, shared by all occasions.
const occasions = {
  'ngay-cuoi': [
    'cưới',
    'Thưa chuyện với hai bên gia đình trước khi đặt tiệc. Ngày đẹp cho đôi trẻ cũng là ngày cha mẹ và người thân có thể cùng về dự.',
  ],
  'nhap-trach': [
    'nhập trạch',
    'Chọn ngày sau khi nhận bàn giao và kiểm tra điện nước. Hỏi trước giờ cho xe chuyển đồ và dành buổi đầu để thu xếp chỗ nghỉ.',
  ],
  'dong-tho': [
    'động thổ',
    'Đối chiếu giấy phép, thời tiết và lịch của đội thợ. Nếu điều kiện thi công chưa an toàn, hãy đổi ngày.',
  ],
  'khai-truong': [
    'khai trương',
    'Nên chọn lúc khách tiện ghé, hàng đã đủ và người làm đã quen việc. Hãy dành một buổi bán thử trước ngày mở cửa.',
  ],
  'xuat-hanh': [
    'xuất hành',
    'Tính ngược từ giờ cần đến, chừa thời gian nghỉ và kiểm tra lại thời tiết, tàu xe trước hôm lên đường.',
  ],
};
const tools = {
  ...Object.fromEntries(
    Object.entries(occasions).map(([key, [what]]) => [key, ['Xem ngày ' + what, 'Tìm ngày trong tháng']]),
  ),
  'lich-am': ['Lịch âm Việt Nam', 'Đổi lịch'],
  'ngay-tot': ['Xem ngày tốt trong tháng', 'Tra ngày hoàng đạo'],
  'gio-dep': ['Xem giờ đẹp trong ngày', 'Tra mười hai giờ'],
  'bat-tu': ['Bát Tự theo tiết khí', 'Lập bốn trụ'],
  'kinh-dich': ['Gieo quẻ Kinh Dịch', 'Gieo sáu hào'],
  sim: ['Xem sim số đẹp', 'Xem cấu trúc số'],
};
function task() {
  let worker, timer;
  const cancel = () => {
    worker?.terminate();
    worker = null;
    clearTimeout(timer);
  };
  function run(data, out, done) {
    cancel();
    out.textContent = 'Đang tính trên máy…';
    try {
      const active = (worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }));
      const fail = () => {
        if (active === worker) {
          cancel();
          out.textContent = 'Không tính được. Hãy thử lại.';
        }
      };
      active.onerror = fail;
      timer = setTimeout(fail, 15000);
      active.onmessage = ({ data }) => {
        if (active !== worker) return;
        cancel();
        out.replaceChildren();
        if (data.ok) done(data);
        else out.textContent = data.message;
      };
      active.postMessage(data);
    } catch {
      cancel();
      out.textContent = 'Không khởi động được bộ tính.';
    }
  }
  return { run, cancel };
}
export function setupTools(node) {
  const buttons = [$('menu'), $('tools')];
  function expand(button, open) {
    button.setAttribute('aria-expanded', open);
    if (button === $('tools')) $('choices').hidden = !open;
    else $('nav').classList.toggle('expanded', open);
  }
  const close = () => buttons.forEach((b) => expand(b, false));
  for (const b of buttons)
    b.onclick = () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      if (!open) close();
      else expand(b, true);
    };
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#menu,#tools,#choices') || e.target.closest('a')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      buttons.find((b) => b.getAttribute('aria-expanded') === 'true')?.focus();
      close();
    }
  });
  document.addEventListener('focusin', (e) => {
    if (!e.target.closest('header')) close();
  });
  function field(parent, label, type, attrs = {}) {
    const wrap = node('label', label),
      el = node(type === 'select' || type === 'textarea' ? type : 'input');
    if (el.tagName === 'INPUT') el.type = type;
    Object.assign(el, attrs);
    wrap.append(el);
    parent.append(wrap);
    return el;
  }
  const form = $('people'),
    group = $('group-book'),
    people = $('people-forms'),
    work = task(),
    calendar = task();
  let family = false,
    mode = '';
  const clear = () => {
    work.cancel();
    group.replaceChildren();
    $('pair-error').textContent = '';
  };
  function add(i) {
    const box = node('fieldset', undefined, 'paper');
    people.append(box);
    box.append(node('legend', (family ? 'Thành viên ' : 'Người thứ ') + (i + 1)));
    const role = field(box, 'Cách gọi', 'text', { maxLength: 25, placeholder: 'Người ' + (i + 1) });
    role.dataset.key = 'role';
    const g = field(box, 'Giới tính theo quy tắc an sao', 'select', { required: true });
    g.append(new Option('Chọn', ''), new Option('Nam', 'male'), new Option('Nữ', 'female'));
    const cal = field(box, 'Lịch', 'select');
    cal.append(
      new Option('Dương lịch', 'solar'),
      new Option('Âm lịch Việt Nam', 'lunar-vn'),
      new Option('Tháng nhuận âm lịch', 'leap'),
    );
    const dob = node('div', undefined, 'pair triple');
    box.append(dob);
    for (const [label, min, max] of [
      ['Ngày', 1, 31],
      ['Tháng', 1, 12],
      ['Năm', 1976, 2050],
    ])
      field(dob, label, 'number', { min, max, required: true });
    field(box, 'Giờ sinh', 'time', { required: true });
    if (i >= 2) {
      const remove = node('button', 'Bỏ thành viên', 'secondary');
      remove.type = 'button';
      remove.onclick = () => {
        clear();
        box.remove();
        [...people.children].forEach((f, j) => (f.firstChild.textContent = 'Thành viên ' + (j + 1)));
        $('add-person').hidden = false;
      };
      box.append(remove);
    }
    $('add-person').hidden = !family || people.children.length >= 5;
  }
  function peopleReset() {
    clear();
    people.replaceChildren();
    add(0);
    add(1);
    if (family) add(2);
  }
  $('reset-people').onclick = peopleReset;
  $('add-person').onclick = () => {
    if (family && people.children.length < 5) {
      clear();
      add(people.children.length);
    }
  };
  form.oninput = clear;
  $('pair-demo').onclick = () => {
    peopleReset();
    [...people.children].forEach((f, i) => {
      const [name, gender, , day, month, year, time] = f.elements;
      name.value = (family ? ['Bố', 'Mẹ', 'Con'] : ['Người A', 'Người B'])[i];
      gender.value = i === 0 ? 'male' : 'female';
      [year.value, month.value, day.value] = ['1984-01-01', '1985-02-08', '2007-02-17'][i].split('-');
      time.value = '12:00';
    });
    form.requestSubmit();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    clear();
    const labels = [];
    const list = [...people.children].map((f, i) => {
      const [role, g, cal, d, m, y, time] = f.elements;
      labels.push(role.value.trim() || 'Người ' + (i + 1));
      const [year, month, day] = [y, m, d].map((x) => x.valueAsNumber),
        [clockHour, clockMinute] = time.value.split(':').map(Number);
      return {
        year,
        month,
        day,
        clockHour,
        clockMinute,
        profile: 'vn',
        calendar: cal.value === 'solar' ? 'solar' : 'lunar-vn',
        leapMonth: cal.value === 'leap',
        genderForChart: g.value,
        utcOffsetMinutes: 420,
        unknownTime: false,
        trueSolar: false,
        lateZi: 'next-day',
        leapPolicy: 'split',
      };
    });
    work.run({ people: list }, $('pair-error'), ({ charts }) => {
      const meta = charts.map(
        (c, i) => labels[i] + ' · ' + pair(c.canChi.year) + ' · Mệnh ' + c.natalElement,
      );
      reader(
        group,
        family ? 'Sách Gia Đình' : 'Sách Duyên Phận',
        meta.join('   /   '),
        together(charts, labels, family),
        node,
      );
      const diagram = node('div', undefined, 'diagram');
      for (const [i, c] of charts.entries()) {
        const point = node('div');
        point.append(
          node('b', chi[c.yearBranch]),
          node('strong', labels[i]),
          node('small', vn(c.fiveElementsClass)),
        );
        diagram.append(point);
      }
      group.firstChild.append(diagram);
      group.scrollIntoView();
    });
  };
  const single = $('tool-form'),
    out = $('tool-output'),
    fields = $('tool-input');
  function reset() {
    calendar.cancel();
    out.replaceChildren();
  }
  single.oninput = reset;
  single.onreset = reset;
  function showOracle() {
    const question = fields.firstElementChild.lastElementChild.value.trim().normalize('NFC');
    const data = {
      ...throwCoins(),
      question,
      time: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }) + ' · UTC+7',
    };
    out.append(node('small', data.time, 'rubric'), node('p', question));
    const row = node('div', undefined, 'casts');
    for (const [i, part] of [data.main, data.next].entries()) {
      if (!part) continue;
      const card = node('div');
      card.append(
        node('small', i ? 'Quẻ biến' : 'Quẻ chủ', 'rubric'),
        node('h3', part.title),
        node('small', part.pair),
      );
      for (let j = 5; j >= 0; j--)
        card.append(
          node(
            'div',
            undefined,
            'bar ' + (part.bits[j] ? '' : 'yin ') + (!i && data.moving.includes(j + 1) ? 'moving' : ''),
          ),
        );
      card.append(node('p', part.text));
      row.append(card);
    }
    const save = node('button', 'Tải phiếu xăm PDF', 'primary');
    save.id = 'slip';
    save.onclick = async () => {
      save.disabled = true;
      try {
        await slip(data);
      } catch {
        out.append(node('p', 'Chưa tạo được PDF. Hãy thử lại.'));
      } finally {
        save.disabled = false;
      }
    };
    out.append(
      row,
      node('p', 'Hào từ dưới lên · ' + data.values.join(' · ')),
      node(
        'p',
        data.next
          ? 'Đọc quẻ chủ để xét thế ban đầu. Đổi riêng các hào động, ta có quẻ biến để suy ngẫm thêm một chiều chuyển khác.'
          : 'Sáu hào đều tĩnh, chỉ đọc quẻ chủ. Quẻ tĩnh không có nghĩa là mọi việc sẽ đứng yên.',
        'hint',
      ),
      ...data.moving.map((k) =>
        node(
          'p',
          'Hào ' +
            k +
            ' · ' +
            (data.values[k - 1] === 6 ? 'Lão âm (6) chuyển dương' : 'Lão dương (9) chuyển âm') +
            ' · ' +
            (k <= 3 ? 'Hạ quái' : 'Thượng quái'),
          'hint',
        ),
      ),
      node('p', 'Hào động · ' + (data.moving.join(', ') || 'Không có, giữ nguyên quẻ chủ')),
      save,
      node('p', 'Phiếu có chứa câu hỏi của bạn. Hãy giữ riêng tư.', 'hint'),
    );
  }
  function showDate({ date, days }) {
    const { lunar: l } = date;
    const rollover = fields.querySelector('[name=rollover]')?.value;
    const p =
      mode === 'bat-tu'
        ? birthPillars(date.pillars, Number(fields.querySelector('[type=time]').value.slice(0, 2)), rollover)
        : date.pillars;
    const grid = node('div', undefined, 'pillars');
    for (const [i, x] of p.entries()) {
      const col = node('div');
      col.append(
        node('small', ['Năm', 'Tháng', 'Ngày', 'Giờ'][i]),
        node('b', can[x.stem]),
        node('b', chi[x.branch]),
      );
      grid.append(col);
    }
    out.append(
      node('small', 'Âm lịch Việt Nam · UTC+7', 'rubric'),
      node('h3', [l.day, l.month, l.year].join('/') + (l.leapMonth ? ' nhuận' : '')),
      grid,
    );
    if (mode === 'bat-tu') {
      out.append(
        node('h3', 'Nhật chủ · ' + can[p[2].stem]),
        ...pillarReading(p, can, chi).map((t) => node('p', t)),
        node(
          'p',
          'Năm đổi ở Lập Xuân, tháng đổi theo tiết. ' +
            (rollover === 'zi' ? 'Trụ ngày đổi từ 23 giờ.' : 'Dạ Tý giữ trụ ngày cũ đến 0 giờ.') +
            ' Can giờ Tý tính theo ngày mới ở cả hai cách. Ngày âm bên trên dùng để đối chiếu lịch dân sự.',
        ),
      );
      const a = assessPillars(p);
      out.append(node('h3', 'Thập Thần và tàng can'));
      for (const [i, row] of a.rows.entries()) {
        const part = node('section', undefined, 'passage');
        part.append(
          node('h4', ['Năm', 'Tháng', 'Ngày', 'Giờ'][i] + ' · ' + pair(p[i]) + ' · ' + row.role),
          node(
            'p',
            chi[p[i].branch] +
              ' tàng ' +
              row.concealed.map((x) => can[x.stem] + ' (' + x.role + ')').join(', ') +
              '.',
          ),
        );
        out.append(part);
      }
      out.append(
        node('h3', 'Ngũ hành và lệnh tháng'),
        node('p', elements.map((x, i) => x + ' ' + a.percent[i].toLocaleString('vi-VN') + '%').join(' · ')),
        node(
          'p',
          'Tháng ' +
            chi[p[1].branch] +
            ' lấy ' +
            a.season +
            ' làm lệnh. Riêng theo mùa, ' +
            can[p[2].stem] +
            ' ở thế ' +
            a.state +
            '. Tỷ lệ cho biết mỗi hành chiếm bao nhiêu phần, còn lệnh tháng xét hành nào được mùa. Hai điều ấy cần đọc riêng trước khi bàn sức Nhật chủ.',
        ),
        node(
          'p',
          'Quy ước thử của ZIVYRA · Mỗi can và mỗi chi góp một phần trong tám phần. Theo thứ tự tàng can vừa nêu, chia một chi theo tỷ lệ 100%, 70/30 hoặc 60/30/10. Chưa chấm điểm thân vượng nhược hay chọn dụng thần.',
          'hint',
        ),
      );
      return;
    }
    out.append(
      node('p', 'Ngày ' + pair(p[2]) + ' · ' + date.name + ' · ' + (date.bright ? 'Hoàng đạo' : 'Hắc đạo')),
    );
    if (mode === 'ngay-tot' || mode === 'lich-am' || Object.hasOwn(occasions, mode)) {
      const filter = fields.querySelector('select')?.value;
      const month = fields.querySelector('input').value.slice(0, 7);
      if (occasions[mode]) out.append(node('p', occasions[mode][1]));
      const group = node('div', undefined, 'dates');
      for (const d of days) {
        if (mode !== 'lich-am' && !d.bright) continue;
        const weekday = new Date(month + '-' + pad(d.day) + 'T12:00:00+07:00').getUTCDay();
        const weekend = weekday === 0 || weekday === 6;
        if ((filter === 'weekend' && !weekend) || (filter === 'work' && weekend)) continue;
        const b = node(
          'button',
          (filter ? (weekday ? 'T' + (weekday + 1) : 'CN') + ' · ' : '') + d.day + ' · ' + pair(d.pillars[2]),
          d.bright ? 'jade' : '',
        );
        b.append(
          node(
            'small',
            d.name + ' · Âm ' + d.lunar.day + '/' + d.lunar.month + (d.lunar.leapMonth ? ' N' : ''),
          ),
        );
        b.onclick = () => {
          const f = single.querySelector('input');
          f.value = f.value.slice(0, 8) + pad(d.day);
          single.requestSubmit();
        };
        group.append(b);
      }
      out.append(
        node(
          'h4',
          group.childElementCount
            ? (mode === 'lich-am' ? 'Trong tháng' : 'Ngày hoàng đạo trong tháng') + ' · chọn ngày để xem'
            : 'Chưa có ngày phù hợp. Hãy thử khung ngày khác.',
        ),
        group,
      );
    }
    if (mode === 'gio-dep') {
      const grid = node('div', undefined, 'dates');
      date.hours.forEach((h, i) => {
        const item = node('div', pair(h), h.bright ? 'jade' : '');
        item.append(
          node('small', i ? pad(2 * i - 1) + ':00–' + pad(2 * i) + ':59' : '00:00–00:59 và 23:00–23:59'),
          node('small', h.name + ' · ' + (h.bright ? 'Hoàng đạo' : 'Hắc đạo')),
        );
        grid.append(item);
      });
      out.append(grid);
    }
  }
  single.onsubmit = (e) => {
    e.preventDefault();
    reset();
    if (mode === 'sim') {
      out.append(
        node('h3', 'Dấu ấn dãy số'),
        ...analyzeSim(single.querySelector('input').value).map((x) => node('p', x)),
      );
    } else if (mode === 'kinh-dich') showOracle();
    else {
      const [d, t] = fields.querySelectorAll('input');
      const [year, month, day] = d.value.split('-').map(Number);
      const [hour, minute] = (t?.value || '12:00').split(':').map(Number);
      calendar.run({ date: { year, month, day, hour, minute } }, out, showDate);
    }
    if (matchMedia('(max-width:760px)').matches) out.scrollIntoView();
  };
  function tool(key) {
    mode = key;
    reset();
    fields.replaceChildren();
    const [title, run] = tools[key];
    $('tool-kind').textContent = 'Thiên Thư · Công cụ';
    $('tool-title').textContent = title;
    $('run').textContent = run;
    if (key === 'sim') {
      field(fields, 'Số di động Việt Nam', 'tel', {
        required: true,
        maxLength: 24,
        placeholder: 'Ví dụ · 09xx xxx xxx',
      });
      $('tool-hint').textContent =
        'Nhận diện đuôi lặp, tiến, cặp đảo và đối xứng. Không định giá hay chấm vận may. Số không được lưu hoặc gửi đi.';
    } else if (key === 'kinh-dich') {
      field(fields, 'Điều bạn đang phân vân (tùy chọn)', 'textarea', {
        maxLength: 174,
        placeholder: 'Viết câu hỏi của bạn…',
      });
      $('tool-hint').textContent =
        'Gieo ba đồng xu sáu lần từ dưới lên. Sấp tính 2, ngửa tính 3. Hào 6 và 9 đổi âm dương. Gợi ý do ZIVYRA biên soạn để chiêm nghiệm.';
    } else {
      field(fields, key === 'bat-tu' ? 'Ngày sinh dương lịch' : 'Ngày dương lịch', 'date', {
        min: '1976-01-01',
        max: '2050-12-31',
        required: true,
        value: key === 'bat-tu' ? '' : dateVN().slice(0, 10),
      });
      if (key === 'bat-tu') {
        field(fields, 'Giờ sinh UTC+7', 'time', { required: true });
        const rollover = field(fields, 'Mốc đổi trụ ngày', 'select', { name: 'rollover' });
        rollover.add(new Option('23 giờ · Đầu giờ Tý', 'zi'));
        rollover.add(new Option('0 giờ · Dạ Tý', 'midnight'));
      }
      $('tool-hint').textContent =
        key === 'bat-tu'
          ? 'Bốn trụ thử nghiệm theo kinh độ Mặt Trời · UTC+7. Chưa thẩm định Tử Bình.'
          : 'Tháng tiết khí lúc 12 giờ UTC+7. Dùng bảng Thần trực của lunar-javascript 1.7.7 để tra hoàng đạo theo chi tháng và chi ngày. Chỉ tham khảo, chưa xét từng công việc hoặc tuổi.';
      if (Object.hasOwn(occasions, key)) {
        const filter = field(fields, 'Ngày có thể thu xếp', 'select');
        filter.add(new Option('Cả tuần', 'all'));
        filter.add(new Option('Thứ Hai đến thứ Sáu', 'work'));
        filter.add(new Option('Thứ Bảy và Chủ nhật', 'weekend'));
        filter.onchange = () => single.requestSubmit();
      }
      if (key !== 'bat-tu') single.requestSubmit();
    }
    if (!out.hasChildNodes()) {
      const art = $('wheel').firstElementChild.cloneNode(true);
      art.querySelector('defs').remove();
      out.append(art);
    }
  }
  function route(hash) {
    const id = hash.slice(1);
    if (id === 'lexicon') $('lexicon').open = true;
    if (id === 'duyen-phan' || id === 'gia-dinh') {
      const next = id === 'gia-dinh';
      if ($('shared').hidden || family !== next) {
        family = next;
        peopleReset();
      }
      $('kind').textContent = 'Thiên Thư · Đọc cùng nhau';
      $('pair-title').textContent = family ? 'Sách Gia Đình' : 'Sách Duyên Phận';
      $('pair-intro').textContent = family
        ? 'Đặt lá số từng người cạnh nhau để hiểu thêm về nếp nhà.'
        : 'Hai lá số, hai góc nhìn về cách lắng nghe, vun đắp và chia sẻ.';
      $('shared').hidden = false;
      $('shared').scrollIntoView();
    } else if (Object.hasOwn(tools, id)) {
      $('utility').hidden = false;
      if (id !== mode) tool(id);
      $('utility').scrollIntoView();
    }
  }
  window.addEventListener('hashchange', () => route(location.hash));
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (a && a.hash && a.hash === location.hash) route(a.hash);
  });
  route(location.hash);
}
