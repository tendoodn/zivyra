import { guide, yearLines } from './method.mjs';
import { BRANCH_VN as chi, STEM_VN as can, vn } from './labels.mjs';
import { domains, principal } from '../src/editorial.mjs';
import { period } from '../src/interpretation.mjs';
import {
  house,
  majors,
  title,
  proof,
  block,
  core,
  motif,
  marker,
  changeText,
  opening,
  palaceText,
  evidence,
} from './reading.mjs';
export { house, majors, highlights } from './reading.mjs';

const source = 'Lời bàn của ZIVYRA · Bản thử R23 · Dùng để chiêm nghiệm, chưa qua thẩm định trường phái';
const yearName = (a) => can[a.stem] + ' ' + chi[a.branch];
const seat = (p) => (p ? 'cung ' + title(p) : '');
const questionOf = (p) => domains[p.id].subject;
function annualPage(c, i) {
  const a = period(c, i),
    p = c.palaces[a.minor],
    y = c.palaces[a.branch],
    d = c.palaces[a.decade];
  const direction = d
    ? d === p
      ? 'Tiểu hạn trùng cung đại hạn, vì thế việc trước mắt cũng chạm đến mối bận tâm của cả chặng mười năm.'
      : 'Đại hạn ở ' +
        vn(d.id) +
        ' đặt trọng tâm vào ' +
        questionOf(d) +
        '. Tiểu hạn chuyển lời bàn về ' +
        questionOf(p) +
        '.'
    : 'Tuổi này chưa vào đại hạn đầu. Chỉ đọc tiểu hạn và lưu niên để tham khảo.';
  const relation =
    p === y
      ? 'Lưu Thái Tuế cũng đến ngay cung này. Cùng một chuyện được nhìn từ hai phép an, chớ vì thấy trùng mà đoán sự việc nặng gấp đôi.'
      : 'Lưu Thái Tuế đến ' +
        seat(y) +
        (p.oppositeBranch === y.branch
          ? ', xung chiếu tiểu hạn'
          : p.trine.includes(y.branch)
            ? ', cùng tam hợp với tiểu hạn'
            : '') +
        '. Bàn đến ' +
        questionOf(p) +
        ', còn nên nghĩ xem việc ấy liên quan thế nào đến ' +
        questionOf(y) +
        '.';
  const stars = majors(p);
  const advice = stars.length
    ? 'Ở ' +
      vn(p.id) +
      ', ' +
      stars.map((s) => vn(s.id) + ' nhắc đến việc ' + domains[p.id].motifs[s.ref - 1]).join(', còn ') +
      '.'
    : core(c, p);
  return block(
    a.year + ' · ' + yearName(a) + ' · ' + i + ' tuổi mụ',
    direction +
      ' ' +
      advice +
      '\n\n' +
      relation +
      ' ' +
      domains[p.id].practice +
      '\n\n' +
      yearLines(c, a).join('\n\n'),
    [
      d ? 'Đại hạn ' + d.decade.join('–') + ' · ' + title(d) : '',
      'Tiểu hạn ' + proof(p),
      !stars.length ? 'Đối cung ' + proof(c.palaces[p.oppositeBranch]) : '',
      'Lưu Thái Tuế · ' + title(y),
    ]
      .filter(Boolean)
      .join(' · '),
  );
}
function decade(c, p, i, rows) {
  const year = c.normalized.effective.year;
  const order = p.decade.map((a) => year + a - 1);
  const turns = [];
  // Bound annual interpretation to the age range of the engine, not the date of the client.
  for (let age = p.decade[0]; age <= Math.min(120, p.decade[1]); age++) {
    const a = period(c, age);
    if ([p.branch, p.oppositeBranch].includes(a.minor))
      turns.push(
        'Năm ' +
          a.year +
          ' (' +
          yearName(a) +
          '), tiểu hạn ' +
          (a.minor === p.branch
            ? 'về chính cung đại hạn'
            : 'ở phía đối diện, tại ' + vn(c.palaces[a.minor].id)) +
          '.',
      );
  }
  const next = rows[i + 1];
  const lead = i
    ? 'Từ ' +
      vn(rows[i - 1].id) +
      ' sang ' +
      vn(p.id) +
      ', mối quan tâm chuyển từ ' +
      questionOf(rows[i - 1]) +
      ' sang ' +
      questionOf(p) +
      '.'
    : 'Buổi đầu lấy cung Mệnh làm gốc. Những việc nhỏ đương số tự làm lấy là nơi dễ thấy tính tình hơn cả.';
  const stars = majors(p);
  const body = stars.length
    ? stars
        .map(
          (s) =>
            'Với ' +
            vn(s.id) +
            ', nên học cách ' +
            domains[p.id].motifs[s.ref - 1] +
            ', dè chừng thói ' +
            principal[s.ref][1] +
            '.',
        )
        .join(' ')
    : core(c, p);
  return block(
    p.decade.join('–') + ' tuổi · ' + vn(p.id) + ' · ' + order.join('–'),
    [
      lead + ' ' + body,
      turns.join(' '),
      next
        ? 'Đến khi sắp sang hạn ' + vn(next.id) + ', nên thu xếp dần chuyện ' + questionOf(next) + '.'
        : 'Đây là đại hạn cuối hiển thị trên bàn số, không phải mốc tuổi thọ.',
    ]
      .filter(Boolean)
      .join('\n\n'),
    proof(p) +
      ' · Năm âm ' +
      order.join('–') +
      ' · Chỉ đánh dấu năm tiểu hạn trùng hoặc đối cung trong giới hạn tuổi mụ 1–120.',
  );
}
const monthly = [
  'Ghi một điều đáng giữ',
  'Lời của người đi trước',
  'Giữ một nếp nhà',
  'Thu xếp chốn ở',
  'Một việc nên học cho tinh',
  'Chọn người cùng làm',
  'Đến một nơi chưa quen',
  'Dành chỗ cho sự nghỉ ngơi',
  'Rà lại sổ thu chi',
  'Để người sau tự thử',
  'Lắng nghe người bên cạnh',
  'Một cuộc gặp trong nhà',
];
export function life(c, reading, age) {
  if (!reading || c.engineVersion !== 'vn-lasotuvi-ace8379-r03') return null;
  const m = house(c, '命宫'),
    home = house(c, '父母'),
    fortune = house(c, '福德'),
    money = house(c, '财帛'),
    work = house(c, '官禄');
  const ordered = Array.from({ length: 12 }, (_, i) => c.palaces[(m.branch + i) % 12]);
  const byAge = [...ordered].sort((a, b) => a.decade[0] - b.decade[0]);
  const page = (p) => block(title(p), palaceText(c, p, reading), evidence(c, p));
  const annual = (start, end) => {
    if (!Number.isInteger(age) || age < 1 || age > 120)
      return [block('Chọn tuổi mụ', 'Hãy nhập tuổi từ 1 đến 120 ở mục Nhịp vận.')];
    const list = [];
    for (let i = Math.max(1, start); i <= Math.min(120, end); i++) list.push(annualPage(c, i));
    if (end > 120)
      list.push(
        block('Giới hạn của bàn số', 'Phần lưu niên dừng ở 120 tuổi mụ. Không suy tuổi thọ từ mốc này.'),
      );
    return list.length ? list : [block('Chưa có năm trước', 'Tuổi mụ đầu tiên bắt đầu từ năm sinh âm lịch.')];
  };
  const firstYear = c.normalized.effective.year + m.decade[0] - 1;
  const barriers = ordered.filter((p) => p.tuan || p.triet);
  return [
    ['Mười lời đúc kết', opening(c, reading)],
    [
      'Những năm đầu đời',
      [
        block(
          'Nếp dạy trong nhà',
          'Trẻ nhỏ học cách người lớn đối đãi với nhau trước khi hiểu hết những điều được răn dạy. Xem cung Phụ Mẫu ở ' +
            chi[home.branch] +
            ', có một điều đáng ngẫm. ' +
            core(c, home) +
            '\n\n' +
            domains[home.id].example,
          evidence(c, home),
        ),
        block(
          'Lần đầu tự mình lo liệu',
          'Từ năm âm ' +
            firstYear +
            ' đến ' +
            (firstYear + 9) +
            ', đại hạn đầu đi qua cung Mệnh. Hãy hình dung lần đầu một đứa trẻ được giao trông nom một việc trong nhà. Cách nó bắt đầu, lúc nó chịu nhờ người lớn và cả cách sửa một lỗi nhỏ đều cho thấy đôi nét về đường lập thân. ' +
            core(c, m),
          proof(m) + ' · ' + m.decade.join('–') + ' tuổi mụ',
        ),
        block(
          'Điều còn ở lại',
          'Đặt cung Phúc Đức bên cạnh Phụ Mẫu, ta xét thêm những điều được truyền lại ngoài lời dạy. ' +
            core(c, fortune) +
            '\n\n' +
            domains[fortune.id].example,
          proof(home) + ' · ' + proof(fortune),
        ),
      ],
    ],
    ['Mười hai cung và các tổ hợp sao', ordered.map(page)],
    ['Từng đại hạn', byAge.map((p, i) => decade(c, p, i, byAge))],
    ['Ba năm trước năm xem', annual(age - 3, age - 1)],
    ['Năm xem và mười năm tiếp theo', annual(age, age + 10)],
    [
      'Mười hai tháng chiêm nghiệm',
      ordered.map((p, i) =>
        block(
          'Tháng ' + (i + 1) + ' · ' + monthly[i],
          domains[p.id].practice +
            ' ' +
            (majors(p).length
              ? 'Theo cung ' + vn(p.id) + ', điều có thể tập trong tháng là ' + motif(p) + '.'
              : 'Cung ' +
                vn(p.id) +
                ' vô chính diệu. Hãy đọc thêm ' +
                vn(c.palaces[p.oppositeBranch].id) +
                ' ở phía đối diện.'),
          'Lịch đọc mỗi tháng một cung, chưa an hạn tháng. ' + proof(p),
          [2, i],
        ),
      ),
    ],
    [
      'Lời dặn về đường dài',
      [
        block(
          'Chọn việc để theo',
          'Chọn nghề, hãy xét phần mình làm được ngày này qua ngày khác, kể cả khi chẳng còn ai khen. Lá số đặt hai việc cạnh nhau. Ở Quan Lộc là ' +
            motif(work) +
            '. Ở Tài Bạch là ' +
            motif(money) +
            '. Khi hai điều ấy chưa thể vẹn cả, nên tính trước mình nuôi được nghề trong bao lâu.',
          proof(work) + ' · ' + proof(money),
        ),
        block(
          'Chỗ nên chậm lại',
          'Tuần và Triệt ở các cung dưới đây là lời nhắc xét kỹ điều kiện ban đầu. Việc nào còn trông vào lời hứa của người khác, hãy đợi cho rõ phần đôi bên làm được. Gặp trở ngại ở một giai đoạn cũng chưa đủ để kết luận việc ấy suốt đời chẳng thành.',
          barriers
            .map(
              (p) =>
                [p.tuan ? 'Tuần' : '', p.triet ? 'Triệt' : ''].filter(Boolean).join(' và ') +
                ' · ' +
                title(p),
            )
            .join(' · '),
        ),
        block(
          'Hậu vận và phần gửi lại',
          'Về sau, điều còn đọng lại trong nhà có khi là một nghề được truyền, một việc khó đã được thu xếp hay một mối bất hòa đã kịp cởi. Phúc Đức ở ' +
            chi[fortune.branch] +
            ' gợi chuyện ' +
            motif(fortune) +
            '. ' +
            domains[fortune.id].practice,
          proof(fortune),
        ),
      ],
    ],
    ['Bảy bước tự đọc lá số', guide(c, age)],
  ];
}
export function together(charts, labels, family) {
  if (charts.some((c) => c.engineVersion !== 'vn-lasotuvi-ace8379-r03')) return null;
  const shared = (id, question) => [
    question,
    charts.map((c, i) => {
      const p = house(c, id);
      return block(
        labels[i] + ' · ' + title(p),
        [core(c, p), gradeForPair(c, p), domains[id].practice].filter(Boolean).join('\n\n'),
        labels[i] + ' · ' + evidence(c, p),
      );
    }),
  ];
  function gradeForPair(c, p) {
    const other = c.palaces[p.oppositeBranch];
    return (
      'Xét thêm ' +
      vn(other.id) +
      ' ở phía đối diện, mối liên hệ giữa ' +
      questionOf(p) +
      ' và ' +
      questionOf(other) +
      ' đáng được nói ra trong nhà. ' +
      p.stars
        .filter((s) => s.marker)
        .map((s) => changeText(p, s))
        .join(' ')
    );
  }
  const pairs = [];
  for (let i = 0; i < charts.length; i++)
    for (let j = i + 1; j < charts.length; j++) {
      const a = charts[i],
        b = charts[j],
        ma = house(a, '命宫'),
        mb = house(b, '命宫');
      const ab = b.palaces[ma.branch],
        ba = a.palaces[mb.branch];
      const one = family ? '福德' : '夫妻',
        first = house(a, one),
        second = house(b, one);
      const focus = family ? 'Khi cùng lo việc nhà' : 'Trong chuyện đôi lứa';
      const same = motif(first) === motif(second);
      const voices = same
        ? 'cả hai cùng để tâm đến ' +
          motif(first) +
          '. Cùng một điều coi trọng, đôi khi lại dễ đợi người kia mở lời trước.'
        : labels[i] +
          ' có thể coi trọng việc ' +
          motif(first) +
          ', trong khi ' +
          labels[j] +
          ' lại để tâm đến ' +
          motif(second) +
          '. Mỗi người cứ làm điều mình cho là chu đáo, người bên cạnh vẫn có thể thấy thiếu điều họ chờ đợi.';
      pairs.push(
        block(
          labels[i] + ' và ' + labels[j],
          'Mệnh của ' +
            labels[i] +
            ' an tại ' +
            chi[ma.branch] +
            '. Cùng vị trí ấy trên lá số của ' +
            labels[j] +
            ' là cung ' +
            vn(ab.id) +
            '. ' +
            (ma.branch === mb.branch
              ? 'Hai người đồng vị cung Mệnh. Hãy nhìn đến chính tinh mỗi bên rồi mới bàn chỗ giống nhau.'
              : 'Đổi chiều đối chiếu, Mệnh của ' +
                labels[j] +
                ' ở ' +
                chi[mb.branch] +
                ', ứng với cung ' +
                vn(ba.id) +
                ' của ' +
                labels[i] +
                '.') +
            '\n\n' +
            focus +
            ', ' +
            voices +
            '\n\n' +
            (family ? domains.福德.example : domains.夫妻.example),
          labels[i] +
            ' · ' +
            proof(ma) +
            ' / ' +
            proof(first) +
            ' · ' +
            labels[j] +
            ' · ' +
            proof(mb) +
            ' / ' +
            proof(second) +
            ' · So vị trí theo địa chi, không chấm điểm hợp khắc.',
        ),
      );
    }
  const changes = charts.map((c, i) => {
    const [loc, l] = marker(c, 94),
      [ky, k] = marker(c, 95);
    return block(
      labels[i] + ' · Lộc và Kỵ',
      changeText(loc, l) + '\n\n' + changeText(ky, k),
      proof(loc) + ' · ' + proof(ky),
    );
  });
  return [
    [family ? 'Những người cùng một mái nhà' : 'Hai lá số gặp nhau', pairs],
    shared('命宫', 'Mỗi người coi trọng điều gì?'),
    ...(family
      ? [shared('父母', 'Những điều học từ cha mẹ'), shared('子女', 'Cùng con trưởng thành')]
      : [shared('夫妻', 'Cách hai người lắng nghe nhau')]),
    shared('财帛', 'Cùng bàn chuyện chi tiêu'),
    shared('田宅', 'Một nơi để trở về'),
    ['Điều muốn trao và điều còn vướng', changes],
  ];
}
export function reader(root, name, subtitle, pages, node, index = 0) {
  const top = node('div', undefined, 'book-head'),
    toc = node('div', undefined, 'toc'),
    article = node('article'),
    steps = node('div', undefined, 'steps');
  top.append(node('p', 'Thiên Thư · ' + name, 'eyebrow'), node('h2', name), node('p', subtitle));
  const actions = node('div', undefined, 'book-actions');
  const print = node('button', 'In hoặc lưu PDF · A5', 'secondary');
  print.type = 'button';
  const contents = node('button', 'Xem mục lục ↓', 'secondary');
  contents.type = 'button';
  contents.onclick = () => toc.children[Number(root.dataset.chapter)].focus();
  actions.append(contents);
  const guideIndex = pages.findIndex(([title]) => title === 'Bảy bước tự đọc lá số');
  if (guideIndex !== -1) {
    const study = node('button', 'Đọc theo 7 bước', 'secondary');
    study.type = 'button';
    study.onclick = () => open(guideIndex);
    actions.append(study);
  }
  actions.append(print);
  top.append(actions, node('small', 'In toàn sách trên thiết bị. Bản in có thông tin riêng tư.', 'hint'));
  const label = (i) => (i ? 'Chương ' + i : 'Mở đầu');
  function write(container, i, paper = false) {
    container.replaceChildren(node('small', label(i), 'rubric'), node('h3', pages[i][0]));
    for (const [n, part] of pages[i][1].entries()) {
      const section = node('section', undefined, 'passage');
      const heading = node('h4', (i === 0 ? String(n + 1).padStart(2, '0') + ' · ' : '') + part.title);
      section.append(heading, ...part.text.split('\n\n').map((t) => node('p', t)));
      if (part.note) section.append(node('p', 'Căn cứ · ' + part.note, 'hint'));
      if (part.jump) {
        const [ch, partIndex] = part.jump;
        const dest = pages[ch][1][partIndex];
        const link = node(
          paper ? 'small' : 'button',
          label(ch) + ' · ' + dest.title + (paper ? '' : ' →'),
          'crossref',
        );
        if (!paper) link.onclick = () => open(ch, true, partIndex);
        section.append(link);
      }
      container.append(section);
    }
    if (!paper) container.append(node('p', source + '.', 'hint'));
  }
  print.onclick = () => {
    const volume = node('div', undefined, 'volume');
    const cover = node('section', undefined, 'cover');
    cover.append(
      node('small', 'Z I V Y R A    /    T H I Ê N   T H Ư'),
      node('h1', name),
      node('p', subtitle),
      node('p', source, 'hint'),
    );
    const index = node('ol');
    for (const [i, [name]] of pages.entries()) index.append(node('li', label(i) + '   ·   ' + name));
    cover.append(index);
    volume.append(cover);
    for (let i = 0; i < pages.length; i++) {
      const chapter = node('article');
      write(chapter, i, true);
      volume.append(chapter);
    }
    document.body.append(volume);
    try {
      window.print();
    } finally {
      volume.remove();
    }
  };
  function open(i, move = true, partIndex) {
    root.dataset.chapter = i;
    write(article, i);
    steps.replaceChildren();
    for (const [text, idx] of [
      ['← Trước', i - 1],
      ['Mục lục', null],
      ['Tiếp →', i + 1],
    ]) {
      if (idx !== null && !pages[idx]) continue;
      const b = node('button', text, 'secondary');
      b.onclick = () => (idx === null ? toc.children[i].focus() : open(idx));
      steps.append(b);
    }
    for (const [j, b] of [...toc.children].entries()) {
      b.setAttribute('aria-current', String(i === j));
      b.lastChild.textContent = i === j ? 'Đang đọc' : '↗';
    }
    if (move) {
      const target = partIndex === undefined ? article : article.querySelectorAll('.passage')[partIndex];
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    }
  }
  pages.forEach(([title], i) => {
    const b = node('button');
    b.append(node('small', label(i)), node('span', title), node('small'));
    b.onclick = () => open(i);
    toc.append(b);
  });
  article.tabIndex = -1;
  root.replaceChildren(top, article, steps, node('p', 'Mục lục · ' + pages.length + ' phần', 'rubric'), toc);
  open(index < pages.length ? index : 0, false);
}
