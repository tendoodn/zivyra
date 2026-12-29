import { BRANCH_VN as chi, STEM_VN as can, vn } from './labels.mjs';
import { domains, principal, pairReadings, cycleLines } from '../src/editorial.mjs';
import { thaiTueCycle, names } from '../src/vn-tables.mjs';

export const house = (c, id) => c.palaces.find((p) => p.id === id);
export const majors = (p) => p.stars.filter((s) => s.type === 'major');
export const title = (p) => vn(p.id) + ' tại ' + chi[p.branch];
export const starName = (s) =>
  names[s.ref] + (s.brightness ? ' (' + vn(s.brightness).toLowerCase() + ')' : '');
export const describe = (p) => majors(p).map(starName).join(', ') || 'vô chính diệu';
export const proof = (p) => title(p) + ' · ' + describe(p);
export const block = (title, text, note, jump) => ({ title, text, note, jump });
const firstUpper = (text) => text[0].toUpperCase() + text.slice(1);
const cycle = (p) => p.stars.find((s) => thaiTueCycle.includes(s.ref));
export const motif = (p) =>
  majors(p)
    .map((s) => domains[p.id].motifs[s.ref - 1])
    .join(' và ') || 'nhìn từ đối cung để xét ' + domains[p.id].subject;
export const at = (p, s) =>
  names[s.ref] + ' hóa ' + vn(s.transformation) + ' ở cung ' + vn(p.id) + ' (' + chi[p.branch] + ')';
export function marker(c, ref) {
  const p = c.palaces.find((x) => x.stars.some((s) => s.marker === ref));
  return [p, p.stars.find((s) => s.marker === ref)];
}
export function changeText(p, s) {
  const subject = domains[p.id].subject;
  const habit =
    principal[s.ref]?.[0] ??
    {
      57: 'diễn đạt bằng chữ nghĩa',
      58: 'tìm lời nói hợp lòng người',
      61: 'góp sức từ đầu',
      62: 'đỡ đần lúc việc bề bộn',
    }[s.ref];
  const reading = {
    94:
      'Chữ Lộc ở đây nên hiểu rộng. Trong chuyện ' +
      subject +
      ', vốn quý có thể là một mối quen lâu năm, một nghề đã thạo hay chút thời giờ người khác sẵn lòng dành cho mình. Biết dùng sở trường ' +
      habit +
      ' thì phần được trao mới có dịp sinh ích.',
    93:
      'Nói đến Quyền, hãy xét ai là người có tiếng nói sau cùng trong chuyện ' +
      subject +
      '. Cái tài ' +
      habit +
      ' có chỗ để dùng, với điều kiện mình cũng đứng ra nhận phần trách nhiệm khi việc không như dự liệu.',
    92:
      'Khoa có cái hay của sự học đến nơi và làm cho người khác hiểu. Riêng chuyện ' +
      subject +
      ', nên dùng tài ' +
      habit +
      ' vào việc chỉ lại cho một người khác. Chỗ họ còn vướng thường cũng là chỗ mình tưởng đã tỏ tường.',
    95:
      'Kỵ là chỗ lòng dễ mắc lại. Xét chuyện ' +
      subject +
      ', ngay sở trường ' +
      habit +
      ' cũng có lúc thành quá tay. ' +
      (s.ref === 10
        ? 'Lời càng sắc, người nghe càng dễ lo giữ phần phải của họ. Hãy để người kia kể hết câu chuyện theo cách họ đã thấy.'
        : s.ref === 4
          ? 'Sổ tiền có thể quyết toán một lần, còn sổ công ơn càng cộng dồn càng khó sống cùng nhau.'
          : 'Nên đem điều khó nói ra bàn khi đôi bên còn đủ thì giờ thu xếp.'),
  };
  return at(p, s) + '. ' + reading[s.marker];
}

