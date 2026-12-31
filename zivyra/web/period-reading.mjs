import { meeting } from './month-stages.mjs';
import { lunarMonthsOfYear } from '../src/calendar-vn.mjs';
import { byAge } from './life-stages.mjs';
// Keep the twelve lunar seats separate from the civil clock, natal stars and solar terms.
import { period } from '../src/interpretation.mjs';
import { overlay } from './method.mjs';
import { names } from '../src/vn-tables.mjs';
import { principal } from '../src/editorial.mjs';
import { BRANCH_VN as chi, vn } from './labels.mjs';
import { proof, block } from './reading.mjs';
import { valid, action, focus, expand } from './essays.mjs';

export function monthsAt(year, actual) {
  if (!Number.isInteger(year) || year < 1976 || year > 2050) return [];
  // Empty is a known end of coverage. Only a deliberately selected year lacks a live sequence.
  if (Array.isArray(actual)) return actual.filter((d) => d.year >= 1976 && d.year <= 2050).slice(0, 12);
  return lunarMonthsOfYear(year);
}
export function monthIntro(year, months) {
  const n = monthsAt(year, months).length;
  if (!year) return 'Cần chọn năm xem hợp lệ để luận tháng.';
  if (!n)
    return 'Không còn tháng nào trong phạm vi lịch Việt đã kiểm tra (1976–2050). Không suy diễn tháng ngoài lịch.';
  return (
    (Array.isArray(months)
      ? 'Bắt đầu từ tháng âm lịch kế tiếp ngày lập sách. Tháng nhuận xét cùng cung với tháng chính cùng số.'
      : 'Năm chọn riêng tính từ tháng Giêng.' +
        (n === 13
          ? ' Có 13 tháng. Tháng nhuận cùng cung với tháng chính, dùng để xét lại việc đã làm.'
          : '')) +
    (n < 12 || (year === 2050 && !months) ? ' Chỉ hiển thị ' + n + ' tháng còn trong phạm vi lịch đến hết năm dương lịch 2050.' : '') +
    ' Phép đếm đang thử lấy cung tiểu hạn làm tháng Giêng, lùi theo tháng sinh rồi tiến theo giờ sinh và tháng xem. Tháng Giêng và giờ Tý đều tính ngay tại cung khởi đầu.'
  );
}
export function monthlyPosition(c, date) {
  const age = date.year - c.normalized.effective.year + 1;
  if (
    !valid(age) ||
    date.year < 1976 ||
    date.year > 2050 ||
    !Number.isInteger(date.month) ||
    date.month < 1 ||
    date.month > 12
  )
    return null;
  const a = period(c, age);
  const first = (a.minor - (c.normalized.effective.month - 1) + c.normalized.branch + 12) % 12;
  const seat = (first + date.month - 1) % 12;
  return { a, first, p: c.palaces[seat], marks: overlay(c, a.stem).filter((x) => x.branch === seat) };
}
const practical = {
  命宫: [
    'tự chọn việc vừa sức',
    'Trước khi nhận thêm trách nhiệm, nên dành một buổi làm thử phần khó nhất. Thời gian thực bỏ ra sẽ cho biết mình có thể giữ lời đến đâu.',
  ],
  父母: [
    'chăm nom cha mẹ',
    'Nếu cần sắp xếp một chuyến đi hoặc một buổi thăm nom, nên hỏi ý người lớn trước khi chia nhau thu xếp. Được tự chọn cũng là một phần của sự chăm sóc.',
  ],
  福德: [
    'giữ lòng thảnh thơi',
    'Một việc trong họ có thể khiến ai cũng muốn góp mặt. Định trước phần mình lo sẽ giúp lúc gặp nhau còn đủ thảnh thơi để chuyện trò.',
  ],
  田宅: [
    'sắp đặt chỗ ở',
    'Hãy đi một vòng căn nhà vào lúc mọi người cùng bận. Thứ đáng sửa trước thường là chỗ khiến cả nhà ngày nào cũng phải chờ nhau.',
  ],
  官禄: [
    'phân định trách nhiệm',
    'Nếu nhận bàn giao, nên xem một việc còn dang dở. Khi biết ai có quyền duyệt và ai chịu phí phát sinh, mới có thể hẹn ngày hoàn tất.',
  ],
  仆役: [
    'chọn người cộng tác',
    'Đừng chỉ nhìn người có mặt buổi đầu. Người nhớ báo trước khi trễ hẹn thường đáng để cùng nhận một việc dài hơi.',
  ],
  迁移: [
    'đi lại và giao tiếp',
    'Một chuyến đi chỉ có ích khi người cần gặp cũng đã sẵn sàng. Xác nhận lịch trước để tránh lỡ cả việc ở nhà lẫn việc ngoài.',
  ],
  疾厄: [
    'sắp giờ nghỉ',
    'Nếu lịch sinh hoạt đang bị đảo lộn, nên thu xếp lại một giờ ngủ đều trước khi nhận thêm việc buổi tối. Việc khám chữa cần theo hướng dẫn chuyên môn.',
  ],
  财帛: [
    'giữ tiền trong tay',
    'Đem ngày phải thanh toán đặt cạnh ngày thực nhận tiền. Khoảng cách giữa hai ngày ấy mới cho thấy cần giữ lại bao nhiêu để khỏi vay gấp.',
  ],
  子女: [
    'đồng hành với người trẻ',
    'Khi người trẻ nhận một việc mới, hãy làm mẫu một lượt rồi để họ tự thu xếp. Chỉ nên can thiệp ngay nếu có nguy cơ mất an toàn.',
  ],
  夫妻: [
    'dành thời gian cho nhau',
    'Một buổi tối hẹn trước dễ bị đẩy lùi bởi những việc tưởng chỉ mất ít phút. Nếu phải lỡ hẹn, chính người bận nên chủ động thu xếp buổi khác.',
  ],
  兄弟: [
    'chia việc trong nhà',
    'Lần này người ở gần có thể đứng ra giải quyết trực tiếp. Người ở xa vẫn có thể gọi hỏi, chuẩn bị giấy tờ và theo dõi đến khi xong.',
  ],
};
const turns = {
  命宫: 'Có lúc người ta phải chọn giữa việc mình làm giỏi và việc mình muốn theo thêm mười năm nữa. Chỉ nên nhận một vai trò lâu dài khi đã hiểu cả những ngày bình thường của nghề ấy.',
  父母: 'Đến khi có thể tự quyết, điều khó thường là tìm cách thưa với cha mẹ về một lựa chọn khác với mong đợi của họ. Nói rõ mình đã tính được phần nào sẽ giúp hai thế hệ bớt lo cho nhau.',
  福德: 'Nếp nhà đáng giữ nhất là điều người sau còn tự nguyện làm khi chẳng ai nhắc. Nếu một lệ cũ làm cả nhà nặng lòng, nên giữ ý nghĩa của nó và bàn lại cách làm.',
  田宅: 'Chỗ ở thích hợp cho lúc mới lập nghiệp chưa chắc còn hợp khi nhà có người già hoặc trẻ nhỏ. Trước khi tính chuyện chuyển đi, cần nhìn xem điều bất tiện đến từ căn nhà hay cách mọi người chia việc.',
  官禄: 'Dấu hiệu trưởng thành trong nghề là có người tin giao cho mình một việc mà kết quả phải lâu mới thấy. Đừng nhận phần chịu trách nhiệm nếu mọi quyết định quan trọng vẫn do người khác giữ.',
  仆役: 'Từ bạn bè thành cộng sự là một lần đổi vai. Khi công sức được trả bằng tiền, cả những điều từng có thể bỏ qua vì thân tình cũng cần một thỏa thuận rõ.',
  迁移: 'Cơ hội ở xa đáng cân nhắc nhất khi nơi mới cho mình học được một nghề hoặc gặp một người có thể nâng đỡ lâu dài. Tiền công cao hơn đôi chút khó bù hết một nếp sống bị xáo trộn.',
  疾厄: 'Việc dưỡng sức ở chặng này bắt đầu từ chỗ có người thay mình khi cần nghỉ. Một công việc chỉ chạy được khi mình có mặt mỗi ngày thường lấy dần cả những khoảng nghỉ nhỏ.',
  财帛: 'Lúc thu nhập tăng, phần dễ trôi đi nhất là những khoản chi mới rồi thành lệ hằng tháng. Khoản để dành đều qua cả mùa ít việc mới cho thấy khả năng giữ của.',
  子女: 'Có một lúc việc giúp người trẻ đổi từ làm thay sang đứng bên cạnh. Người được trao quyền chọn cũng cần được biết mình phải chịu phần hậu quả nào nếu lựa chọn ấy chưa phù hợp.',
  夫妻: 'Cùng chung sống lâu ngày, một người có thể vẫn nghĩ mình đã chia đôi việc nhà trong khi người kia luôn là người phải nhớ, nhắc và thu xếp. Chia cả phần phải nghĩ mới thực sự san được gánh.',
  兄弟: 'Tình anh em dễ bị thử thách khi có việc chung kéo dài. Người ứng tiền có thể được hoàn lại, còn người bỏ công đi lại cần có người thay phiên từ trước khi thấy mệt.',
};
export function decadeTheme(c, p) {
  return (
    turns[p.id] +
    ' Xét riêng ' +
    vn(p.id) +
    ', điểm tựa nằm ở khả năng ' +
    principal[focus(c, p)[0].ref][0] +
    '.'
  );
}
function monthData(c, date) {
  const pos = monthlyPosition(c, date);
  if (!pos) return { note: 'Ngoài tuổi mụ hoặc phạm vi lịch', text: 'Chưa đủ dữ liệu để luận tháng này.' };
  const { a, p, first, marks } = pos;
  const note = [
    proof(p),
    'Tiểu hạn ' + chi[a.minor],
    'Tháng sinh dùng để an sao ' + c.normalized.effective.month,
    'Giờ ' + chi[c.normalized.branch],
    'Khởi tháng Giêng tại ' + chi[first],
    ...marks.map((x) => x.text),
  ].join(' · ');
  return { ...pos, note };
}
const describeMark = {
  Lộc: 'có cơ hội',
  Quyền: 'cần tự đứng ra quyết',
  Khoa: 'có lợi khi dựa vào chuyên môn',
  Kỵ: 'cần tháo gỡ điều còn vướng',
};
const title = (d) => 'Tháng ' + d.month + (d.leapMonth ? ' nhuận' : '') + ' âm lịch năm ' + d.year;
function monthLine(c, r, repeat) {
  const { a, p, marks } = r;
  if (!p) return r.text;
  if (a.age < 16 && repeat)
    return 'Khi cung ' + vn(p.id) + ' trở lại, hãy để trẻ tự làm một việc lần trước còn cần người lớn giúp.';
  if (a.age < 16)
    return (
      'Người lớn có thể giúp trẻ rèn khả năng ' +
      principal[focus(c, p)[0].ref][0] +
      ' trong một việc vừa sức.'
    );
  if (repeat) {
    const review = {
      命宫: 'Một lời hứa vừa sức thường vẫn giữ được vào tuần bận nhất. Hãy lấy tuần ấy làm chuẩn khi nhận thêm việc.',
      父母: 'Nếu việc thăm nom đã đều mà người lớn vẫn ngại nhờ, thử đổi giờ ghé sang lúc họ cần người đi cùng.',
      福德: 'Một buổi nghỉ chỉ có ích khi lòng thôi thấp thỏm vì việc bỏ dở. Trước lúc nghỉ, ghi lại chỗ sẽ làm tiếp.',
      田宅: 'Sau một thời gian ở, những bất tiện lặp lại mỗi ngày đáng sửa trước món đồ chỉ thiếu khi có khách.',
      官禄: 'Khi việc cũ được giao lại, hãy đối chiếu phần trách nhiệm đã tăng với quyền quyết định thực sự được trao.',
      仆役: 'Trong lần cộng tác thứ hai, điều đáng tin là cách mỗi bên xử lý phần còn thiếu sau lần hẹn trước.',
      迁移: 'Tính cả giờ đi về và thời gian hồi sức sau chuyến đi mới thấy lịch ấy có thể duy trì bao lâu.',
      疾厄: 'Hãy nhìn lại những hôm ngủ đủ và những hôm phải thức bù việc. Việc hay lấn vào giờ nghỉ nhất cần được xếp lại trước.',
      财帛: 'Đối chiếu tiền đã về với số còn phải đợi. Khoản thu ghi trên giấy chưa thể gánh một khoản chi đến hạn.',
      子女: 'Khi người nhỏ tuổi đã quen việc, hãy lùi lại một bước để họ tự chọn cách làm và tự sửa chỗ sai.',
      夫妻: 'Sau lần bàn bạc trước, người vẫn phải nhớ và nhắc mọi việc thường còn gánh phần nặng nhất. Nên chia cả việc theo dõi đến cùng.',
      兄弟: 'Khi anh em chia việc nhà, người ở xa có thể nhận trọn phần giấy tờ để người ở gần bớt phải chạy đi chạy lại.',
    };
    return 'Cung tháng trở lại ' + vn(p.id) + '. ' + (review[p.id] || practical[p.id][1]);
  }
  const caution = marks.find((x) => x.label === 'Kỵ');
  if (caution)
    return (
      names[caution.ref] +
      ' hóa Kỵ ở ' +
      vn(p.id) +
      '. Khi cần ' +
      byAge(p, a.age, action(c, p)) +
      ', dễ vướng ở chỗ ' +
      principal[focus(c, p)[0].ref][1] +
      '.'
    );
  return (
    (marks.length ? marks.map((x) => x.text).join(', ') + '. ' : '') +
    'Nên ' +
    byAge(p, a.age, action(c, p)) +
    '.'
  );
}
export function monthlyPages(charts, labels, year, dates) {
  const told = new Set();
  const seen = charts.map(() => new Set());
  return monthsAt(year, dates).map((date) => {
    const rows = charts.map((c, i) => {
      const r = monthData(c, date),
        repeat = r.p && (date.leapMonth || seen[i].has(r.p.branch));
      if (r.p) seen[i].add(r.p.branch);
      return { ...r, repeat, line: monthLine(c, r, repeat) };
    });
    if (charts.length === 1) {
      const r = rows[0];
      if (!r.p) return block(title(date), r.line, r.note);
      const link =
        r.a.minor === r.p.branch
          ? ''
          : r.a.decade === r.p.branch
            ? 'Tháng này đi qua chính cung đại vận. Việc ' +
              practical[r.p.id][0] +
              ' có thể ảnh hưởng tới dự định dài hơn.'
            : '';
      return block(
        title(date) + ' · ' + vn(r.p.id),
        expand(r.line, link, !r.repeat && r.a.age >= 16 ? practical[r.p.id][1] : ''),
        r.note,
      );
    }
    const groups = new Map();
    rows.forEach((r, i) => {
      if (!r.p) return;
      if (!groups.has(r.p.id)) groups.set(r.p.id, []);
      groups.get(r.p.id).push(i);
    });
    const joint = [...groups.entries()]
      .filter(([, g]) => g.length > 1)
      .map(([id, g]) => {
        const people = g.map((i) => labels[i]).join(' và ');
        if (date.leapMonth) return people + ' cùng trở lại cung ' + vn(id) + ' trong tháng nhuận.';
        const child = g.find((i) => rows[i].a.age < 18),
          elder = g.find((i) => rows[i].a.age >= 60),
          adult = g.find((i) => rows[i].a.age >= 21 && rows[i].a.age < 60);
        const shared = people + ' cùng vào cung ' + vn(id) + '. ';
        if (
          child !== undefined &&
          adult !== undefined &&
          !told.has('child' + child) &&
          told.add('child' + child)
        )
          return (
            shared +
            'Nếu lịch học của ' +
            labels[child] +
            ' thay đổi, ' +
            labels[adult] +
            ' có thể cùng thử một tuần rồi mới nhận thêm việc. Khi ở xa, nên giữ một buổi để người trẻ kể cả chuyện chưa làm được.'
          );
        if (
          elder !== undefined &&
          adult !== undefined &&
          !told.has('elder' + elder) &&
          told.add('elder' + elder)
        )
          return (
            shared +
            'Khi cần người đi cùng, ' +
            labels[elder] +
            ' nên được chọn ngày thuận tiện. ' +
            labels[adult] +
            ' có thể đặt lịch từ xa, để người ở gần chỉ cần lo chuyến đi.'
          );
        return (
          people + ' cùng vào cung ' + vn(id) + '. Việc có thể cùng thu xếp là ' + practical[id][0] + '.'
        );
      });
    const readings = rows.map((r, i) => {
      if (!r.p || r.repeat || r.a.age < 16) return r.line;
      const state = r.marks
        .map((x) => names[x.ref] + ' hóa ' + x.label + ', ' + describeMark[x.label])
        .join('. ');
      return (
        vn(r.p.id) +
        ' · ' +
        (state ? state + '. ' : '') +
        'Nên ' +
        byAge(r.p, r.a.age, action(charts[i], r.p)) +
        '.'
      );
    });
    const shared = new Map();
    readings.forEach((line, i) => {
      if (!shared.has(line)) shared.set(line, []);
      shared.get(line).push(labels[i]);
    });
    const lines = Array.from(shared, ([line, people]) => {
      const key = 'review:' + line;
      const i = readings.indexOf(line);
      const { p, a, repeat } = rows[i];
      let text = line;
      if (p && repeat && a.age >= 16 && told.has(key)) {
        text = vn(p.id) + ' · ' + (p.id === '子女'
          ? 'Nếu người trẻ đã tự bắt tay vào việc, nên hẹn một buổi để họ kể chỗ đã tự xoay xở được và chỗ còn cần giúp. Góp ý vào lúc ấy sẽ đỡ làm họ mất hứng giữa chừng.'
          : practical[p.id][1]);
      }
      told.add(key);
      return people.join(' và ') + ' · ' + text;
    });
    return block(
      title(date),
      expand(...joint, ...lines),
      rows.map((r, i) => labels[i] + ' · ' + r.note).join(' / '),
    );
  });
}

