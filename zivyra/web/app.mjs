import { caseReading, season } from './casebook.mjs';
import { yearLines, overlay, yearlySeat, schools } from './method.mjs';
import { cleanName, nameReading } from './names.mjs';
import { proof as proofOf } from './reading.mjs';
import { basic, bond, category, money, heading, valid, palace } from './essays.mjs';
let lunarMonths, baseYear;
import { sky, linkMap } from './cosmos.mjs';
import { life, reader, highlights, majors } from './books.mjs';
import { setupTools } from './tools.mjs';
import { gradeId } from '../src/vn-profile.mjs';
import { compareNatal, flowStars } from '../src/horoscope-reference.mjs';
import { chapters, period } from '../src/interpretation.mjs';
import { meaning, lookup, source } from '../src/knowledge.mjs';
import { library } from './library.mjs';
import { download } from './export.mjs';
let current = null,
  sourceInput = null,
  pinned = null,
  reading = null;
const pillar = (p) => STEM_VN[p.stem] + ' ' + BRANCH_VN[p.branch];
import { BRANCH_VN, STEM_VN, vn } from './labels.mjs';
const $ = (id) => document.getElementById(id),
  form = $('birth'),
  fields = form.elements;
let worker = null,
  timer = null;
const node = (tag, txt, cls) => {
  const n = document.createElement(tag);
  if (txt !== undefined) n.textContent = txt;
  if (cls) n.className = cls;
  return n;
};
const fmt = (d) => [d.day, d.month, d.year].join('/');

function definition(title, text) {
  const item = node('details');
  item.append(node('summary', title), node('p', text, 'hint'));
  return item;
}
function searchStars() {
  if (!$('lexicon').open) return;
  const kind = $('star-kind').value;
  const rows = lookup($('star-search').value, kind);
  $('lexicon-rule').textContent =
    kind === 'Vòng Thái Tuế'
      ? 'Mười hai sao gốc theo chi năm sinh. Quan Phù thuộc vòng này, Quan Phủ thuộc vòng Bác Sĩ. Đổi tuổi mụ chỉ đổi lưu tinh.'
      : kind === 'Vòng Bác Sĩ'
        ? 'Lộc Tồn định vị Bác Sĩ. Mười hai sao trong vòng được liệt kê theo thứ tự an. Quan Phủ ở cuối vòng, còn Quan Phù thuộc vòng Thái Tuế.'
        : kind === 'Xung chiếu'
          ? 'Hai sao ở hai cung đối diện, cách nhau sáu cung. Chỉ xét vị trí, chưa kết luận cách cục.'
          : kind === 'Giáp cung'
            ? 'Hai sao nằm ở hai cung kề hai bên cung đang xét. Chỉ xét vị trí, chưa kết luận cách cục.'
            : kind === 'Đồng cung'
              ? 'Hai sao phải cùng ở một cung trên bàn số.'
              : kind === 'Tam hợp'
                ? 'Tìm đủ các sao trong một cung và hai cung tam hợp của nó. Chỉ xét vị trí, chưa kết luận cách cục.'
                : '';
  $('match-count').textContent = rows.length
    ? rows.length + ' mục · Chọn tên để đọc gợi ý.'
    : 'Không tìm thấy tên phù hợp.';
  const matches = $('matches');
  matches.replaceChildren(...rows.map((row) => definition(row.name + ' · ' + row.kind, row.text)));
  matches.scrollTop = 0;
}
$('lexicon-source').textContent =
  source + '. Tên theo hồ sơ Việt lasotuvi. Có thể tìm không dấu, không cần nhập ngày sinh.';