function special(p) {
  // The supplied example is specific to a bright Thiên Cơ in Quan Lộc.
  const stars = majors(p),
    co = stars.find((s) => s.ref === 6);
  if (p.id !== '官禄' || !co || !['庙', '旺'].includes(co.brightness)) return '';
  const lead =
    'Thiên Cơ ở thế ' +
    vn(co.brightness).toLowerCase() +
    ' tại Quan Lộc. Một việc còn ngổn ngang, biết chia ra từng mối, tìm chỗ nào nên gỡ trước, ấy là sở trường đáng trau dồi. Công việc trù liệu, kỹ thuật hoặc dạy nghề đều có đất cho cái tài ấy.';
  if (stars.some((s) => s.ref === 12))
    return (
      lead +
      ' Cùng Thiên Lương, điều đáng quý hơn cả là có thể giảng cho người sau hiểu vì sao mình chọn đường này mà bỏ đường kia.'
    );
  if (stars.some((s) => s.ref === 10))
    return (
      lead +
      ' Cùng Cự Môn, kế sách càng qua chất vấn càng rõ chỗ cần sửa. Hợp nhất là có người đồng nghiệp chịu hỏi đến cùng.'
    );
  if (stars.length === 1 && [5, 6, 7].includes(p.branch))
    return (
      lead +
      ' Đơn thủ tại ' +
      chi[p.branch] +
      ', có thể nghĩ đến vai trò đứng sau trù liệu. Công việc trôi chảy nhiều khi là dấu vết duy nhất của người khéo sắp đặt.'
    );
  return lead;
}
export function core(c, p) {
  const stars = majors(p);
  if (!stars.length) {
    const op = c.palaces[p.oppositeBranch];
    return (
      'Cung ' +
      title(p) +
      ' vô chính diệu. Muốn xét ' +
      domains[p.id].subject +
      ', hãy nhìn sang ' +
      title(op) +
      ', nơi ' +
      majors(op)
        .map((s) => names[s.ref])
        .join(' và ') +
      ' tọa thủ. Từ phía ấy, chuyện ' +
      domains[op.id].subject +
      ' cho ta thêm một đầu mối. Các sao chiếu về vẫn thuộc đối cung.'
    );
  }
  const pair =
    pairReadings[
      stars
        .map((s) => s.ref)
        .sort((a, b) => a - b)
        .join(',')
    ];
  const contrast =
    stars.length === 1
      ? 'Ở ' + vn(p.id) + ', chỗ đáng xét là ' + motif(p) + '.'
      : 'Xét riêng ' +
        vn(p.id) +
        ', một bên thiên về ' +
        domains[p.id].motifs[stars[0].ref - 1] +
        ', bên kia lại lo ' +
        domains[p.id].motifs[stars[1].ref - 1] +
        '.';
  return special(p) || (pair || stars.map((s) => principal[s.ref][2]).join(' ')) + ' ' + contrast;
}
export function grade(p) {
  const stars = majors(p),
    difficult = stars.filter((s) => s.brightness === '陷'),
    bright = stars.filter((s) => ['庙', '旺', '得'].includes(s.brightness));
  const lines = [];
  if (bright.length)
    lines.push(
      bright.map(starName).join(' và ') +
        ' có chỗ phát huy sở trường ' +
        bright.map((s) => principal[s.ref][0]).join(' và ') +
        '.',
    );
  if (difficult.length)
    lines.push(
      'Gặp ' +
        difficult.map(starName).join(' và ') +
        ', điều nên dè chừng là ' +
        difficult.map((s) => principal[s.ref][1]).join(', hoặc ') +
        '.',
    );
  if (stars.some((s) => s.brightness === '平'))
    lines.push('Ở thế bình, nên xét thêm các sao hội chiếu trước khi bàn mạnh yếu.');
  for (const s of stars.filter((s) => !s.brightness))
    lines.push('Bàn số thiếu bậc sáng của ' + names[s.ref] + ', nên phần này chỉ xét vị trí.');
  if (p.tuan || p.triet)
    lines.push(
      [p.tuan ? 'Tuần' : '', p.triet ? 'Triệt' : ''].filter(Boolean).join(' và ') +
        ' án tại đây. Nên chừa một khoảng để xem việc có trắc trở ở bước đầu hay phải đổi cách giữa chừng, chưa thể từ đó định cát hung.',
    );
  return lines.join(' ');
}

