import { BRANCH_VN as chi, STEM_VN as can, vn } from './labels.mjs';
import { thaiTueCycle } from '../src/vn-tables.mjs';
import { meaning, topics, source } from '../src/knowledge.mjs';
import { period } from '../src/interpretation.mjs';
export const house = (c, id) => c.palaces.find((p) => p.id === id);
export const majors = (p) => p.stars.filter((s) => s.type === 'major');
const title = (p) => vn(p.id) + ' tại ' + chi[p.branch];
const lower = (s) => s[0].toLowerCase() + s.slice(1);
const describe = (p) =>
  majors(p)
    .map((s) => vn(s.id) + (s.brightness ? ' (' + vn(s.brightness).toLowerCase() + ')' : ''))
    .join(', ') || 'vô chính diệu';
const proof = (p) => 'Cung ' + title(p) + ' · ' + describe(p);
const reflection = (p) =>
  majors(p)
    .map((s) => meaning(s.ref))
    .join(' ') || 'Cung này không có chính tinh. Bạn có thể xem thêm cung đối diện để có một góc nhìn khác.';
const block = (title, text, note) => ({ title, text, note });
export function highlights(c) {
  const m = house(c, '命宫'),
    cycle = m.stars.find((s) => thaiTueCycle.includes(s.ref));
  const k = c.palaces.find((p) => p.stars.some((s) => s.marker === 95)),
    host = k.stars.find((s) => s.marker === 95);
  const trine = m.trine.map((i) => c.palaces[i].stars.find((s) => thaiTueCycle.includes(s.ref)));
  return [
    {
      p: m,
      refs: majors(m),
      title: 'Mệnh an tại ' + chi[m.branch] + ' · ' + describe(m),
      text: reflection(m) + ' Đặt câu hỏi ấy vào một quyết định gần đây, bạn thấy điều gì rõ hơn?',
    },
    {
      p: m,
      refs: [cycle],
      title: vn(cycle.id) + ' ở cung Mệnh',
      text:
        meaning(cycle.ref) +
        ' Trong vòng Thái Tuế, ' +
        vn(cycle.id) +
        ' cùng tam hợp với ' +
        trine.map((s) => vn(s.id)).join(' và ') +
        '. ' +
        meaning(trine[0].ref),
    },
    {
      p: k,
      refs: [host],
      title: vn(host.id) + ' hóa Kỵ ở ' + vn(k.id),
      text:
        'Hóa Kỵ gợi một điều còn vướng trong ' +
        lower(topics[k.id]) +
        '. ' +
        meaning(host.ref) +
        ' Hãy thử gọi tên điều bạn có thể tự điều chỉnh.',
    },
  ];
}
export function life(c, reading, age) {
  const m = house(c, '命宫'),
    than = c.palaces.find((p) => p.isThan);
  const byAge = [...c.palaces].sort((a, b) => a.decade[0] - b.decade[0]);
  const page = (p) =>
    block(
      title(p),
      topics[p.id] + '. ' + reading[p.branch].lines.join(' '),
      proof(p) + ' · Đối cung ' + vn(reading[p.branch].opposite),
    );
  const year = c.normalized.effective.year;
  const annual = (start, end) => {
    if (!Number.isInteger(age) || age < 1 || age > 120)
      return [block('Chọn tuổi mụ', 'Hãy nhập tuổi từ 1 đến 120 ở mục Nhịp vận.')];
    const list = [];
    for (let i = Math.max(1, start); i <= Math.min(120, end); i++) {
      const a = period(c, i),
        p = c.palaces[a.minor];
      list.push(
        block(
          a.year + ' · ' + can[a.stem] + ' ' + chi[a.branch] + ' · ' + i + ' tuổi mụ',
          a.minorTopic + '. ' + reflection(p),
          'Tiểu hạn ở ' + title(p) + ' · Lưu Thái Tuế tại ' + title(c.palaces[a.branch]),
        ),
      );
    }
    return list.length ? list : [block('Chưa có năm trước', 'Tuổi mụ đầu tiên bắt đầu từ năm sinh âm lịch.')];
  };
  return [
    [
      'Mệnh và Thân',
      [
        block(
          'Điều bạn coi trọng',
          'Cung Mệnh mở đầu bằng câu hỏi bạn muốn dành thời gian cho điều gì. ' + reflection(m),
          proof(m),
        ),
        block(
          'Thân cư ' + vn(than.id),
          'Hãy nhớ lại một việc bạn vẫn chọn làm, kể cả khi không ai nhắc. Việc ấy có liên quan đến ' +
            lower(topics[than.id]) +
            ' không?',
          proof(than),
        ),
      ],
    ],
    [
      'Những năm đầu đời',
      [
        block(
          'Nếp nhà và những điều được trao lại',
          'Hãy nghĩ đến người đầu tiên dạy bạn cách vượt qua một chuyện khó. Điều gì trong cách làm của họ vẫn còn ở lại với bạn? ' +
            reflection(house(c, '父母')),
          proof(house(c, '父母')),
        ),
        block(
          'Khoảng trời của riêng mình',
          'Ở đại hạn đầu, từ ' +
            (year + m.decade[0] - 1) +
            ' đến ' +
            (year + m.decade[1] - 1) +
            ', hãy thử nhìn lại một lần bạn được tự quyết định. ' +
            reflection(m),
          proof(m) + ' · ' + m.decade.join('–') + ' tuổi mụ',
        ),
        page(house(c, '福德')),
      ],
    ],
    [
      'Mười hai cung và các tổ hợp sao',
      Array.from({ length: 12 }, (_, i) => page(c.palaces[(m.branch + i) % 12])),
    ],
    [
      'Từng đại hạn',
      byAge.map((p) =>
        block(
          p.decade.join('–') + ' tuổi · ' + vn(p.id),
          topics[p.id] + '. ' + reflection(p),
          proof(p) + ' · Năm âm ' + p.decade.map((a) => a + year - 1).join('–'),
        ),
      ),
    ],
    ['Ba năm trước tuổi đã chọn', annual(age - 3, age - 1)],
    ['Năm đã chọn và mười năm tiếp theo', annual(age, age + 10)],
    [
      'Mười hai tháng chiêm nghiệm',
      Array.from({ length: 12 }, (_, i) => {
        const p = c.palaces[(m.branch + i) % 12];
        return block(
          'Tháng ' + (i + 1) + ' · ' + vn(p.id),
          topics[p.id] + '. ' + reflection(p),
          'Lịch đọc mỗi tháng một cung, không phải an hạn tháng. ' + proof(p),
        );
      }),
    ],
    [
      'Điều muốn giữ lại',
      [
        page(house(c, '田宅')),
        page(house(c, '子女')),
        block(
          'Gửi mình sau này',
          'Nếu viết lại một điều cho thế hệ sau, bạn muốn kể câu chuyện nào về gia đình? ' +
            reflection(house(c, '福德')),
          proof(house(c, '福德')),
        ),
      ],
    ],
  ];
}
export function together(charts, labels, family) {
  const shared = (id, question) => [
    question,
    charts.map((c, i) => {
      const p = house(c, id);
      return block(
        labels[i] + ' · ' + title(p),
        topics[id] + '. ' + reflection(p),
        proof(p) + ' · Mệnh ' + c.natalElement,
      );
    }),
  ];
  const pairs = [];
  for (let i = 0; i < charts.length; i++)
    for (let j = i + 1; j < charts.length; j++) {
      const a = charts[i],
        b = charts[j],
        ma = house(a, '命宫'),
        mb = house(b, '命宫');
      pairs.push(
        block(
          labels[i] + ' và ' + labels[j],
          'Mệnh của ' +
            labels[i] +
            ' ở ' +
            chi[ma.branch] +
            ', tương ứng cung ' +
            vn(b.palaces[ma.branch].id) +
            ' trên lá số của ' +
            labels[j] +
            '. Nhìn từ chiều ngược lại, Mệnh của ' +
            labels[j] +
            ' ở ' +
            chi[mb.branch] +
            ', ứng với cung ' +
            vn(a.palaces[mb.branch].id) +
            ' của ' +
            labels[i] +
            '. Hai người thử kể một lần mình đã hiểu ý nhau mà không cần nói nhiều.',
          proof(ma) + ' · ' + proof(mb),
        ),
      );
    }
  const changes = charts.map((c, i) => {
    const find = (id) => c.palaces.find((p) => p.stars.some((s) => s.marker === id));
    const loc = find(94),
      ky = find(95);
    return block(
      labels[i] + ' · Lộc và Kỵ',
      'Điều gì đang được bồi đắp trong ' +
        lower(topics[loc.id]) +
        '? Khi nghĩ đến ' +
        lower(topics[ky.id]) +
        ', bạn muốn được giúp ở điểm nào?',
      [loc, ky]
        .map(
          (p, j) =>
            vn(p.stars.find((s) => s.marker === 94 + j).id) +
            ' hóa ' +
            (j ? 'Kỵ' : 'Lộc') +
            ' tại ' +
            title(p),
        )
        .join(' · '),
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
  const label = (i) => (i ? 'Chương ' + i : 'Mở đầu');
  function open(i, move = true) {
    root.dataset.chapter = i;
    article.replaceChildren(node('small', label(i), 'rubric'), node('h3', pages[i][0]));
    for (const part of pages[i][1]) {
      article.append(node('h4', part.title), node('p', part.text));
      if (part.note) article.append(node('p', 'Căn cứ · ' + part.note, 'hint'));
    }
    article.append(node('p', source + '.', 'hint'));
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
      article.focus({ preventScroll: true });
      article.scrollIntoView();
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
  open(index, false);
}