// A lunar year can occupy only part of the twelve-month reading.
export function connectMonths(pages, charts, labels, start, dates) {
  if (!Number.isInteger(start)) return;
  const index = new Map();
  monthsAt(start, dates).forEach((d, i) => {
    const offset = d.year - start,
      annual = pages[5][1][offset],
      month = pages[6][1][i];
    if (!annual || !month) return;
    const active = charts
      .map((c, j) => ({ pos: monthlyPosition(c, d), name: labels[j], c }))
      .filter((x) => x.pos);
    if (!active.length) return;
    month.jump = [5, offset];
    const tag = 'Tháng ' + d.month + (d.leapMonth ? ' nhuận' : '');
    const hits = [];
    const scenes = new Map();
    for (const { pos, name, c } of active) {
      const { p, a, marks } = pos;
      const reasons = [];
      if (a.minor === p.branch) {
        reasons.push('tiểu hạn');
        if (!d.leapMonth) {
          const text = meeting(p.id, a.age, d.year);
          if (!scenes.has(text)) scenes.set(text, []);
          if (name) scenes.get(text).push(name);
        }
      }
      if (a.decade === p.branch) reasons.push('đại vận');
      reasons.push(...marks.map((x) => 'Hóa ' + x.label));
      if (reasons.length) hits.push((name ? name + ' · ' : '') + vn(p.id) + ' (' + reasons.join(', ') + ')');
    }
    for (const [text, people] of scenes)
      month.text = expand(month.text, (people.length ? people.join(' và ') + ' · ' : '') + text);
    if (!index.has(offset)) index.set(offset, []);
    index.get(offset).push({ tag, hits });
    if (d.leapMonth)
      month.text = expand(
        month.text,
        'Tháng ' +
          d.month +
          ' nhuận vẫn xét cùng cung với tháng ' +
          d.month +
          ' chính. Hai lần đi qua một cung chỉ là một căn cứ. Nếu đã thử thay đổi cách thu xếp trong tháng chính, hãy nhìn vào kết quả trước khi quyết định tiếp.',
      );
    if (i && d.year !== monthsAt(start, dates)[i - 1].year) {
      month.text = expand(
        month.text,
        'Qua Tết ' +
          d.year +
          ', tuổi mụ và tiểu hạn được tính lại. ' +
          active
            .map(
              ({ pos, name, c }) =>
                (name ? name + ' · ' : '') +
                pos.a.age +
                ' tuổi mụ, tiểu hạn ở ' +
                vn(c.palaces[pos.a.minor].id),
            )
            .join(' / ') +
          '.',
      );
    }
    if (charts.length === 1 && !d.leapMonth && active[0].pos.p.branch !== active[0].pos.a.minor) {
      const { a, p } = active[0].pos;
      const annualSeat = charts[0].palaces[a.minor];
      if (a.age < 21 || a.age >= 60) return;
      if (p.oppositeBranch === a.minor)
        month.text = expand(
          month.text,
          'Cung ' +
            vn(p.id) +
            ' của tháng đối diện ' +
            vn(annualSeat.id) +
            ' của năm ' +
            d.year +
            '. Khi tính chuyện ' +
            practical[p.id][0] +
            ', nên giữ lại thời gian cho việc ' +
            practical[annualSeat.id][0] +
            '.',
        );
      else if (p.trine.includes(a.minor))
        month.text = expand(
          month.text,
          'Tháng ' +
            d.month +
            ', ' +
            vn(p.id) +
            ' nằm trong tam hợp với ' +
            vn(annualSeat.id) +
            ', nơi tiểu hạn năm ' +
            d.year +
            ' đi qua. Việc ' +
            practical[p.id][0] +
            ' có thể hỗ trợ dự định ' +
            practical[annualSeat.id][0] +
            '.',
        );
    }
  });
  for (const [offset, items] of index) {
    const hits = items.filter((x) => x.hits.length);
    if (!hits.length) continue;
    const row = pages[5][1][offset];
    row.text += expand(
      '\n\nĐối chiếu phần 6 · Các tháng có cung trùng hạn hoặc gặp Tứ Hóa năm ' + (start + offset),
      ...hits.map((x) => x.tag + ' · ' + x.hits.join(' / ')),
    );
  }
}
