// Editorial readings. The dates below come only from the chart, never the system clock.
import { vn } from './labels.mjs';
import { ids, focus, expand } from './essays.mjs';
import { names } from '../src/vn-tables.mjs';
import { principal } from '../src/editorial.mjs';
import { overlay } from './method.mjs';

const turns = [
  [
    'Một lần chọn lớp, chọn thầy cũng là lúc đứa trẻ tập phân biệt ý mình với điều người lớn mong. Nếu đã theo một môn cả học kỳ mà không tiến, hãy để em tự chỉ ra chỗ vướng trước khi người nhà tìm lớp khác. Biết nói mình chưa hiểu từ đâu là bước đầu của sự tự lập.',
    'Bạn bè thường trở thành tấm gương đầu tiên khi một người trẻ muốn tự biết sức mình. Cùng ôn một kỳ thi, có em học rất nhanh khi được giảng lại cho bạn, nhưng lại mất tự tin lúc so điểm. Hãy nhìn vào bài em đã tự sửa được sau hôm ấy.',
  ],
  [
    'Ra nghề dễ có một khoảng hụt giữa điều được dạy và điều mình muốn làm hằng ngày. Chỗ học cũ có thể trọng bằng cấp, còn nơi mới lại nhớ nhất người giữ lời với khách. Nên theo trọn một việc từ lúc nhận đến lúc có người dùng, để biết phần nào của nghề khiến mình muốn quay lại ngày mai.',
    'Khi có người để cùng tính chuyện lâu dài, một lời mời đi xa còn chạm tới công việc của người ở lại. Nếu cả hai đang lập nghiệp, nên định ngày cùng nhìn lại sau lần thử việc. Đừng để người chờ phải gác một cơ hội có hạn vì một lời hẹn chưa rõ bao giờ thành.',
  ],
  [
    'Có ngày căn nhà mình từng muốn mua lại nằm quá xa nơi cần về mỗi tối. Lúc tính chuyện an cư, hãy thử đi cả hai chiều vào giờ tan việc và ghé qua nơi người thân cần mình có mặt. Phần đời sống phải đổi lấy một căn nhà thường hiện ra trên chính quãng đường ấy.',
    'Từng được người khác cầm tay chỉ việc, đến đây mình có thể bắt đầu dìu dắt một người ít kinh nghiệm hơn. Khi họ làm khác ý, hãy nói rõ chỗ nào sai sẽ ảnh hưởng tới người khác và chỗ nào được phép tự thử. Cách đối đãi ấy cũng theo mình về nhà trong lúc dạy con.',
  ],
  [
    'Làm giỏi một nghề thường khiến việc khó dồn về một người. Đến lúc được giao trông coi cả nhóm, thước đo đã khác. Hãy để một người cùng nghề tự nhận, tự làm rồi tự giải thích quyết định trước khách. Nếu lần nào cũng phải chờ mình gật đầu, cả nhóm vẫn chưa có người kế nghiệp.',
    'Một khoản thu khá hơn dễ kéo theo những lời nhận lo dài hơn cho gia đình. Có thể nhận phần học phí một năm mà chưa chắc kham được cả khóa. Nói rõ khoản nào lo đến cùng, khoản nào phải cùng bàn lại, cũng là một cách giữ chữ tín với người mình thương.',
  ],
  [
    'Sau nhiều năm đứng ra gánh việc, người quen thường tìm đến mình ngay cả khi đã có người khác phụ trách. Hãy giới thiệu người mới ngay trong buổi gặp đầu và để họ trả lời. Đó là cách trao cả mối tin cậy đã gây dựng, thay vì chỉ giao lại một cuốn sổ.',
    'Có người tính rất kỹ tiền dành cho lúc nghỉ việc, lại chưa từng để dành một buổi trong tuần cho chính mình. Khi lịch làm việc thay đổi, nên giữ trước một nếp sinh hoạt mình có thể tự duy trì. Việc nhà dễ lấp kín cả những ngày vừa được thảnh thơi.',
  ],
  [
    'Một lời mời trở lại nghề cũ có thể quý vì còn được gặp người tri kỷ. Nên nhận rõ phần mình muốn giữ, chẳng hạn một buổi truyền nghề mỗi tuần. Nếu nhận luôn cả việc trực khi có người vắng, nhịp sống vừa thu xếp xong lại phải theo lịch của người khác.',
    'Đi lại giữa nhà mình và nhà con cháu có thể vừa vui vừa mỏi. Khi bàn việc ở gần nhau, hãy thử sống theo lịch mới một thời gian, kể cả những ngày mọi người đều bận. Lúc ấy mới biết nơi nào còn thuận cho mình đi chợ, gặp bạn và tự về nhà.',
  ],
  [
    'Khi cần người giúp trong sinh hoạt, một việc nhỏ tự làm được vẫn có giá trị riêng. Người nhà có thể đưa đón mà để người lớn tự chọn giờ, tự thu xếp cuộc gặp. Được quyết định những chuyện thường ngày giúp người nhận sự chăm nom vẫn thấy mình làm chủ cuộc sống.',
    'Một tình bạn lâu năm có khi thưa dần chỉ vì chẳng ai còn tiện đi xa. Nếu muốn giữ mối thân tình, nên thu xếp một chỗ gặp gần và một giờ dễ nhớ. Người nhà lo chuyến đi, còn chuyện gặp ai, ngồi bao lâu vẫn nên để người trong cuộc chọn.',
  ],
  [
    'Một vật dùng đã cũ có thể mang theo cả câu chuyện của người trao nó. Khi còn thuận dịp quây quần, kể cho con cháu nghe ai đã làm ra nó, gia đình từng nương nhờ nó thế nào. Có những điều về nếp nhà chỉ người đã sống qua mới kể lại được.',
    'Có những việc trong nhà lâu nay chỉ một người nhớ rõ, từ chỗ cất giấy tờ đến lời đã hẹn với họ hàng. Nên ngồi cùng người mình tin cậy, ghi việc nào đã xong, việc nào còn dở. Người sau sẽ biết điều gì cần tiếp nối mà vẫn có thể thu xếp theo cách riêng.',
  ],
];
const concerns = [
  'quyền tự quyết',
  'lời hứa với bề trên',
  'sự yên lòng',
  'chỗ ở',
  'trách nhiệm trong nghề',
  'sự phân công giữa những người cùng làm',
  'việc đi xa',
  'giờ giấc nghỉ ngơi',
  'nguồn tiền thực có',
  'việc dìu dắt người sau',
  'thỏa thuận giữa hai người',
  'phần việc anh chị em cùng gánh',
];
const issue = (p) => concerns[ids.indexOf(p.id)];
const year = (c, p) => c.normalized.effective.year + p.decade[0] - 1;
const seat = (c, p) =>
  focus(c, p)
    .map((s) => names[s.ref])
    .join(' và ') +
  (p.stars.some((s) => s.type === 'major')
    ? ' tọa thủ'
    : ' từ ' + vn(c.palaces[p.oppositeBranch].id) + ' chiếu về');