$('lexicon').addEventListener('toggle', searchStars);
$('star-search').addEventListener('input', searchStars);
$('star-kind').addEventListener('change', searchStars);
function tone(s) {
  if (!s.ref) return '';
  if (s.marker === 95) return 'coral';
  return ['aqua', 'amber', 'coral', 'jade', 'ivory'][s.ref % 5];
}
function showDetail(p) {
  const detail = $('detail');
  detail.replaceChildren(
    node('h3', 'Cung ' + vn(p.id)),
    node('p', pillar(p) + '  ·  Đại hạn ' + p.decade.join('–') + ' tuổi', 'chip'),
  );
  detail.scrollTop = 0;
  const chapter = reading?.[p.branch];
  if (chapter) {
    detail.append(
      node('strong', chapter.topic),

      node(
        'p',
        'Tam hợp cùng ' +
          chapter.trine.map(vn).join(' và ') +
          '. Xung chiếu từ ' +
          vn(chapter.opposite) +
          '.',
      ),
      node('p', chapter.source, 'hint'),
    );
    if (chapter.groups.length) {
      const proof = node('details', undefined, 'group-proof');
      proof.append(node('summary', 'Vị trí các sao trong tổ hợp'));
      for (const { kind, members } of chapter.groups) {
        proof.append(
          node('strong', kind),
          node('p', members.map((s) => s.name + ' (' + BRANCH_VN[s.branch] + ')').join(' · ')),
        );
      }
      proof.append(
        node(
          'p',
          'Chỉ ghi nhận vị trí trên bàn số lasotuvi. Việc xác định cách cục còn chờ thẩm định.',
          'hint',
        ),
      );
      detail.append(proof);
    }
    if (p.tuan || p.triet)
      detail.append(node('p', [p.tuan ? 'Tuần' : '', p.triet ? 'Triệt' : ''].filter(Boolean).join(' · ')));
  }
  const list = node('div', undefined, 'stars');
  const addGroup = (label, stars) => {
    if (!stars.length) return;
    list.append(node('h4', label + ' · ' + stars.length, 'rubric'));
    for (const s of stars) {
      const text = [
        vn(s.id),
        vn(s.brightness),
        s.transformation ? 'Hóa ' + vn(s.transformation) : '',
        vn(s.markerBrightness),
      ]
        .filter(Boolean)
        .join(' · ');
      const item = definition(text, meaning(s.ref) ?? 'Chưa có diễn giải đã duyệt cho sao này.');
      item.className = tone(s);
      if (s.type === 'major' && chapter) {
        const card = node('div', undefined, 'major-card');
        card.append(node('strong', text, tone(s)), node('p', meaning(s.ref)));
        list.append(card);
      } else list.append(item);
    }
  };
  if (chapter) {
    detail.append(
      node('h4', 'Kết luận', 'rubric'),
      ...palace(current, p)
        .split('\n\n')
        .map((x) => node('p', x)),
    );
    const readingCase = node('details');
    const [caseTitle, ...lines] = caseReading(current, p).split('\n\n');
    readingCase.append(node('summary', caseTitle), ...lines.map((line) => node('p', line)));
    detail.append(readingCase);
    for (const label of [
      'Chính tinh',
      'Cát tinh',
      'Sát tinh · Hung tinh',
      'Phụ tinh khác',
      'Vòng Tràng Sinh',
    ]) {
      const stars = p.stars.filter((s) => category(s) === label);
      if (label === 'Chính tinh' && !stars.length)
        list.append(node('h4', 'Chính tinh · Vô chính diệu', 'rubric'));
      addGroup(label, stars);
    }
    const age = $('age').valueAsNumber;
    if (valid(age)) {
      const a = period(current, age),
        changes = overlay(current, a.stem).filter((x) => x.branch === p.branch);
      list.append(node('h4', 'Sao lưu năm ' + pillar(a) + ' (' + a.year + ')', 'rubric'));
      const senses = {
        Lộc: 'Cơ hội có thêm nguồn lực',
        Quyền: 'Quyền chủ động và trách nhiệm tăng',
        Khoa: 'Uy tín và sự ghi nhận được coi trọng',
        Kỵ: 'Dễ bận tâm vì việc còn vướng',
      };
      for (const x of changes)
        list.append(
          node('b', 'L. Hóa ' + x.label, 'amber'),
          node('p', x.text + '. ' + senses[x.label] + '.'),
        );
      if (!changes.length) list.append(node('p', 'Không có Tứ Hóa lưu niên tại cung này.'));
      list.append(
        node(
          'small',
          'Chỉ hiện Tứ Hóa năm theo bảng đang an. Các lớp đối chiếu khác xem ở phần Đại hạn.',
          'hint',
        ),
      );
      const month = season(current, p, a.year);
      if (month) list.append(node('p', month));
      const other = compareNatal(current)?.ref;
      if (other && a.year >= other.year && a.year < other.year + 120) {
        const cross = flowStars(other, a.year).filter((s) => s.branch === p.branch && s.ref < 92);
        if (cross.length) {
          list.append(
            node('h4', 'Lưu tinh đối chiếu · horoscope', 'rubric'),
            node('small', 'Cùng địa chi, tra riêng theo nguồn horoscope. Không nhập vào sao gốc.', 'hint'),
          );
          for (const s of cross)
            list.append(node('b', 'L. ' + s.name), node('p', meaning(s.ref) ?? 'Chưa có lời giải riêng.'));
        }
      }
      list.append(node('h4', 'Tam phương tứ chính', 'rubric'));
      for (const i of [...p.trine, p.oppositeBranch])
        list.append(
          node(
            'p',
            (i === p.oppositeBranch ? 'Xung chiếu' : 'Tam hợp') + ' · ' + proofOf(current.palaces[i]),
          ),
        );
      const ln = yearlySeat(current, a);
      list.append(
        node(
          'small',
          [
            a.decade === null ? 'Ngoài đại vận đã an' : 'Đại vận · ' + proofOf(current.palaces[a.decade]),
            ln === null ? '' : 'Lưu niên đại hạn (thử) · ' + vn(current.palaces[ln].id),
            'Tiểu hạn các năm ' + BRANCH_VN[p.minorYearBranch],
          ]
            .filter(Boolean)
            .join(' · '),
          'hint',
        ),
      );
    }
  } else {
    addGroup('Chính tinh', majors(p));
    addGroup(
      'Phụ tinh',
      p.stars.filter((s) => s.type !== 'major'),
    );
  }
  detail.append(list);
  if (p.borrowedStars.length)
    detail.append(node('p', 'Mượn đối cung: ' + p.borrowedStars.map(vn).join(', ')));
  const back = node('a', '↑ Trở lại bàn số');
  back.href = '#atlas';
  detail.append(back);
}
function timeNote(n) {
  const clock = (...v) => v.map((x) => String(x).padStart(2, '0')).join(':');
  const solar = n.correction;
  const hour = solar?.hour ?? n.clockHour;
  const steps = [];
  if (solar) {
    const base = new Date(Date.UTC(n.solar.year, n.solar.month - 1, n.solar.day + solar.dayOffset));
    const local = [base.getUTCDate(), base.getUTCMonth() + 1, base.getUTCFullYear()].join('/');
    const delta = Math.abs(solar.correctionSeconds);
    const when = ['hôm trước', 'cùng ngày', 'hôm sau'][solar.dayOffset + 1];
    steps.push(
      'Giờ sinh ' +
        clock(n.clockHour, n.clockMinute) +
        ' → giờ mặt trời xấp xỉ ' +
        clock(solar.hour, solar.minute, solar.second) +
        ' ' +
        when +
        ' (' +
        local +
        ').',
      'Hiệu chỉnh ' +
        (solar.correctionSeconds < 0 ? 'lùi ' : solar.correctionSeconds > 0 ? 'tiến ' : '') +
        Math.floor(delta / 60) +
        ' phút ' +
        (delta % 60) +
        ' giây.',
    );
  }
  if (hour === 23)
    steps.push(n.lateZi === 'next-day' ? 'Tý muộn tính sang ngày kế tiếp.' : 'Tý muộn giữ nguyên ngày.');
  if (hour === 0) steps.push('Tý đầu ngày giữ nguyên ngày.');
  if (solar && (solar.dayOffset || hour === 23 || hour === 0))
    steps.push('Sau khi xét giờ Tý, ngày an sao là ' + fmt(n.adjustedSolar) + '.');
  if (n.lunar.leapMonth && n.leapPolicy === 'split')
    steps.push(
      n.lunar.day <= 15
        ? 'Nửa đầu tháng nhuận dùng tháng gốc.'
        : 'Từ ngày 16 tháng nhuận, an sao theo tháng kế tiếp.',
    );
  return steps.join(' ');
}
// Identity is kept out of the birth payload, comparison profiles and IndexedDB.
function personal() {
  const name = cleanName(fields.fullName.value),
    place = cleanName(fields.place.value);
  return { name, place, parts: nameReading(name, fields.story.value) };
}
function renderPersonal() {
  const { name, parts } = personal();
  $('result-title').textContent = name ? 'Lá số của ' + name : 'Lá số của bạn';
  const el = $('name-note');
  el.hidden = !parts.length || !reading;
  if (!el.hidden) {
    el.append(node('small', 'Danh tự · Lời gửi gắm', 'rubric'), node('h3', name));
    for (const part of parts) el.append(node('p', part.text));
    el.append(node('small', 'Đọc theo âm gọi và lời gia đình. Tên không dùng để an sao.', 'hint'));
  }
}
function drawBasic(c, age) {
  const host = $('basic');
  host.replaceChildren(
    node('p', 'Luận giải cơ bản', 'eyebrow'),
    node('h2', 'Những gì lá số cho thấy'),
    node(
      'p',
      'Mỗi mặt đời một kết luận, xét cả điểm mạnh và điều cần giữ trên lá số. Từng năm và từng chặng tuổi được luận riêng trong Sách Trọn Đời.',
    ),
  );
  const panel = node('div', undefined, 'verdict');
  const hold = money(c, age);
  const links = [
    [
      'Năm cần giữ tiền',
      hold
        ? heading(hold.a) + ' · ' + hold.k.text
        : valid(age)
          ? 'Chưa thấy lưu Kỵ ở Tài Bạch hay Điền Trạch trong các năm xét'
          : 'Cần chọn năm xem',
      5,
      hold ? hold.a.age - age : undefined,
    ],
    [
      'Khung tuổi dễ thành hôn',
      bond(c)
        .map((a) => a.age + ' tuổi mụ (' + a.year + ')')
        .join(', '),
      2,
      10,
    ],
  ];
  for (const [label, value, ch, at] of links) {
    const row = node('p'),
      link = node('button', 'Chương ' + ch, 'ref-link');
    link.type = 'button';
    link.onclick = () => $('book').openPart(ch, true, at);
    row.append(node('b', label + ' · '), node('span', value + ' '), link);
    panel.append(row);
  }
  panel.append(
    node(
      'small',
      'Mốc tham khảo theo lưu Hóa Kỵ và những lần tiểu hạn vào Phu Thê từ 20 đến 50 tuổi mụ. Không khẳng định mất tiền hay năm cưới.',
      'hint',
    ),
  );
  host.append(panel);
  for (const [label, sub, conclusions] of basic(c)) {
    const box = node('div', undefined, 'verdict');
    host.append(node('h3', label), node('p', sub, 'hint'), box);
    box.append(node('strong', 'Kết luận', 'rubric'));
    for (const item of conclusions) {
      const row = node('p');
      row.append(node('b', item.title + ' · '), document.createTextNode(item.text));
      box.append(row, node('p', item.note, 'advice'));
    }
  }
}
function drawBook() {
  const c = current,
    n = c.normalized;
  const age = $('age').valueAsNumber;
  const chapter = Number($('book').dataset.chapter ?? 0);
  const meta = [
    'Âm lịch ' + fmt(n.lunar) + (n.lunar.leapMonth ? ' nhuận' : ''),
    pillar(c.canChi.year),
    c.polarity + ' ' + (n.genderForChart === 'male' ? 'Nam' : 'Nữ'),
    'Mệnh ' + c.natalElement,
    vn(c.fiveElementsClass),
  ];
  if (age >= 1 && age <= 120 && Number.isInteger(age)) meta.push('Năm xem ' + (n.effective.year + age - 1));
  if (c.yearStem === 6) meta.push('Can Canh theo lasotuvi · Thiên Đồng hóa Khoa, Thái Âm hóa Kỵ');
  if (c.yearStem === 8) meta.push('Can Nhâm theo lasotuvi · Thiên Phủ hóa Khoa');
  if (n.lunar.leapMonth) meta.push('An sao theo tháng ' + n.effective.month);
  const { name, place, parts } = personal();
  const pages = life(c, reading, age, n.effective.year + age - 1 === baseYear ? lunarMonths : null);
  drawBasic(c, age);
  if (parts.length) pages.push(['Danh tự · ' + name, parts]);
  if (place) meta.unshift(place);
  if (name) meta.unshift(name);
  meta.push('Giờ ' + BRANCH_VN[n.branch]);
  reader($('book'), 'Sách Trọn Đời', meta.join('  ·  '), pages, node, chapter);
}
function go(el) {
  el.focus({ preventScroll: true });
  el.scrollIntoView();
}
function drawQuick(c) {
  const buttons = (text, fn) => {
    const b = node('button', text);
    b.onclick = fn;
    return b;
  };
  for (const [i, card] of highlights(c).entries()) {
    const box = node('article'),
      links = node('div', undefined, 'read-more');
    links.append(node('span', 'Tìm hiểu'));
    for (const s of card.refs) links.append(buttons(vn(s.id), () => findStar(vn(s.id))));
    if (i === 2) links.append(buttons('Hóa Kỵ', () => findStar('Hóa Kỵ')));
    links.append(
      buttons('Cung ' + vn(card.p.id), () => {
        select(card.p);
        go($('detail'));
      }),
    );
    box.append(node('small', '0' + (i + 1), 'rubric'), node('h3', card.title), node('p', card.text), links);
    $('cards').append(box);
  }
}
function findStar(text = '') {
  $('lexicon').open = true;
  $('star-search').value = text;
  $('star-kind').selectedIndex = 0;
  searchStars();
  if (text && $('matches').firstElementChild) $('matches').firstElementChild.open = true;
  $('lexicon').scrollIntoView();
  $('star-search').focus({ preventScroll: true });
}
function select(p) {
  for (const x of $('board').querySelectorAll('button'))
    x.setAttribute('aria-pressed', String(+x.dataset.branch === p.branch));
  $('board').querySelector('.links')?.remove();
  if (reading) $('board').querySelector('.center').prepend(linkMap(p));
  showDetail(p);
}
function render(c, input, year, months) {
  baseYear = year;
  lunarMonths = months;
  current = c;
  sourceInput = { ...input, precision: fields.precision.value };
  if (fields.precision.value === 'branch') {
    sourceInput.birthBranch = fields.birthBranch.value;
    delete sourceInput.clockHour;
    delete sourceInput.clockMinute;
  }
  reading = chapters(c);
  renderPersonal();
  $('facts').textContent = c.canChi
    ? ['Năm', 'Tháng', 'Ngày', 'Giờ'].map((k, i) => k + ' ' + pillar(Object.values(c.canChi)[i])).join(' · ')
    : 'iztro · Chỉ tham chiếu, chưa có luận giải.';
  for (const id of ['quick', 'timeline', 'book', 'jump']) $(id).hidden = !reading;
  $('life-link').href = reading ? '#book' : '#lap-la-so';
  $('tron-doi').href = $('life-link').href;
  if (reading) {
    const age = year === null ? NaN : year - c.normalized.effective.year + 1;
    $('age').value = age >= 1 && age <= 120 ? age : '';
    $('year-now').textContent =
      year === null
        ? 'Ngoài giới hạn lịch Việt. Hãy chọn tuổi mụ.'
        : 'Năm âm tại thời điểm lập · ' + year + ' (UTC+7)';
    drawQuick(c);
  }
  if (reading) {
    for (const p of [...c.palaces].sort((a, b) => a.decade[0] - b.decade[0])) {
      const b = node('button', p.decade.join('–'), 'secondary');
      b.type = 'button';
      b.dataset.branch = p.branch;
      b.onclick = () => {
        $('age').value = p.decade[0];
        updatePeriod();
      };
      $('decades').append(b);
    }
    updatePeriod();
  }
  compare();

  $('placeholder').hidden = true;
  $('result').hidden = false;
  $('clear').hidden = false;
  $('status').textContent = 'Đã tạo lá số tham chiếu.';
  const n = c.normalized;
  $('normalized').textContent =
    'Dương ' +
    fmt(n.solar) +
    ' · Ngày an sao ' +
    fmt(n.adjustedSolar) +
    ' · Âm ' +
    fmt(n.lunar) +
    (n.lunar.leapMonth ? ' (nhuận)' : '') +
    ' · Giờ ' +
    BRANCH_VN[n.branch] +
    ' · ' +
    (n.calendarProfile === 'CN_REFERENCE' ? 'Lịch Trung Quốc tham chiếu' : 'Lịch Việt UTC+7 thử nghiệm') +
    ' · Quy tắc giờ Tý: ' +
    (n.lateZi === 'next-day' ? 'sang ngày' : 'giữ ngày') +
    (n.lunar.leapMonth
      ? ' · Tháng an sao ' + n.effective.month + (n.effective.leapMonth ? ' nhuận' : '')
      : '');
  $('clock-note').textContent = timeNote(n);
  $('clock-note').hidden = !$('clock-note').textContent;
  const board = $('board');
  board.replaceChildren();
  const center = node('div', undefined, 'center');
  center.append(node('strong', '✧ ZIVYRA'), node('small', 'THIÊN THƯ', 'rubric'));
  const facts = node('dl');
  function row(label, value) {
    facts.append(node('dt', label), node('dd', value));
  }
  const { name, place } = personal();
  if (name) row('Họ tên', name);
  if (place) row('Nơi sinh', place);
  row('Năm sinh', pillar({ stem: c.yearStem, branch: c.yearBranch }));
  row('Dương lịch', fmt(n.solar));
  row('Âm lịch', fmt(n.lunar) + (n.lunar.leapMonth ? ' nhuận' : ''));
  row(
    'Giờ sinh',
    fields.precision.value === 'branch'
      ? fields.birthBranch.selectedOptions[0].textContent
      : [n.clockHour, n.clockMinute].map((x) => String(x).padStart(2, '0')).join(':') +
          ' · ' +
          BRANCH_VN[n.branch],
  );
  row('Cục', vn(c.fiveElementsClass));
  if (reading) {
    row('Bản mệnh', c.polarity + ' ' + (n.genderForChart === 'male' ? 'Nam' : 'Nữ') + ' · ' + c.natalElement);
    row('Thân cư', vn(c.palaces.find((p) => p.isThan).id));
    row('Năm xem', $('period').firstElementChild?.textContent ?? 'Chọn tuổi mụ');
    facts.lastChild.id = 'center-year';
  } else {
    row('Mệnh chủ', vn(c.soul));
    row('Thân chủ', vn(c.body));
  }
  center.append(facts);
  board.append(center);
  for (const p of c.palaces) {
    const b = node('button', undefined, 'palace' + (p.isMenh ? ' menh' : ''));
    b.type = 'button';
    b.dataset.branch = p.branch;
    const top = node('span', undefined, 'palace-top');
    top.append(
      node('span', STEM_VN[p.stem][0] + '.' + BRANCH_VN[p.branch]),
      node('strong', vn(p.id), 'palace-title'),
      node('b', p.decade[0]),
    );
    b.append(top);
    if (p.isThan) b.append(node('span', 'Thân', 'tag'));
    const short = (s) => vn(s.id) + (s.brightness ? ' (' + vn(s.brightness)[0] + ')' : '');
    for (const s of majors(p)) b.append(node('strong', short(s), 'star ' + tone(s)));
    if (!majors(p).length) b.append(node('span', 'Vô chính diệu', 'vacant'));
    const minor = node('span', undefined, 'minor');
    const stage = p.stars.find((s) => s.ref >= 39 && s.ref <= 50);
    for (const s of p.stars) {
      if (s.type !== 'major' && s !== stage) minor.append(node('span', short(s), tone(s)));
      if (s.transformation) minor.append(node('b', 'Hóa ' + vn(s.transformation), tone(s)));
    }
    b.append(
      minor,
      node(
        'span',
        [p.tuan ? 'Tuần' : '', stage ? vn(stage.id) : '', p.triet ? 'Triệt' : ''].filter(Boolean).join(' · '),
        'stage',
      ),
    );
    b.onclick = () => {
      select(p);
      if (matchMedia('(max-width: 1020px)').matches) go($('detail'));
    };
    board.append(b);
  }
  select(c.palaces.find((p) => p.isMenh));
  go($(reading ? 'quick' : 'atlas'));
}
function stop() {
  if (worker) worker.terminate();
  worker = null;
  clearTimeout(timer);
  form.querySelector('button[type=submit]').disabled = false;
}
function clearResult() {
  stop();
  current = null;
  sourceInput = null;
  reading = null;
  for (const key of ['facts', 'clock-note', 'period', 'compare', 'notice', 'decades'])
    $(key).replaceChildren();
  $('reference').open = false;
  $('reference-body').replaceChildren();
  $('age').value = '';
  for (const id of ['cards', 'book', 'year-now', 'view-year']) $(id).replaceChildren();
  $('view-year').value = '';
  delete $('book').dataset.chapter;
  delete $('book').openPart;
  $('basic').replaceChildren();
  for (const id of ['life-link', 'tron-doi']) $(id).href = '#lap-la-so';
  $('result').hidden = true;
  $('clear').hidden = false;
  $('placeholder').hidden = false;
  $('name-note').replaceChildren();
  $('name-note').hidden = true;
  $('result-title').textContent = 'Lá số của bạn';
  $('board').replaceChildren();
  $('detail').replaceChildren();
  $('normalized').textContent = '';
  $('status').textContent = 'Chưa có lá số. Điền thông tin để bắt đầu.';
  $('error').hidden = true;
}
function fail(message) {
  stop();
  $('error').textContent = message;
  $('error').hidden = false;
  $('status').textContent = 'Chưa lập được lá số.';
}
fields.calendar.addEventListener('change', () => {
  $('leap-row').hidden = fields.calendar.value === 'solar';
  if (fields.calendar.value === 'solar') fields.leapMonth.checked = false;
  fields.utcOffsetMinutes.value = fields.calendar.value === 'lunar-cn-reference' ? '480' : '420';
});
function syncForm() {
  const byBranch = fields.precision.value === 'branch',
    unknown = fields.unknownTime.checked;
  $('branch-fields').hidden = !byBranch;
  $('clock-fields').hidden = byBranch;
  fields.birthBranch.disabled = !byBranch || unknown;
  for (const key of ['clockHour', 'clockMinute']) fields[key].disabled = byBranch || unknown;
  $('story-row').hidden = !cleanName(fields.fullName.value);
  if ($('story-row').hidden) fields.story.value = '';
  setPolicy();
}
for (const h of [0, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23]) {
  const label =
    h === 0
      ? 'Tý đầu ngày · 00:00–00:59'
      : h === 23
        ? 'Tý cuối ngày · 23:00–23:59'
        : BRANCH_VN[(h + 1) / 2] +
          ' · ' +
          String(h).padStart(2, '0') +
          ':00–' +
          String(h + 1).padStart(2, '0') +
          ':59';
  fields.birthBranch.add(new Option(label, h));
}
for (const location of 'An Giang|Bà Rịa – Vũng Tàu|Bắc Giang|Bắc Kạn|Bạc Liêu|Bắc Ninh|Bến Tre|Bình Định|Bình Dương|Bình Phước|Bình Thuận|Cà Mau|Cần Thơ|Cao Bằng|Đà Nẵng|Đắk Lắk|Đắk Nông|Điện Biên|Đồng Nai|Đồng Tháp|Gia Lai|Hà Giang|Hà Nam|Hà Nội|Hà Tĩnh|Hải Dương|Hải Phòng|Hậu Giang|Hòa Bình|Huế|Hưng Yên|Khánh Hòa|Kiên Giang|Kon Tum|Lai Châu|Lâm Đồng|Lạng Sơn|Lào Cai|Long An|Nam Định|Nghệ An|Ninh Bình|Ninh Thuận|Phú Thọ|Phú Yên|Quảng Bình|Quảng Nam|Quảng Ngãi|Quảng Ninh|Quảng Trị|Sóc Trăng|Sơn La|Tây Ninh|Thái Bình|Thái Nguyên|Thanh Hóa|Thừa Thiên Huế|Tiền Giang|TP. Hồ Chí Minh|Trà Vinh|Tuyên Quang|Vĩnh Long|Vĩnh Phúc|Yên Bái'.split(
  '|',
))
  $('provinces').append(new Option(location, location));
