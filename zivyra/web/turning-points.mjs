// Editorial readings. The dates below come only from the chart, never the system clock.
import { vn } from './labels.mjs';
import { ids, focus, expand } from './essays.mjs';
import { names } from '../src/vn-tables.mjs';
import { principal } from '../src/editorial.mjs';
import { overlay } from './method.mjs';

export const turns = [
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
      : 'Cuối vận ' + vn(prev.id) + ' năm ' + (y - 1) + ', ' +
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
      ? 'Từ năm ' + y + ', ' + names[old[3].ref] + ' hóa Kỵ của vận trước nhường chỗ cho ' +
        names[now[0].ref] + ' hóa Lộc ở cùng cung ' + vn(a.id) + '. ' +
        (i <= 2 ? 'Về ' + issue(a) + ', điều từng phải nhờ người lớn nay có thể thử tự đảm đương.'
          : i <= 5 ? 'Kinh nghiệm về ' + issue(a) + ' có ích nhất khi phải cân nhắc một đề nghị giống lần trước. Nên xem điều kiện nào đã thực sự thay đổi.'
          : 'Với ' + issue(a) + ', điều đáng giữ là quyền chọn phần mình còn muốn tự lo và phần có thể giao lại.')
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

// Only dates for which both printed timelines have an actual seat.
export function pairWindow(a, b, first, second, start, seen = new Set(), links = []) {
  const rows = [a, b].map((c) => [...c.palaces].sort((x, y) => x.decade[0] - y.decade[0]).slice(0, 9));
  const dates = [...new Set(rows.flatMap((row, j) => row.slice(1).map((p) => year([a, b][j], p))))].sort(
    (x, y) => x - y,
  );
  const windows = dates
    .map((y) => ({
      y,
      at: rows.map((row, j) => row.find((p) => year([a, b][j], p) <= y && y < year([a, b][j], p) + 10)),
    }))
    .filter((w) => w.at.every(Boolean));
  const w = windows.find((w) => w.y >= start) ?? windows.at(-1);
  if (!w) return 'Hai dãy đại vận đã in không có mốc chuyển vận chung để đối chiếu.';
  const { y, at } = w;
  const once = (key, text) => {
    if (seen.has(key)) return '';
    seen.add(key);
    return ' ' + text;
  };
  const people = [a, b].map((c, j) => {
    const p = at[j],
      age = y - c.normalized.effective.year + 1;
    const k = overlay(c, p.stem)[3],
      annual = overlay(c, (((y - 4) % 10) + 10) % 10);
    const hit = annual.find((x) => x.branch === p.branch);
    return {
      age,
      p,
      label: [first, second][j],
      text:
        [first, second][j] +
        ' ở tuổi mụ ' +
        age +
        (year(c, p) === y ? ' bước vào vận ' : ' tiếp tục vận ') +
        vn(p.id) +
        '.' +
        once(
          JSON.stringify([[first, second][j], p.id]),
          k.text + ' theo can đại vận, nên để ý đến ' + issue(c.palaces[k.branch]) + '.',
        ) +
        once(
          JSON.stringify([[first, second][j], y]),
          hit
            ? 'Ngay cung đại vận, năm ' + y + ' có ' + hit.text + '.'
            : 'Trong năm ' + y + ', ' + annual[0].text + '.',
        ),
    };
  });
  const [young, old] = [...people].sort((x, z) => x.age - z.age);
  links.push({ y, people });
  const partner =
    young.age < 18
      ? 'Nếu hai người ở xa nhau, một cuộc gọi đều đặn để ' +
        young.label +
        ' tự kể việc ở trường sẽ hữu ích hơn việc chỉ liên lạc khi có điểm thi. ' +
        old.label +
        ' có thể cùng xem một bài còn dở rồi để người học tự sửa.'
      : old.age >= 60
        ? 'Nếu sống khác nơi, ' +
          young.label +
          ' có thể thu xếp phần liên lạc từ xa, còn ' +
          old.label +
          ' chọn lúc cần người đến tận nơi. Khi bàn về ' +
          issue(old.p) +
          ', nên dành thời gian để người được giúp tự quyết phần mình muốn giữ.'
        : at.some((p) => ['官禄', '迁移'].includes(p.id))
          ? 'Nếu một người nhận việc xa, hãy tính từ ngày phải đi đến buổi đầu tiên có thể về. Với ' +
            first +
            ', phần cần thu xếp là ' +
            issue(at[0]) +
            '. Với ' +
            second +
            ', điều dễ bị bỏ quên trong lịch mới là ' +
            issue(at[1]) +
            '.'
          : at.some((p) => ['财帛', '田宅'].includes(p.id))
            ? 'Khi cùng lo một khoản lớn, ' +
              first +
              ' và ' +
              second +
              ' nên tách phần tiền có thể góp ngay khỏi những khoản phải chờ. Nếu ở riêng, mỗi người còn cần giữ đủ chi phí cho nơi mình sống.'
            : 'Nếu hai người ở riêng, nên nói rõ phần nào cần cùng có mặt. Có thể bắt đầu bằng việc bàn về ' +
              issue(young.p) +
              ' của ' +
              young.label +
              ' trước khi nhận lời thay ' +
              old.label +
              ' trong chuyện ' +
              issue(old.p) +
              '.';
  return expand(
    'Đối chiếu năm ' + y + ' · ' + first + ' và ' + second,
    ...people.map((r) => r.text),
    ...partner
      .split(/(?<=\.) (?=Với |Nếu ở riêng|Có thể bắt đầu)/)
      .map((line) => once('advice:' + line, line).trim()),
  );
}

const choices = {
  官禄: [
    'lúc được mời nhận một vị trí mới',
    'Chỗ đáng cân nhắc là quyền chọn người cùng làm. Khi được giao sửa một việc tồn đọng mà mọi quyết định vẫn phải qua người cũ, nên thỏa thuận trước một việc mình được tự quyết và một ngày cùng xem lại kết quả.',
  ],
  夫妻: [
    'khi hai người tính một việc lâu dài',
    'Trong một cuộc bàn bạc, người đã nghĩ nhiều ngày thường muốn nghe câu trả lời ngay. Người vừa nghe lần đầu lại cần qua một đêm để nghĩ. Hẹn rõ lúc trở lại câu chuyện giúp cả hai phân biệt sự dè dặt với ý khước từ.',
  ],
  田宅: [
    'lúc định an cư',
    'Hãy thử hình dung một ngày bình thường sau khi chuyển nhà. Buổi sáng ai phải đi sớm hơn, buổi tối ai có thể ghé thăm cha mẹ, đều là phần giá phải trả bằng thời gian. Một căn nhà hợp với mình còn phải giữ được những cuộc gặp ấy.',
  ],
  福德: [
    'khi đã qua quãng bận rộn nhất',
    'Có người chỉ thấy yên khi mọi việc của người thân đã thu xếp xong. Về sau, nên giữ một thú vui có người cùng chia sẻ. Người từng quen được nhờ vả cũng cần một nơi mình được đón đợi dù chẳng mang việc gì đến.',
  ],
};
export function personalChoice(c, p, stages) {
  const item = choices[p.id];
  if (!item) return '';
  const d = stages.find((v) => v.id === p.id);
  const stars = focus(c, p);
  const skill = stars.map((s) => principal[s.ref][0]).join(' và ');
  const caution = principal[stars[0].ref][1];
  return expand(
    'Riêng ' +
      item[0] +
      ', ' +
      seat(c, p) +
      ' cho thấy sở trường ' +
      skill +
      '. Nếu quá dựa vào sở trường ấy, người có ' +
      names[stars[0].ref] +
      ' dễ ' +
      caution +
      '.',
    item[1],
    d ? 'Trong phần 3, xem lại vận ' + vn(p.id) + ' từ ' + year(c, d) + ' đến ' + (year(c, d) + 9) + '.' : '',
  );
}

// Annual reading at either end of a recorded decade. Compare only the same natal seat.
export function yearTurn(c, a) {
  const d = c.palaces[a.decade];
  if (!d || !d.decade.includes(a.age)) return '';
  const entering = a.age === d.decade[0];
  const adjacent = c.palaces.find(x => entering
    ? x.decade[1] === a.age - 1 : x.decade[0] === a.age + 1);
  const p = c.palaces[a.minor];
  const from = entering ? adjacent : d;
  const to = entering ? d : adjacent;
  const change = entering
    ? 'Năm ' + a.year + ' mở vận ' + vn(d.id) + '. ' +
      (from ? 'Sau chặng đặt nặng ' + issue(from) + ', điều cần dành chỗ trong lịch sống là ' + issue(d) + '.'
        : 'Đây là chặng đầu tiên được ghi trên lá số.')
    : 'Năm ' + a.year + ' khép vận ' + vn(d.id) +
      (to ? ' trước khi sang vận ' + vn(to.id) + ' năm ' + (a.year + 1) : '') + '.';
  const marks = stem => overlay(c, stem).filter(m => m.branch === p.branch);
  const annual = marks(a.stem);
  const decade = marks(d.stem);
  const evidence = [];
  for (const m of annual) {
    const same = decade.find(x => x.ref === m.ref);
    if (!same) continue;
    evidence.push(same.label === m.label
      ? names[m.ref] + ' tại ' + vn(p.id) + ' cùng hóa ' + m.label + ' theo can vận và can năm. Đây là một chủ đề được nhấn lại.'
      : names[m.ref] + ' tại ' + vn(p.id) + ' hóa ' + same.label + ' theo can đại vận, nhưng hóa ' + m.label + ' theo can năm. Cần xét riêng việc của năm trong bối cảnh cả chặng.');
  }
  const step = a.age < 18
    ? (entering ? 'Người lớn nên cùng trẻ bàn về ' : 'Người lớn nên cùng trẻ nhìn lại ') + issue(p) + '.'
    : turnScenes[ids.indexOf(p.id)][entering ? 0 : 1];
  return [change, ...evidence, 'Tiểu hạn năm ' + a.year + ' ở ' + vn(p.id) + '. ' + step].join(' ');
}

export const turnScenes = [
  ['Hãy thử tự quyết một việc trước đây vẫn đợi người khác gật đầu, rồi tự chịu phần sửa nếu chưa ổn.', 'Điều đáng mang theo là cách mình đã học được để tự quyết, kể cả khi không còn người quen đứng sau.'],
  ['Một cuộc nói chuyện sớm với cha mẹ về phần mình có thể thu xếp sẽ giúp đôi bên khỏi chờ nhau đoán ý.', 'Nên trở lại lời hẹn với người lớn còn dang dở, định một ngày cụ thể hoặc nói rõ điều đã thay đổi.'],
  ['Giữ một buổi đều đặn cho việc giúp lòng lắng xuống trước khi lịch mới bị lấp kín.', 'Có điều đã giải quyết xong từ lâu mà mình vẫn tự trách. Hãy phân biệt phần còn sửa được với phần đã làm hết sức.'],
  ['Trước khi đổi chỗ ở, nên thử nhịp đi lại của cả nhà vào một ngày bận nhất.', 'Hãy kiểm lại phần sửa chữa, tiền đặt trước và giấy tờ còn chờ xác nhận để việc nhà cũ khỏi kéo dài sang chặng mới.'],
  ['Việc đầu tiên đáng nhận là việc cho phép mình học một kỹ năng sẽ còn dùng nhiều năm sau.', 'Trước khi đổi vai trò, hãy bàn giao cả những ngoại lệ chỉ người làm lâu mới biết. Đó thường là chỗ người sau cần nhất.'],
  ['Lần hợp tác đầu nên đủ nhỏ để hai bên thấy cách người kia xử lý một lời hẹn bị lỡ.', 'Nên trả lời dứt điểm những lời nhờ cậy còn bỏ ngỏ để người cùng làm kịp tìm cách khác.'],
  ['Nếu muốn thử sức nơi khác, hãy giữ một đầu mối ở nơi cũ cho đến khi tự lo được việc thường ngày.', 'Trước khi kết thúc một đợt đi xa, cần nói rõ ai sẽ tiếp tục những việc mình đã nhận tại nơi đến.'],
  ['Chừa giờ nghỉ trong lịch mới ngay từ tuần đầu để biết sức mình có theo lâu dài được không.', 'Nhìn lại những đợt phải nghỉ bù sẽ giúp mình biết việc nào cần có người thay trong chặng tới.'],
  ['Theo dõi một kỳ thu chi trọn vẹn trước khi nhận thêm khoản phải trả đều đặn.', 'Nên đối chiếu số tiền đã nhận, số còn chờ và khoản đã hứa chi để biết thực sự còn bao nhiêu cho dự định sau.'],
  ['Hãy giao cho người trẻ một phần việc có thể tự chọn cách làm rồi cùng hẹn ngày xem kết quả.', 'Lúc kết thúc một chặng dìu dắt, nên để người học tự làm lại một lần mà mình chỉ đứng bên khi cần.'],
  ['Điều nên bàn sớm với người bạn đời là lịch mới sẽ lấy đi khoảng thời gian nào hai người từng có với nhau.', 'Hãy xem lại thỏa thuận từng đặt ra lúc bận nhất. Có phần một người chỉ nhận làm tạm mà đến nay vẫn chưa được chia lại.'],
  ['Khi gia đình có việc chung, nên hỏi từng người có thể góp thời gian hay chi phí trước khi chia phần.', 'Anh em nên xác nhận những khoản đã ứng và phần chăm nom đã thay nhau gánh để tránh thiệt thòi âm thầm.'],
];