export function passage(c, prev, p, i, shared = false, showScene = !shared) {
  const y = year(c, p);
  const old = overlay(c, prev.stem),
    now = overlay(c, p.stem);
  const a = c.palaces[old[3].branch],
    b = c.palaces[now[3].branch];
  const line =
    'Giao vận ' +
    (y - 1) +
    '–' +
    y +
    ' · ' +
    vn(prev.id) +
    ' (' +
    seat(c, prev) +
    ') chuyển sang ' +
    vn(p.id) +
    ' (' +
    seat(c, p) +
    ').';
  const change =
    a === b
      ? 'Cả hai vận đều có Hóa Kỵ tại ' +
        vn(a.id) +
        '. Điều còn phải chăm chút là ' +
        issue(a) +
        ', dù sao mang Kỵ chuyển từ ' +
        names[old[3].ref] +
        ' sang ' +
        names[now[3].ref] +
        '.'
      : 'Cuối vận trước, ' +
        old[3].text +
        ' đặt trọng tâm vào ' +
        issue(a) +
        '. Sang năm ' +
        y +
        ', ' +
        now[3].text +
        ' khiến ' +
        issue(b) +
        ' đáng lưu tâm hơn.';
  const carry =
    old[3].branch === now[0].branch
      ? 'Chính cung từng mang Kỵ nay đón Lộc. Kinh nghiệm xử lý việc cũ có thể trở thành chỗ dựa khi hoàn cảnh đổi khác.'
      : old[0].branch === now[3].branch
        ? 'Nơi từng đón Lộc nay gặp Kỵ. Riêng về ' +
          issue(b) +
          ', điều từng thuận lợi cần được xem lại trước khi nhận thêm trách nhiệm.'
        : '';
  return expand(
    line,
    shared ? carry : change + ' ' + carry,
    !showScene ? '' : turns[i - 1][ids.indexOf(p.id) === (ids.indexOf(prev.id) + 1) % 12 ? 0 : 1],
  );
}