fields.unknownTime.addEventListener('change', syncForm);
fields.precision.addEventListener('change', syncForm);
fields.fullName.addEventListener('input', syncForm);
$('clear').addEventListener('click', () => {
  pinned = null;
  clearResult();
  $('clear').hidden = true;
  $('saved').replaceChildren();
  $('erase').hidden = true;
  form.reset();
  fields.calendar.dispatchEvent(new Event('change'));
  fields.unknownTime.dispatchEvent(new Event('change'));
});
function invalidateResult() {
  if (!current && !worker && $('error').hidden) return;
  clearResult();
  $('status').textContent = 'Thông tin đã đổi. Hãy an sao lại để xem, lưu hoặc xuất lá số.';
}
form.addEventListener('input', invalidateResult);
form.addEventListener('change', invalidateResult);
form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearResult();
  if (fields.unknownTime.checked) {
    fail('Chưa biết giờ sinh: không thể lập một lá số duy nhất.');
    return;
  }
  // The first hour represents a whole branch. No solar adjustment or invented minute is displayed.
  const byBranch = fields.precision.value === 'branch';
  const data = {
    calendar: fields.calendar.value,
    year: Number(fields.year.value),
    month: Number(fields.month.value),
    day: Number(fields.day.value),
    clockHour: byBranch ? Number(fields.birthBranch.value) : Number(fields.clockHour.value),
    clockMinute: byBranch ? 0 : Number(fields.clockMinute.value),
    genderForChart: fields.genderForChart.value,
    utcOffsetMinutes: Number(fields.utcOffsetMinutes.value),
    unknownTime: false,
    profile: fields.profile.value,
    trueSolar: fields.trueSolar.checked,
    longitude: fields.trueSolar.checked ? fields.longitude.valueAsNumber : undefined,
    leapMonth: fields.leapMonth.checked,
    lateZi: fields.lateZi.value,
    leapPolicy: fields.leapPolicy.value,
  };
  try {
    worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    form.querySelector('button[type=submit]').disabled = true;
    $('status').textContent = 'Đang an sao trên thiết bị…';
    const active = worker;
    worker.onmessage = ({ data: response }) => {
      if (active !== worker) return;
      stop();
      if (response.ok) render(response.chart, data, response.year, response.months);
      else fail(response.message);
    };
    worker.onerror = () => active === worker && fail('Engine không hoạt động. Hãy thử lại.');
    timer = setTimeout(() => fail('Engine quá thời gian xử lý.'), 15000);
    worker.postMessage({ birth: data, at: Date.now() });
  } catch {
    fail('Không thể khởi động engine.');
  }
});