const groupWisdom = {
  '13,14,9':
    'Sát Phá Tham hội đủ. Tham Lang thấy điều đáng thử, Thất Sát dám quyết, Phá Quân dám dỡ cái cũ. Đáng lo nhất là cả ba cùng giục tiến mà chưa ai lo lấy phần giữ.',
  '6,8,3,12':
    'Cơ Nguyệt Đồng Lương cùng hội. Có tính toán của Thiên Cơ, sự kín đáo của Thái Âm, cái mềm của Thiên Đồng và kinh nghiệm của Thiên Lương. Việc chung dễ thuận khi định rõ ai lo liệu, ai có quyền quyết.',
  '1,7,4,11':
    'Tử Phủ Vũ Tướng cùng hội. Người đứng chủ cần người giữ của, người giỏi cân nhắc lại cần người phân xử. Đủ bốn mặt mới thấy vì sao việc lớn khó trao hết cho một tay.',
  '15,19,23':
    'Tiếng nói của Thái Tuế đi cùng sự phân minh của Quan Phù và khí cứng của Bạch Hổ. Có lòng bênh vực lẽ phải, càng cần nghe đủ hai bên.',
  '16,20,24':
    'Thiếu Dương thấy đường mới, Tử Phù nhắc phần còn vướng, Phúc Đức nhắc nghĩa cũ. Trước lúc nhận việc mới, liệu xem còn lời hẹn nào chưa trọn.',
  '17,21,25':
    'Tang Môn nặng tình, Tuế Phá hay xét lại, Điếu Khách trọng lời thăm hỏi. Khi nhà có việc buồn lòng, một lần ngồi nghe có khi hóa giải được điều tranh cãi mãi vẫn chưa xong.',
  '18,22,26':
    'Thiếu Âm biết ý người, Long Đức khoan hậu, Trực Phù chuộng lời thẳng. Chọn được lúc và chỗ để nói thật thì lòng tốt mới đến được với người nghe.',
};
export function groupLine(g) {
  const refs = g.members.map((x) => x.ref).join(',');
  const positions = g.members.map((x) => x.name + ' ở ' + chi[x.branch]).join(', ');
  const note = g.kind === 'Tam hợp' ? groupWisdom[refs] : null;
  return (
    g.kind +
    ' · ' +
    positions +
    '. ' +
    (note ??
      {
        'Giáp cung': 'Hai sao ở hai bên kề cung đang xét, chỉ góp thêm bối cảnh.',
        'Xung chiếu': 'Hai sao đứng ở hai đầu một trục, nên xét cả hai chiều tác động.',
        'Đồng cung': 'Hai sao cùng đóng một nơi, cần xét chung với chính tinh tại cung này.',
      }[g.kind])
  );
}
export function palaceText(c, p, reading) {
  const d = domains[p.id],
    op = c.palaces[p.oppositeBranch],
    tr = p.trine.map((i) => c.palaces[i]);
  const related = reading[p.branch].groups.filter((g) => g.members.some((x) => x.ref > 26));
  const sky =
    'Từ ' +
    vn(p.id) +
    ' nhìn sang ' +
    title(op) +
    ', cần đặt ' +
    d.subject +
    ' bên cạnh ' +
    domains[op.id].subject +
    '. Hai cung tam hợp là ' +
    tr.map(title).join(' và ') +
    '.';
  const links = related.filter((g) => g.kind === 'Tam hợp').map(groupLine);
  const positions = related
    .filter((g) => g.kind !== 'Tam hợp')
    .map((g) => g.kind + ' · ' + g.members.map((x) => x.name + ' ở ' + chi[x.branch]).join(', '));
  if (positions.length) links.push(positions.join('. ') + '.');
  return [
    d.lesson,
    core(c, p),
    grade(p),
    ...p.stars.filter((s) => s.marker).map((s) => changeText(p, s)),
    sky,
    ...links,
    d.example,
  ]
    .filter(Boolean)
    .join('\n\n');
}
export function evidence(c, p) {
  return [
    proof(p),
    'Đối cung ' + proof(c.palaces[p.oppositeBranch]),
    'Tam hợp ' + p.trine.map((i) => proof(c.palaces[i])).join(' / '),
    p.tuan ? 'Tuần' : '',
    p.triet ? 'Triệt' : '',
    ...p.stars.filter((s) => s.marker).map((s) => at(p, s)),
  ]
    .filter(Boolean)
    .join(' · ');
}
export function highlights(c) {
  const m = house(c, '命宫'),
    s = cycle(m),
    [k, host] = marker(c, 95);
  const related = m.trine.map((i) => cycle(c.palaces[i]));
  return [
    {
      p: m,
      refs: majors(m),
      title: 'Mệnh an tại ' + chi[m.branch] + ' · ' + describe(m),
      text: core(c, m) + ' ' + grade(m),
    },
    {
      p: m,
      refs: [s],
      title: 'Sao ' + names[s.ref] + ' ở cung Mệnh',
      text:
        cycleLines[s.ref - 15] +
        ' Cùng hội theo vòng Thái Tuế còn có ' +
        related.map((x) => names[x.ref]).join(' và ') +
        '.',
    },
    { p: k, refs: [host], title: at(k, host), text: changeText(k, host).slice(at(k, host).length + 2) },
  ];
}
export function opening(c, reading) {
  const m = house(c, '命宫'),
    body = c.palaces.find((p) => p.isThan),
    op = c.palaces[m.oppositeBranch],
    career = house(c, '官禄'),
    money = house(c, '财帛');
  const cyc = reading[m.branch].groups.find(
    (g) => g.kind === 'Tam hợp' && g.members.every((s) => thaiTueCycle.includes(s.ref)),
  );
  const majorGroup = reading[m.branch].groups.find(
    (g) => g.kind === 'Tam hợp' && g.members.every((s) => s.ref <= 14),
  );
  const nth = (p) => (p.branch - m.branch + 12) % 12;
  const jump = (p) => [2, nth(p)];
  const star = majors(m)[0],
    frame = vn(c.fiveElementsClass);
  return [
    block(
      'Mệnh an tại ' + chi[m.branch] + ' · ' + describe(m),
      core(c, m) + ' ' + grade(m),
      proof(m),
      jump(m),
    ),
    block(
      body === m ? 'Thân Mệnh đồng cung' : 'Thân cư ' + vn(body.id),
      body === m
        ? 'Mệnh và Thân cùng đóng tại ' +
            chi[m.branch] +
            '. Điều nghĩ trong lòng và việc tự tay làm cùng quy về một mối. ' +
            (star
              ? 'Ở đây, ' + names[star.ref] + ' nhắc đương số ' + principal[star.ref][3] + '.'
              : domains[m.id].example)
        : 'Mệnh cho thấy cái tính ban đầu. Còn Thân, nên tìm ở nơi đương số dành nhiều công sức, ở đây là ' +
            domains[body.id].subject +
            '. ' +
            domains[body.id].lesson,
      proof(body),
      jump(body),
    ),
    block(
      'Bản mệnh ' + c.natalElement + ' · ' + frame,
      'Bản mệnh lấy theo năm sinh, còn Cục định từ can chi của cung Mệnh. Trên lá số này, đại hạn đầu khởi ở tuổi mụ ' +
        m.decade[0] +
        ', tại ' +
        chi[m.branch] +
        '. Trước tuổi ấy chưa vào đại hạn thứ nhất. Không lấy riêng hai chữ sinh khắc để quyết một đời thuận nghịch.',
      can[c.yearStem] +
        ' ' +
        chi[c.yearBranch] +
        ' · Cung Mệnh ' +
        can[m.stem] +
        ' ' +
        chi[m.branch] +
        ' · ' +
        frame,
      [3, 0],
    ),
    block(
      'Việc làm và đồng tiền',
      'Xét Mệnh phải hội cả Quan Lộc và Tài Bạch. Ở đường nghề, điều đáng để tâm là ' +
        motif(career) +
        '. Khi tính đến phần lợi thu về, lại cần xét việc ' +
        motif(money) +
        '. ' +
        (majorGroup
          ? groupLine(majorGroup)
          : 'Có việc làm nên danh trước khi sinh lợi. Cũng có việc nuôi mình được lâu mà chẳng cần nhiều người biết tên.'),
      [m, career, money].map(proof).join(' · '),
      jump(career),
    ),
    block(
      'Ra ngoài mới tỏ một phần tính nết',
      'Thiên Di ở ' +
        chi[op.branch] +
        ' đối diện Mệnh. ' +
        domains[op.id].lesson +
        ' ' +
        firstUpper(motif(op)) +
        ' là điều nên đem ra thử trong một lần hợp tác với người chưa quen.',
      proof(op) + ' · ' + proof(m),
      jump(op),
    ),
    block(
      'Vòng Thái Tuế và cách đối nhân',
      cycleLines[cycle(m).ref - 15] + ' ' + groupLine(cyc),
      cyc.members.map((x) => x.name + ' · ' + title(c.palaces[x.branch])).join(' · '),
      jump(m),
    ),
    ...[94, 93, 92, 95].map((ref) => {
      const [p, s] = marker(c, ref);
      return block(
        names[ref] + ' · ' + vn(p.id),
        changeText(p, s),
        'Can ' + can[c.yearStem] + ' · ' + at(p, s) + ' · Sao gốc, theo lasotuvi',
        jump(p),
      );
    }),
  ];
}