// Compare on actual calendar years. Outside the nine printed periods, leave the seat unset.
export function sameYear(charts, labels, ds, i) {
  const years = [...new Set(charts.map((c, j) => year(c, ds[j][i])))].sort((a, b) => a - b);
  const rows = [];
  for (const y of years) {
    const present = [];
    charts.forEach((c, j) => {
      const age = y - c.normalized.effective.year + 1;
      const k = ds[j].findIndex((p) => p.decade[0] <= age && age <= p.decade[1]);
      if (k < 0) return;
      const p = ds[j][k];
      present.push({ label: labels[j], age, p, enter: age === p.decade[0], k });
    });
    if (present.length < 2) continue;
    const entrants = present.filter((v) => v.enter && v.k === i);
    const others = present.filter((v) => !entrants.includes(v));
    // Only the earliest ordinal owns a boundary when two different decades begin together.
    if (others.some((v) => v.enter && v.k < i)) continue;
    rows.push(
      y +
        ' · ' +
        present
          .map(
            (v) => v.label + ' ' + v.age + ' tuổi mụ, ' + (v.enter ? 'vào vận ' : 'đang ở vận ') + vn(v.p.id),
          )
          .join(' · ') +
        '.',
    );
    if (rows.length === 1) {
      const first = entrants[0],
        other = others[0] ?? entrants[1];
      const adult = present.find((v) => v.age >= 21 && v.age < 60),
        young = present.find((v) => v.age < 21),
        older = present.find((v) => v.age >= 60);
      if (young && adult)
        rows.push(
          'Ở tuổi mụ ' +
            young.age +
            ', ' +
            young.label +
            ' còn cần thời gian ' +
            (young.age < 12
              ? 'làm quen với lớp học'
              : young.age < 17
                ? 'tìm môn học vừa sức'
                : 'thử một hướng học hoặc nghề') +
            '. Khi tính chuyện ' +
            issue(adult.p) +
            ', ' +
            adult.label +
            ' nên ' +
            (young.age < 12
              ? 'để trống một buổi cố định trong tuần cho việc học cùng con trẻ.'
              : young.age < 17
                ? 'dành cơ hội cho người trẻ tự xếp giờ học và giờ nghỉ.'
                : 'bàn trước khoản có thể hỗ trợ và thời hạn để tự lập.'),
        );
      else if (older && adult)
        rows.push(
          'Khi bàn chuyện ' +
            issue(adult.p) +
            ' của ' +
            adult.label +
            ', nên để ' +
            older.label +
            ' nói trước phần sinh hoạt muốn tự thu xếp.',
        );
      else if (first.p.id === other.p.id)
        rows.push(
          'Cùng gặp vận ' +
            vn(first.p.id) +
            ', ' +
            first.label +
            ' và ' +
            other.label +
            ' đều có lý do để quan tâm đến ' +
            issue(first.p) +
            '. Nên thống nhất ai đứng ra thu xếp và phần nào mỗi người muốn tự lo ở tuổi của mình.',
        );
      else
        rows.push(
          'Trong năm ' +
            y +
            ', ' +
            first.label +
            ' cần tính đến ' +
            issue(first.p) +
            '. Với ' +
            other.label +
            ', điều cũng cần có chỗ trong thỏa thuận chung là ' +
            issue(other.p) +
            '.',
        );
    }
  }
  return rows.length ? expand('Nhìn cùng một năm', ...rows) : '';
}

export function legacy(c, s, f) {
  const a = focus(c, s)[0],
    b = focus(c, f)[0];
  return (
    'Thân cư ' +
    vn(s.id) +
    ', có ' +
    seat(c, s) +
    '. Khi lui khỏi việc cũ, điều dễ vướng là ' +
    principal[a.ref][1] +
    '. ' +
    (s === f
      ? 'Thân cư ngay Phúc Đức, nên cách mình trao việc cũng ảnh hưởng trực tiếp đến sự yên lòng.'
      : 'Ở Phúc Đức, ' +
        seat(c, f) +
        ' cho thấy một cách giữ lòng yên là biết ' +
        principal[b.ref][3] +
        '.') +
    ' Điều có thể truyền lại từ kinh nghiệm của ' +
    names[a.ref] +
    ' là cách ' +
    principal[a.ref][0] +
    '.'
  );
}