function comparisonTable() {
  const table = node('table');
  const row = (tag, ...values) => {
    const tr = node('tr');
    tr.append(...values.map((v) => node(tag, v)));
    table.append(tr);
  };
  return { table, row };
}
function majorTable(a, b, left, right, stars) {
  const { table, row } = comparisonTable();
  row('th', 'Hạng mục', left, right);
  function compare(label, x, y, comparable = true) {
    row('td', label, x, y);
    if (comparable && x !== y) table.lastElementChild.className = 'different';
  }
  compare('Hành Mệnh', a.element, b.element);
  compare('Cục', a.cuc, b.cuc);
  compare('Sinh khắc', a.relation, b.relation);
  const position = (board, i) =>
    BRANCH_VN[board.major[i]] + ' · ' + (vn(gradeId[board.grades[i]]) || 'Chưa có');
  for (const [i, star] of stars.entries())
    compare(
      star.name,
      position(a, i),
      position(b, i),
      a.major[i] !== b.major[i] || (a.grades[i] !== '-' && b.grades[i] !== '-'),
    );
  return table;
}
function showMajors({ majors: { main, origin, reference, stars }, shifted }) {
  const group = node('details');
  group.id = 'major-comparison';
  group.append(
    node('summary', '14 chính tinh và Mệnh – Cục'),
    node('h4', 'Hai nguồn cùng dùng tháng gốc'),
    node('p', 'Mỗi dòng sao ghi địa chi và độ sáng. lasotuvi chưa ghi độ sáng Thiên Phủ.', 'hint'),
  );
  if (origin.relation !== reference.relation)
    group.append(
      node(
        'strong',
        'Hai nguồn khác nhau về sinh khắc. Kết quả này chờ thẩm định và không dùng để luận giải.',
      ),
    );
  group.append(majorTable(origin, reference, 'lasotuvi', 'horoscope', stars));
  if (shifted) {
    const moved = stars.filter((s) => s.monthMoved).length;
    const grades = stars.filter((s) => s.monthGradeChanged).length;
    group.append(
      node('h4', 'Ảnh hưởng của tháng an sao trong lasotuvi'),
      node('p', moved + ' sao đổi cung và ' + grades + ' sao đổi độ sáng khi chuyển tháng.'),
      majorTable(origin, main, 'Tháng gốc', 'Bàn số', stars),
    );
  }
  return group;
}
function showMinors({ minors: other, stem, shifted, malefics, ref, khoiViet }, six = false) {
  const minors = six ? malefics : other;
  const group = node('details');
  group.id = six ? 'malefic-comparison' : 'minor-comparison';
  const { table, row } = comparisonTable();
  const position = ({ branch, grade }) => [BRANCH_VN[branch], vn(gradeId[grade])].filter(Boolean).join(' · ');
  const moved = minors.filter((s) => s.schoolMoved);
  const graded = minors.filter((s) => s.schoolGradeChanged);
  group.append(
    node('summary', six ? 'Sáu sát tinh theo năm và giờ' : '14 phụ tinh theo giờ, tháng và năm'),
    node(
      'h4',
      six
        ? [
            STEM_VN[stem],
            BRANCH_VN[(ref.year - 4) % 12],
            '·',
            stem % 2 ? 'Âm' : 'Dương',
            current.normalized.genderForChart === 'male' ? 'nam' : 'nữ',
            '· giờ',
            BRANCH_VN[current.normalized.branch],
          ].join(' ')
        : 'Tháng gốc · Can ' + STEM_VN[stem],
    ),
    node(
      'p',
      moved.length
        ? 'Khác vị trí ở ' + moved.map((s) => s.name).join(', ') + '.'
        : 'Cả ' + minors.length + ' vị trí đều khớp.',
    ),
    node(
      'p',
      graded.length
        ? 'Khác độ sáng ở ' + graded.map((s) => s.name).join(', ') + '.'
        : six
          ? 'Độ sáng của sáu sao đều khớp.'
          : 'Độ sáng Văn Xương và Văn Khúc khớp.',
    ),
    node(
      'p',
      six
        ? moved.length
          ? 'Năm Sửu, Tỵ, Dậu có cung khởi Hỏa và Linh khác nhau. Độ sáng được tính tại vị trí của từng nguồn. Chờ thẩm định.'
          : 'Giữ tháng gốc khi đối chiếu. Vị trí và độ sáng chỉ dùng để tham khảo.'
        : 'Chỉ Xương và Khúc có độ sáng trong cả hai nguồn. Khác biệt chờ thẩm định.',
      'hint',
    ),
  );
  if (!six) {
    const at = (id) => BRANCH_VN[minors.find((s) => s.id === id).main.branch];
    group.append(
      node('h4', 'Thai Phụ và Phong Cáo'),
      node(
        'p',
        'Từ Văn Khúc tại ' +
          at(58) +
          ', tiến hai cung gặp Thai Phụ tại ' +
          at(84) +
          ', lùi hai cung gặp Phong Cáo tại ' +
          at(85) +
          '. Cả ba cùng dịch khi đổi chi giờ sinh. Đây là cách kiểm vị trí, chưa đủ để kết luận về công danh.',
      ),
    );
  }
  if (!six) {
    const at = (id) => BRANCH_VN[minors.find((s) => s.id === id).main.branch];
    group.append(
      node('h4', 'Tam Thai và Bát Tọa'),
      node(
        'p',
        'Ngày mùng một lấy Tả Phù tại ' +
          at(61) +
          ' làm điểm đầu của Tam Thai, Hữu Bật tại ' +
          at(62) +
          ' làm điểm đầu của Bát Tọa. Mỗi ngày sau đếm thuận một cung cho Tam Thai, nghịch một cung cho Bát Tọa. Trên lá số đang xem, Tam Thai ở ' +
          at(65) +
          ', Bát Tọa ở ' +
          at(66) +
          '. Khi đổi tháng an sao, hãy tra lại cả hai điểm đầu.',
      ),
    );
    group.append(
      node(
        'p',
        'Hai nguồn khác nhau về ngũ hành. Theo thứ tự Tam Thai và Bát Tọa, lasotuvi ghi Mộc và Thủy, horoscope ghi Thủy và Mộc. Phần đối chiếu chỉ xét vị trí.',
        'hint',
      ),
    );
    group.append(
      node('h4', 'Ân Quang và Thiên Quý'),
      node(
        'p',
        'Lấy ngày mùng hai làm mốc. Ân Quang khởi ở Văn Xương tại ' +
          at(57) +
          ', Thiên Quý khởi ở Văn Khúc tại ' +
          at(58) +
          '. Mỗi ngày sau, một sao tiến thuận, một sao đi nghịch. Với ngày mùng một, lùi Ân Quang và tiến Thiên Quý một cung. Kết quả ở đây là Ân Quang tại ' +
          at(67) +
          ', Thiên Quý tại ' +
          at(68) +
          '.',
      ),
      node(
        'p',
        'lasotuvi lấy Thiên Quý đối xứng với Ân Quang qua trục Sửu – Mùi. horoscope đếm từ Văn Khúc. Hai phép cho cùng vị trí vì Văn Xương và Văn Khúc vốn đối xứng qua trục ấy.',
        'hint',
      ),
    );
  }
  if (!six && khoiViet !== 'same') {
    group.append(
      node(
        'p',
        khoiViet === 'swapped'
          ? 'Khôi và Việt đổi chỗ cho nhau giữa hai nguồn.'
          : 'Hai nguồn đặt Khôi và Việt ở hai cặp cung khác nhau.',
      ),
    );
  }
  row('th', six ? 'Sát tinh' : 'Phụ tinh', 'lasotuvi', 'horoscope');
  for (const s of minors) {
    row('td', s.name, position(s.origin), position(s.reference));
    if (s.schoolMoved || s.schoolGradeChanged) table.lastElementChild.className = 'different';
  }
  group.append(table);
  if (shifted && !minors.some((s) => s.monthMoved)) {
    group.append(node('p', 'Đổi tháng an sao không làm thay đổi vị trí các sao trong bảng này.'));
  } else if (shifted) {
    const delta = comparisonTable();
    delta.row('th', 'Sao đổi cung', 'Tháng gốc', 'Bàn số');
    for (const s of minors.filter((s) => s.monthMoved))
      delta.row('td', s.name, position(s.origin), position(s.main));
    group.append(node('h4', 'Chỉ đổi tháng trong lasotuvi'), delta.table);
  }
  return group;
}
function cycleTable(stars) {
  const position = ({ branch, grade }) => BRANCH_VN[branch] + ' · ' + (grade ? vn(gradeId[grade]) : '—');
  const { table, row } = comparisonTable();
  row('th', 'Sao', 'lasotuvi', 'horoscope');
  for (const star of stars) {
    row('td', star.name, position(star.origin), position(star.reference));
    if (star.schoolMoved || star.schoolGradeChanged) table.lastElementChild.className = 'different';
  }
  return table;
}
function showLife({ life, ref, majors, rows, shifted }) {
  const group = node('details');
  group.id = 'life-comparison';
  const seat = (side) =>
    'Mệnh tại ' +
    BRANCH_VN[rows[0][side]] +
    ', ' +
    majors[side].cuc +
    ', khởi ở ' +
    BRANCH_VN[life[0][side].branch];
  const forward = (life[1].origin.branch - life[0].origin.branch + 12) % 12 === 1;
  const matches = life.filter((s) => !s.schoolMoved).length;
  group.append(
    node('summary', 'Vòng Tràng Sinh · ' + matches + '/12 vị trí trùng ở tháng gốc'),
    node('h4', seat('origin')),
    node(
      'p',
      'Năm sinh âm ' +
        ref.year +
        ' thuộc ' +
        (ref.year % 2 ? 'âm' : 'dương') +
        ', vòng đi ' +
        (forward ? 'thuận' : 'nghịch') +
        '. Dương nam, âm nữ đi thuận. Âm nam, dương nữ đi nghịch.',
    ),
    node(
      'p',
      'Thủy và Thổ khởi ở Thân, Mộc ở Hợi, Kim ở Tỵ, Hỏa ở Dần. Tràng Sinh và Trường Sinh cùng chỉ điểm khởi vòng.',
    ),
    cycleTable(life),
    node(
      'p',
      'Sau Tuyệt, lasotuvi an Dưỡng rồi Thai. Nguồn horoscope an Thai rồi Dưỡng. Đây là khác biệt giữa hai nguồn, chưa có kết luận chọn bên nào. Dấu — chỉ độ sáng chưa ghi.',
      'hint',
    ),
  );
  if (shifted) {
    const moved = life.filter((s) => s.monthMoved);
    group.append(
      node('h4', 'Khi đổi tháng an sao trong lasotuvi'),
      node(
        'p',
        seat('main') +
          '. ' +
          (moved.length
            ? moved.length + '/12 vị trí đổi cung.'
            : 'Điểm khởi giữ nguyên nên cả vòng vẫn ở các cung cũ.'),
      ),
    );
    if (moved.length) {
      const delta = comparisonTable();
      delta.row('th', 'Sao', 'Tháng gốc', 'Bàn số');
      for (const s of moved) delta.row('td', s.name, BRANCH_VN[s.origin.branch], BRANCH_VN[s.main.branch]);
      group.append(delta.table);
    }
  }
  return group;
}
function showTaiTho({ taiTho }) {
  const group = node('details');
  group.id = 'tai-tho-comparison';
  const [talent, endurance] = taiTho;
  const place = (s) =>
    BRANCH_VN[s.main.branch] + ' · ' + vn(current.palaces.find((p) => p.branch === s.main.branch).id);
  group.append(
    node('summary', 'Thiên Tài và Thiên Thọ · từ Mệnh và Thân'),
    node('h4', 'Thiên Tài tại ' + place(talent)),
    node('h4', 'Thiên Thọ tại ' + place(endurance)),
    node(
      'p',
      'Bảng dưới giữ tháng gốc ở cả hai nguồn. Lấy Tý làm bước đầu, đếm đến chi năm sinh. Với Thiên Tài, lasotuvi đi thuận từ Mệnh, horoscope đi nghịch. Với Thiên Thọ, cả hai đi thuận từ Thân.',
    ),
    cycleTable(taiTho),
    node(
      'p',
      talent.schoolMoved
        ? 'Hai cách an Thiên Tài cho hai vị trí khác nhau. Lá số chính giữ cách đi thuận.'
        : 'Ở năm Tý và Ngọ, đếm hai chiều cùng về một cung dù quy tắc khác nhau.',
    ),
    node(
      'p',
      'Hai nguồn cùng ghi hành Thổ. Dấu — chỉ độ sáng chưa ghi. Thiên Thọ không cho biết tuổi thọ của một người.',
    ),
  );
  if (talent.monthMoved)
    group.append(
      node(
        'p',
        'Lá số đang chuyển tháng nhuận sang tháng kế. Mệnh, Thân và cả hai sao cùng dịch một cung so với cột lasotuvi.',
      ),
    );
  return group;
}
function showQuanPhuc({ quanPhuc, stem }) {
  const group = node('details');
  group.id = 'quan-phuc-comparison';
  const [quan, phuc] = quanPhuc.map((star) => star.main.branch);
  const place = (b) => BRANCH_VN[b] + ' · cung ' + vn(current.palaces.find((p) => p.branch === b).id);
  const together = quan === phuc;
  group.append(
    node('summary', 'Thiên Quan và Thiên Phúc · can ' + STEM_VN[stem]),
    node('h4', together ? 'Đồng cung tại ' + place(quan) : 'Thiên Quan tại ' + place(quan)),
  );
  if (!together) group.append(node('p', 'Thiên Phúc tại ' + place(phuc)));
  group.append(
    cycleTable(quanPhuc),
    node(
      'p',
      'Cả hai sao an theo can năm sinh âm lịch. Đổi tuổi xem hay cách chia tháng nhuận vẫn giữ nguyên địa chi của hai sao. Dấu — chỉ độ sáng chưa được ghi.',
    ),
    node('h4', 'Hai cách ghi hành của Thiên Phúc'),
    node(
      'p',
      'Hai nguồn cùng ghi Thiên Quan thuộc Hỏa. Với Thiên Phúc, lasotuvi ghi Hỏa, horoscope ghi Thổ. Điểm khác này còn chờ thẩm định.',
    ),
    node(
      'p',
      together
        ? 'Lời chỉ dẫn và bàn tay giúp sức cùng gợi về một cung. Nghĩ đến chuyện ở cung ấy, ai đã giúp mình nhìn rõ lối đi, rồi còn ở lại đỡ mình bước đầu?'
        : 'Có người giúp ta bằng một lời chỉ dẫn, có người lặng lẽ đỡ đần lúc khó. Nhìn lại hai cung trên, việc nào cần hỏi người từng trải, việc nào mình có thể san sẻ với người khác?',
      'hint',
    ),
  );
  return group;
}
function showPhuong({ phuong, ref }) {
  const group = node('details');
  group.id = 'phuong-comparison';
  const [giai, phuongCac] = phuong;
  const branch = giai.main.branch;
  const palace = current.palaces.find((p) => p.branch === branch);
  const together = ['origin', 'main', 'reference'].every(
    (side) => giai[side].branch === phuongCac[side].branch,
  );
  group.append(
    node('summary', 'Giải Thần và Phượng Các · năm ' + BRANCH_VN[(ref.year - 4) % 12]),
    node(
      'h4',
      together ? 'Đồng cung tại ' + BRANCH_VN[branch] + ' · cung ' + vn(palace.id) : 'Cần đối chiếu vị trí',
    ),
    cycleTable(phuong),
    node(
      'p',
      'Từ Tuất ứng với năm Tý, đếm ngược mỗi năm một cung tới chi năm sinh để an Phượng Các. Giải Thần đi cùng Phượng Các. Đổi tuổi xem hoặc cách tính tháng nhuận không làm hai sao này di chuyển.',
    ),
    node('h4', 'Cùng vị trí, khác cách ghi ngũ hành'),
    node(
      'p',
      'Cả hai nguồn ghi Giải Thần thuộc Mộc. Riêng Phượng Các, lasotuvi ghi Thổ, horoscope ghi Mộc. Dấu — trong bảng chỉ độ sáng chưa được ghi.',
    ),
    node(
      'p',
      'Giải Thần gợi việc tháo gỡ, Phượng Các gợi sự nhã nhặn. Khi hai bên đều có lý, lời nào giúp người kia giữ thể diện mà việc khó vẫn được nói rõ?',
      'hint',
    ),
  );
  return group;
}
function showGiai({ giai, shifted }, { lunar, effective }) {
  const group = node('details');
  group.id = 'giai-comparison';
  const [thien, dia] = giai;
  const place = (s) => BRANCH_VN[s.branch];
  const month = lunar.month + (lunar.leapMonth ? ' nhuận' : '');
  group.append(
    node('summary', 'Thiên Giải và Địa Giải · tháng ' + month),
    node('h4', 'Đối chiếu theo tháng gốc'),
    cycleTable(giai),
    node(
      'p',
      'Thiên Giải khởi ở Thân vào tháng Giêng. Sang mỗi tháng, lasotuvi tiến hai cung, horoscope tiến một cung. ' +
        (thien.schoolMoved
          ? 'Vì vậy, tháng này hai nguồn lần lượt an tại ' +
            place(thien.origin) +
            ' và ' +
            place(thien.reference) +
            '.'
          : 'Tháng Giêng là điểm khởi đầu nên cả hai cùng an tại Thân.'),
    ),
    node(
      'p',
      'Địa Giải khởi ở Mùi, mỗi tháng tiến một cung. Cả hai nguồn cùng an tại ' + place(dia.origin) + '.',
    ),
    node('h4', 'Trên lá số đang xem'),
    node(
      'p',
      shifted
        ? 'Theo quy ước tháng nhuận đã chọn, tháng ' +
            month +
            ' được tính như tháng ' +
            effective.month +
            '. Việc đổi tháng tác động đến cả hai sao, riêng biệt với cách đếm cung của từng nguồn.'
        : 'Lá số giữ tháng ' + month + ' và dùng cách an của lasotuvi.',
    ),
  );
  for (const star of giai) {
    const palace = current.palaces.find((p) => p.branch === star.main.branch);
    group.append(
      node(
        'p',
        star.name +
          ' tại ' +
          place(star.main) +
          ' · cung ' +
          vn(palace.id) +
          '. ' +
          (star.id === 81
            ? 'Khi gặp việc khó, lời khuyên của ai giúp bạn nhìn ra chỗ vướng?'
            : 'Trong những điều có thể tự thu xếp, việc nhỏ nào làm ngay sẽ giúp bạn bớt một mối lo?'),
      ),
    );
  }
  group.append(
    node(
      'p',
      'Dấu — chỉ độ sáng chưa được ghi. Hai sao an theo tháng sinh, giữ nguyên khi đổi tuổi xem.',
      'hint',
    ),
  );
  return group;
}
function showDuc({ duc, thaiTue, ref }) {
  const group = node('details');
  group.id = 'duc-comparison';
  group.append(
    node('summary', 'Thiên Đức và Nguyệt Đức · vòng Thái Tuế'),
    node('h4', 'Năm sinh âm ' + ref.year + ' · ' + BRANCH_VN[(ref.year - 4) % 12]),
    cycleTable(duc),
  );
  for (const [i, s] of duc.entries()) {
    const companion = thaiTue[i === 0 ? 9 : 5];
    const palace = current.palaces.find((p) => p.branch === s.main.branch);
    group.append(
      node('h4', s.name + ' tại ' + BRANCH_VN[s.main.branch] + ' · cung ' + vn(palace.id)),
      node(
        'p',
        'Từ Thái Tuế, đếm thuận thêm ' +
          (i === 0 ? '9' : '5') +
          ' cung. ' +
          (s.main.branch === companion.main.branch
            ? s.name + ' cùng cung với sao ' + companion.name + '.'
            : 'Vị trí trên bàn số cần kiểm tra lại.') +
          (i === 0
            ? ' Tên sao Phúc Đức và tên cung Phúc Đức có thể xuất hiện ở hai nơi khác nhau.'
            : ' Trong horoscope, sao Tử Phù được ghi là Tử Phủ.'),
      ),
      node(
        'p',
        i === 0
          ? 'Khi có việc khó, ai thường đứng ra giảng hòa, và điều gì giúp người ấy được lắng nghe?'
          : 'Trong chuyện vừa qua, có điều gì bạn muốn nói nhẹ hơn mà vẫn giữ được ý mình?',
        'hint',
      ),
    );
  }
  group.append(
    node(
      'p',
      'Dấu — nghĩa là cả hai nguồn đều để trống độ sáng. Hai sao này an theo năm sinh. Đổi tuổi xem vẫn giữ nguyên vị trí vì bộ đối chiếu chưa có hai sao lưu tương ứng.',
      'hint',
    ),
  );
  return group;
}
function showKhocHu({ khocHu, ref }, year, annual) {
  const group = node('details');
  group.id = 'khoc-hu-comparison';
  const seat = (branch) =>
    BRANCH_VN[branch] + ' · ' + vn(current.palaces.find((p) => p.branch === branch).id);
  const [khoc, hu] = khocHu;
  const a = khoc.main.branch,
    b = hu.main.branch;
  const head = a === b ? 'Cùng ở ' + seat(a) : 'Thiên Khốc ở ' + seat(a) + ', Thiên Hư ở ' + seat(b);
  group.append(
    node('summary', 'Thiên Khốc và Thiên Hư · sao gốc và sao lưu'),
    node('h4', 'Năm sinh âm ' + ref.year + ' · ' + BRANCH_VN[(ref.year - 4) % 12]),
    node(
      'p',
      head +
        '. Từ Ngọ, lấy năm Tý làm điểm đầu. Mỗi năm sau, Thiên Khốc lùi một cung, Thiên Hư tiến một cung.',
    ),
    cycleTable(khocHu),
  );
  const gradeNames = (flag) =>
    khocHu
      .filter((s) => s.schoolGradeChanged === flag)
      .map((s) => s.name)
      .join(' và ');
  if (gradeNames(true))
    group.append(
      node(
        'p',
        'Hai nguồn ghi khác độ sáng của ' + gradeNames(true) + '. Bàn số giữ mức của lasotuvi.',
        'hint',
      ),
    );
  if (gradeNames(null))
    group.append(
      node(
        'p',
        'Dấu — cho biết lasotuvi không ghi độ sáng của ' +
          gradeNames(null) +
          '. Chưa đủ dữ liệu để so mức sáng.',
        'hint',
      ),
    );
  if (gradeNames(false))
    group.append(node('p', 'Cả hai nguồn cùng ghi đắc cho ' + gradeNames(false) + '.', 'hint'));
  const { table, row } = comparisonTable();
  row('th', 'Sao', 'Gốc ' + ref.year, 'Lưu ' + year);
  const flow = khocHu.map((star) => annual.find((f) => f.ref === star.id));
  khocHu.forEach((star, i) => row('td', star.name, seat(star.main.branch), seat(flow[i].branch)));
  const same = flow[0].branch === flow[1].branch;
  group.append(
    node('h4', year + ' · ' + BRANCH_VN[(year - 4) % 12] + ' · ' + (year - ref.year + 1) + ' tuổi mụ'),
    table,
    node(
      'p',
      same
        ? 'Năm này hai sao lưu cùng đến ' + seat(flow[0].branch) + '.'
        : 'Năm này hai sao lưu đi tới hai cung khác nhau.',
    ),
    node(
      'p',
      'Cột lưu lấy chi của năm xem theo horoscope. Nguồn này không ghi độ sáng cho hai sao lưu. Đổi tuổi xem vẫn giữ nguyên sao gốc.',
      'hint',
    ),
  );
  return group;
}
function showYearStars({ yearStars, ref, shifted }, year, annual) {
  const group = node('details');
  group.id = 'year-star-comparison';
  const seat = (branch) => {
    const palace = current.palaces.find((p) => p.branch === branch);
    return BRANCH_VN[branch] + ' · ' + vn(palace.id);
  };
  const [horse, , loan, hy] = yearStars;
  const matches = yearStars.filter((s) => !s.schoolMoved).length;
  group.append(
    node('summary', 'Sáu phụ tinh theo năm sinh · ' + matches + '/6 vị trí trùng'),
    node('h4', 'Sao gốc · Năm sinh âm ' + ref.year),
    node(
      'p',
      'Hồng Loan ở ' +
        seat(loan.main.branch) +
        ', đối diện Thiên Hỷ ở ' +
        seat(hy.main.branch) +
        '. Thiên Hỷ khác Hỷ Thần của vòng Bác Sĩ.',
    ),
    cycleTable(yearStars),
    node(
      'p',
      'Dấu — là chỗ nguồn không ghi độ sáng.' +
        (horse.origin.grade === null && horse.reference.grade !== null
          ? ' Ở ' +
            BRANCH_VN[horse.origin.branch] +
            ', chỉ horoscope ghi Thiên Mã hãm. Bàn số giữ trống mục này.'
          : ''),
      'hint',
    ),
  );
  if (shifted && !yearStars.some((s) => s.monthMoved))
    group.append(
      node('p', 'Đổi tháng an sao giữ nguyên sáu địa chi. Tên cung bên dưới theo bàn số đang xem.'),
    );
  const { table, row } = comparisonTable();
  row('th', 'Sao', 'Gốc ' + ref.year, 'Lưu ' + year);
  for (const star of yearStars) {
    const flow = annual.find((f) => f.ref === star.id);
    if (flow) row('td', star.name, seat(star.main.branch), seat(flow.branch));
  }
  group.append(
    node('h4', 'Lưu tinh · Năm ' + year + ' · ' + (year - ref.year + 1) + ' tuổi mụ'),
    node('p', 'Đọc theo cột để thấy năm này sao đi tới cung nào trên bàn gốc. Đổi tuổi xem chỉ đổi cột lưu.'),
    table,
    node(
      'p',
      'Trong sáu sao này, bản horoscope đối chiếu chỉ có ba sao lưu. Chưa có dữ liệu lưu cho Thiên Hỷ, Kiếp Sát và Hoa Cái.',
      'hint',
    ),
  );
  return group;
}
function showThaiTue({ thaiTue, shifted, ref }, year, annual) {
  const group = node('details');
  group.id = 'thai-tue-comparison';
  const matches = thaiTue.filter((s) => !s.schoolMoved).length;
  group.append(
    node('summary', 'Vòng Thái Tuế · sao gốc và lưu tinh'),
    node('h4', 'Sao gốc · Năm sinh âm ' + ref.year),
    node('p', matches + '/12 vị trí trùng ở tháng gốc. Vòng đi thuận từ chi năm sinh, ở cả nam và nữ.'),
    cycleTable(thaiTue),
    node('p', 'Dấu — chỉ mức sáng chưa được ghi. Chỉ horoscope ghi độ sáng Tang Môn và Bạch Hổ.', 'hint'),
    node(
      'p',
      'Sao thứ sáu được ghi là Tử Phù trong lasotuvi, Tử Phủ trong horoscope. Quan Phù ở vị trí thứ năm, khác Quan Phủ của vòng Bác Sĩ.',
      'hint',
    ),
  );
  if (shifted) {
    const moved = thaiTue.filter((s) => s.monthMoved);
    group.append(
      node(
        'p',
        moved.length
          ? 'Đổi cung khi chuyển tháng an sao ở ' + moved.map((s) => s.name).join(', ') + '.'
          : 'Chuyển tháng an sao giữ nguyên 12 vị trí.',
      ),
    );
  }
  const { table, row } = comparisonTable();
  row('th', 'Sao', 'Gốc ' + ref.year, 'Lưu ' + year);
  for (const star of thaiTue) {
    const flow = annual.find((f) => f.ref === star.id);
    if (flow) row('td', star.name, BRANCH_VN[star.reference.branch], BRANCH_VN[flow.branch]);
  }
  group.append(
    node('h4', 'Lưu tinh · Năm xem ' + year),
    node('p', 'Ba lưu tinh từ horoscope được tính lại khi đổi tuổi mụ. Sao gốc giữ nguyên trên bàn số.'),
    table,
  );
  return group;
}
function showWealth({ wealth: { stars, control, directions }, shifted, stem }) {
  const group = node('details');
  group.id = 'wealth-comparison';
  const direction = (d) => (d === 1 ? 'thuận' : d === -1 ? 'nghịch' : 'chưa xác định');
  const match = stars.filter((s) => !s.schoolMoved).length;
  const comparable = stars.filter((s) => s.schoolGradeChanged !== null);
  const absent = stars.filter((s) => Boolean(s.origin.grade) !== Boolean(s.reference.grade));
  group.append(
    node('summary', 'Lộc Tồn và vòng Bác Sĩ'),
    node(
      'h4',
      'Can ' +
        STEM_VN[stem] +
        ' · ' +
        (stem % 2 ? 'Âm' : 'Dương') +
        ' ' +
        (current.normalized.genderForChart === 'male' ? 'nam' : 'nữ'),
    ),
    node('p', 'Lộc Tồn và Bác Sĩ cùng cung, mỗi sao giữ một dòng riêng. Đọc từ Bác Sĩ đến Quan Phủ.'),
    node(
      'p',
      'Chiều an theo lasotuvi là ' +
        direction(directions.origin) +
        ', theo horoscope là ' +
        direction(directions.reference) +
        '.',
    ),
    node(
      'p',
      match + '/13 vị trí trùng ở tháng gốc. ' + comparable.length + ' sao có độ sáng ở cả hai nguồn.',
    ),
    node('p', 'Dấu — chỉ ô thiếu độ sáng. Giữ riêng dữ liệu của từng nguồn.', 'hint'),
  );
  group.append(cycleTable(stars));
  if (absent.length)
    group.append(node('p', 'Chỉ một nguồn ghi độ sáng của ' + absent.map((s) => s.name).join(', ') + '.'));
  group.append(
    node(
      'p',
      'Quan Phù thuộc vòng Thái Tuế. Trên bàn số chính, Quan Phù ở ' +
        BRANCH_VN[control.main.branch] +
        ', Quan Phủ ở ' +
        BRANCH_VN[stars.at(-1).main.branch] +
        '.',
      'hint',
    ),
  );
  if (shifted) {
    const moved = stars.filter((s) => s.monthMoved);
    group.append(
      node(
        'p',
        moved.length
          ? 'Đổi tháng trong lasotuvi làm đổi cung của ' + moved.map((s) => s.name).join(', ') + '.'
          : 'Đổi tháng an sao không làm dịch chuyển 13 vị trí trên.',
      ),
    );
  }
  return group;
}
function showReference(age) {
  const out = $('reference-body');
  const expanded = $('major-comparison')?.open;
  const lifeExpanded = $('life-comparison')?.open;
  const taiThoExpanded = $('tai-tho-comparison')?.open;
  const quanPhucExpanded = $('quan-phuc-comparison')?.open;
  const phuongExpanded = $('phuong-comparison')?.open;
  const giaiExpanded = $('giai-comparison')?.open;
  const ducExpanded = $('duc-comparison')?.open;
  const khocExpanded = $('khoc-hu-comparison')?.open;
  const yearExpanded = $('year-star-comparison')?.open;
  const thaiTueExpanded = $('thai-tue-comparison')?.open;
  const wealthExpanded = $('wealth-comparison')?.open;
  const sixExpanded = $('malefic-comparison')?.open;
  const minorsExpanded = $('minor-comparison')?.open;
  out.replaceChildren();
  if (!$('reference').open || !reading) return;
  const comparison = compareNatal(current);
  if (!comparison) return;
  const { ref: r, rows } = comparison;
  const majors = showMajors(comparison);
  majors.open = Boolean(expanded);
  const minors = showMinors(comparison);
  minors.open = Boolean(minorsExpanded);
  const six = showMinors(comparison, true);
  six.open = Boolean(sixExpanded);
  const life = showLife(comparison);
  life.open = Boolean(lifeExpanded);
  const wealth = showWealth(comparison);
  wealth.open = Boolean(wealthExpanded);
  const { table, row } = comparisonTable();
  row('th', 'Vị trí', 'Bàn số', 'Đối chiếu');
  const label = (b, host) => [BRANCH_VN[b], host].filter(Boolean).join(' · ');
  for (const item of rows) {
    row('td', item.name, label(item.main, item.host), label(item.reference, item.otherHost));
    if (item.different) table.lastElementChild.className = 'different';
  }
  const byRule = node('div', undefined, 'rule-notes');
  const changed = rows.slice(4).filter((x) => x.schoolChanged);
  const stem = STEM_VN[comparison.stem];
  byRule.append(node('strong', 'Tứ hóa theo can ' + stem));
  if (changed.length) {
    for (const item of changed)
      byRule.append(
        node(
          'p',
          item.name +
            ' trên tháng gốc · ' +
            item.originHost +
            ' (' +
            BRANCH_VN[item.origin] +
            ') ở bàn số, ' +
            item.otherHost +
            ' (' +
            BRANCH_VN[item.reference] +
            ') ở nguồn đối chiếu.',
        ),
      );
  } else byRule.append(node('p', 'Cùng tháng gốc, hai nguồn trùng cả bốn sao mang hóa và vị trí.'));
  if (current.normalized.lunar.leapMonth) {
    const { lunar, effective } = current.normalized;
    byRule.append(node('strong', 'Ảnh hưởng của tháng nhuận'));
    const changedRows = rows.filter((x) => x.monthChanged);
    byRule.append(
      node(
        'p',
        comparison.shifted
          ? 'Theo lasotuvi, đổi tháng ' +
              lunar.month +
              ' sang tháng ' +
              effective.month +
              ' làm thay đổi ' +
              changedRows
                .map((x) => x.name + ' (' + BRANCH_VN[x.origin] + ' → ' + BRANCH_VN[x.main] + ')')
                .join(', ') +
              '.'
          : 'Bàn số giữ số tháng ' + lunar.month + '. Quy tắc nhuận không làm đổi tám vị trí bên dưới.',
      ),
    );
  }
  byRule.append(
    node(
      'p',
      'Thai và Dưỡng có thứ tự khác nhau ở hai nguồn. Các dòng có tên in đậm cho biết kết quả khác nhau.',
      'hint',
    ),
  );
  out.append(byRule);
  const year = r.year + age - 1;
  const stars = flowStars(r, year);
  const taiThoGroup = showTaiTho(comparison);
  taiThoGroup.open = Boolean(taiThoExpanded);
  const quanPhucGroup = showQuanPhuc(comparison);
  quanPhucGroup.open = Boolean(quanPhucExpanded);
  const phuongGroup = showPhuong(comparison);
  phuongGroup.open = Boolean(phuongExpanded);
  const giaiGroup = showGiai(comparison, current.normalized);
  giaiGroup.open = Boolean(giaiExpanded);
  const ducGroup = showDuc(comparison);
  ducGroup.open = Boolean(ducExpanded);
  const khocGroup = showKhocHu(comparison, year, stars);
  khocGroup.open = Boolean(khocExpanded);
  const yearGroup = showYearStars(comparison, year, stars);
  yearGroup.open = Boolean(yearExpanded);
  const thaiTue = showThaiTue(comparison, year, stars);
  thaiTue.open = Boolean(thaiTueExpanded);
  const list = node('ul', undefined, 'stars');
  for (const star of stars) list.append(node('li', star.name + ' · ' + BRANCH_VN[star.branch]));
  out.append(
    table,
    majors,
    minors,
    six,
    wealth,
    life,
    yearGroup,
    khocGroup,
    ducGroup,
    giaiGroup,
    quanPhucGroup,
    taiThoGroup,
    phuongGroup,
    thaiTue,
    node('h4', 'Theo horoscope · Năm sinh âm ' + r.year),
    node('p', [r.napAm, r.cuc, r.relation].join(' · ')),
    ...(comparison.majors.origin.relation !== r.relation
      ? [node('p', 'Sinh khắc khác với lasotuvi ở tháng gốc. Xem bảng Mệnh – Cục để đối chiếu.', 'hint')]
      : []),
    node('p', 'Mệnh chủ ' + r.soul + ' · Thân chủ ' + r.body),
    node('h4', 'Lưu tinh năm ' + year + ' · ' + age + ' tuổi mụ'),
    list,
  );
}
$('reference').addEventListener('toggle', updatePeriod);
function updatePeriod() {
  if (!reading) return;
  const age = $('age').valueAsNumber,
    panel = $('period');
  if (current) {
    if (document.activeElement !== $('view-year'))
      $('view-year').value = Number.isInteger(age) ? current.normalized.effective.year + age - 1 : '';
    drawBook();
    const active = $('board').querySelector('button[aria-pressed=true]');
    if (active) showDetail(current.palaces[Number(active.dataset.branch)]);
    if ($('center-year')) $('center-year').textContent = 'Chọn tuổi mụ';
  }
  if (!current || !Number.isInteger(age) || age < 1 || age > 120) {
    $('reference-body').replaceChildren();
    for (const b of $('decades').children) b.setAttribute('aria-pressed', 'false');
    panel.textContent = 'Chọn tuổi nguyên từ 1 đến 120.';
    return;
  }
  const a = period(current, age);
  if ($('center-year')) $('center-year').textContent = 'Năm âm ' + a.year + ' · ' + pillar(a);
  showReference(age);
  for (const button of $('decades').children)
    button.setAttribute('aria-pressed', String(button.dataset.branch === String(a.decade)));
  const at = (b) => vn(current.palaces[b].id) + ' (' + BRANCH_VN[b] + ')';
  panel.replaceChildren(
    node('p', 'Năm âm ' + a.year + ' · ' + pillar(a)),
    node(
      'p',
      a.decade === null
        ? 'Chưa vào đại hạn đầu tiên.'
        : 'Đại hạn ' +
            current.palaces[a.decade].decade.join('–') +
            ' · ' +
            at(a.decade) +
            ' · ' +
            a.decadeTopic,
    ),
    node('p', 'Tiểu hạn · ' + at(a.minor) + ' · ' + a.minorTopic),
    node('p', 'Lưu niên · Thái Tuế tại ' + at(a.branch) + ' · ' + a.annualTopic),
    ...yearLines(current, a).map((t) => node('p', t)),
    node('small', 'Lớp vận thử nghiệm · Tứ Hóa theo can dùng bảng lasotuvi. Sao gốc giữ nguyên.', 'hint'),
  );
  const other = schools(current, a);
  const more = node('details', undefined, 'paper');
  more.id = 'schools';
  more.append(
    node('summary', 'Cách cục và Tứ Hóa · Đối chiếu Toàn Thư'),
    node(
      'p',
      'Đọc Mệnh cùng Quan Lộc, Tài Bạch và Thiên Di. Chỉ ghi bộ có đủ các sao trong bốn cung ấy. Độ sáng và sao đi cùng vẫn cần đọc riêng.',
    ),
    ...(other.matches.length
      ? other.matches.map((x) => node('p', x))
      : [node('p', 'Chưa đủ bộ trong chín nhóm đang xét.')]),
    node('h4', 'Tứ Hóa theo bảng Toàn Thư được cung cấp'),
    ...other.rows.map((x) => node('p', x)),
    node(
      'p',
      'Bảng đối chiếu lấy Canh Thái Âm hóa Khoa, Thiên Đồng hóa Kỵ và Nhâm Tả Phù hóa Khoa. Lá số gốc vẫn dùng bảng lasotuvi.',
      'hint',
    ),
    node('h4', 'Bốn nhóm tam hợp'),
    ...other.groups.map((x) => node('p', x)),
    node('h4', 'Sáu cặp xung chiếu'),
    ...other.pairs.map((x) => node('p', x)),
  );
  panel.append(more);
}
$('age').addEventListener('input', updatePeriod);
function describe(p) {
  return [BRANCH_VN[p.branch], ...p.stars.filter((s) => s.type === 'major').map((s) => vn(s.id))].join(' · ');
}
function compare() {
  const area = $('compare');
  area.replaceChildren();
  $('pin').textContent = pinned ? 'Bỏ ghim' : 'Ghim để so sánh';
  if (!pinned) return;
  if (pinned === current) {
    area.append(node('p', 'Đã ghim trong bộ nhớ. Lập hoặc mở lá số khác để đối chiếu.'));
    return;
  }
  const { table, row } = comparisonTable();
  const profile = (c) => (c.normalized.profile === 'vn' ? 'Việt' : 'iztro');
  row('th', 'Cung', 'Đã ghim · ' + profile(pinned), 'Hiện tại · ' + profile(current));
  for (const p of current.palaces)
    row('td', vn(p.id), describe(pinned.palaces.find((x) => x.id === p.id)), describe(p));
  area.append(node('h3', 'Đối chiếu vị trí và chính tinh'), table);
}
$('pin').onclick = () => {
  pinned = pinned ? null : current;
  compare();
};
$('mode').onclick = () => {
  const dark = document.documentElement.classList.toggle('dark');
  $('mode').setAttribute('aria-pressed', String(dark));
  $('mode').title = dark ? 'Giấy sáng' : 'Mực tối';
  $('mode').textContent = dark ? '☼' : '☾';
};
function setPolicy() {
  const cn = fields.calendar.value === 'lunar-cn-reference';
  if (cn) fields.profile.value = 'iztro';
  fields.profile.disabled = cn;
  fields.trueSolar.disabled = fields.profile.value !== 'vn' || fields.precision.value === 'branch';
  if (fields.trueSolar.disabled) fields.trueSolar.checked = false;
  fields.longitude.disabled = $('lon').hidden = !fields.trueSolar.checked;
  fields.longitude.required = fields.trueSolar.checked;
}
for (const k of ['calendar', 'profile', 'trueSolar']) fields[k].addEventListener('change', setPolicy);

function action(id, fn) {
  $(id).onclick = async () => {
    $(id).disabled = true;
    try {
      await fn();
    } catch {
      $('notice').textContent = 'Thao tác chưa hoàn tất. Kiểm tra quyền và dung lượng trên thiết bị.';
    } finally {
      $(id).disabled = false;
    }
  };
}
for (const format of ['pdf', 'png']) action(format, () => download(current, format, personal().name));
action('save', async () => {
  const key = await library('save', sourceInput);
  $('notice').textContent = 'Đã lưu bản ' + key + ' trên thiết bị.';
  if ($('privacy').open) await listSaved();
});
async function listSaved() {
  const keys = await library('list');
  $('erase').hidden = !keys.length;
  $('saved').replaceChildren();
  if (!keys.length) $('saved').textContent = 'Chưa có bản lưu.';
  for (const key of keys) {
    const row = node('div', undefined, 'tools');
    for (const [label, fn] of [
      [
        'Mở bản ' + key,
        async () => {
          const data = await library('read', key);
          if (!data) throw Error('Missing record');
          clearResult();
          form.reset();
          for (const [k, v] of Object.entries(data)) {
            const f = fields.namedItem(k);
            if (!f || v === undefined) continue;
            if (f.type === 'checkbox') f.checked = v;
            else f.value = v;
          }
          fields.unknownTime.dispatchEvent(new Event('change'));
          $('leap-row').hidden = fields.calendar.value === 'solar';
          setPolicy();
          form.requestSubmit();
        },
      ],
      [
        'Xóa bản ' + key,
        async () => {
          await library('remove', key);
          await listSaved();
          $('notice').textContent = 'Đã xóa bản lưu.';
        },
      ],
    ]) {
      const button = node('button', label, 'secondary');
      button.type = 'button';
      button.onclick = () =>
        fn().catch(() => {
          $('notice').textContent = 'Không thể truy cập bản lưu.';
        });
      row.append(button);
    }
    $('saved').append(row);
  }
}
action('list', listSaved);
action('erase', async () => {
  if (confirm('Xóa tất cả thông tin sinh đã lưu trên thiết bị này?')) {
    await library('erase');
    $('clear').click();
    await listSaved();
  }
});
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('./sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then((registration) => {
      const status = () => {
        $('offline').textContent = registration.waiting
          ? 'Đã tải bản mới. Đóng tất cả thẻ ZIVYRA rồi mở lại để cập nhật.'
          : 'Đã sẵn sàng dùng ngoại tuyến.';
      };
      const observe = () => registration.installing?.addEventListener('statechange', status);
      registration.addEventListener('updatefound', observe);
      observe();
      status();
    })
    .catch(() => {
      $('offline').textContent = 'Chưa thể lưu ứng dụng ngoại tuyến.';
    });
}

$('view-year').oninput = () => {
  if (reading) {
    const year = $('view-year').valueAsNumber;
    $('age').value = Number.isInteger(year) ? year - current.normalized.effective.year + 1 : '';
    updatePeriod();
  }
};
$('find').onclick = () => findStar();
const sampleBirth = {
  year: 2007,
  month: 2,
  day: 17,
  clockHour: 12,
  clockMinute: 0,
  genderForChart: 'male',
  utcOffsetMinutes: 420,
};
$('demo').onclick = () => {
  clearResult();
  form.reset();
  fields.calendar.dispatchEvent(new Event('change'));
  fields.unknownTime.dispatchEvent(new Event('change'));
  setPolicy();
  for (const [key, value] of Object.entries(sampleBirth)) fields[key].value = value;
  form.requestSubmit();
};
syncForm();
sky();
setupTools(node);
if (matchMedia('(min-width:1001px)').matches) {
  const preview = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
  preview.onerror = () => preview.terminate();
  preview.onmessage = ({ data }) => {
    preview.terminate();
    if (!data.ok) return;
    const sample = $('mini-chart');
    const center = node('div', undefined, 'sample-center');
    center.append(
      node('img'),
      node('strong', 'Lá số Tử Vi', 'rubric'),
      node('span', '12 cung · 14 chính tinh'),
      node('small', 'Tứ Hóa · Tuần · Triệt'),
    );
    center.firstChild.src = './icon.svg';
    center.firstChild.alt = '';
    center.firstChild.width = 56;
    sample.append(center);
    for (const branch of [5, 6, 7, 8, 4, 9, 3, 10, 2, 1, 0, 11]) {
      const p = data.charts[0].palaces[branch],
        cell = node('div', undefined, p.isMenh ? 'sample-m' : '');
      cell.append(
        node('b', vn(p.id)),
        node(
          'span',
          majors(p)
            .map((s) => vn(s.id))
            .join(', ') || 'Vô chính diệu',
        ),
      );
      sample.append(cell);
    }
    $('sample-panel').hidden = false;
  };
  preview.postMessage({
    people: [
      {
        ...sampleBirth,
        profile: 'vn',
        calendar: 'solar',
        lateZi: 'next-day',
        leapPolicy: 'split',
        unknownTime: false,
        trueSolar: false,
        leapMonth: false,
      },
    ],
  });
}
if (location.hash === '#mau') $('demo').click();
