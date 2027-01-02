import { everyday } from './everyday.mjs';
import { gateStars } from './gate-stars.mjs';
import { gateReading } from './gates.mjs';
import { linkYears, pairYears } from './year-links.mjs';
import { yearTurn, passage, sameYear, legacy, pairWindow, personalChoice } from './turning-points.mjs';
import { caseReading, sharedCase, season, starNotes, chronicle } from './casebook.mjs';
import { byAge, scene, thread, task } from './life-stages.mjs';
import { connectMonths, monthIntro, monthlyPages, decadeTheme } from './period-reading.mjs';
import { takeaway, schoolNote, natalSupport } from './synthesis.mjs';
import { guide, overlay } from './method.mjs';
import { BRANCH_VN as chi, STEM_VN as can, vn } from './labels.mjs';
import { domains, principal } from '../src/editorial.mjs';
import { period } from '../src/interpretation.mjs';
import { names } from '../src/vn-tables.mjs';
import { starName, house, title, proof, block, evidence } from './reading.mjs';
import {
  ids,
  subjects,
  patterns,
  category,
  focus,
  action,
  mainPoint,
  supportLine,
  weighing,
  palace,
  expand,
  valid,
  heading,
  bond,
  money,
} from './essays.mjs';
export { house, majors, highlights } from './reading.mjs';
const source = 'Lời bàn của ZIVYRA · Bản thử R63 · Tham khảo văn hóa, chưa qua thẩm định trường phái';
const birth = (c) => c.normalized.effective.year;
const ageAt = (c, y) => y - birth(c) + 1;
const sequence = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const stages = (c) => [...c.palaces].sort((a, b) => a.decade[0] - b.decade[0]).slice(0, 9);
const range = (c, p) =>
  p.decade.map((a) => birth(c) + a - 1).join('–') + ' · ' + p.decade.join('–') + ' tuổi mụ';
const point = (c, p) => focus(c, p)[0].ref;
const how = (c, p) => principal[point(c, p)][0];
const risk = (c, p) => principal[point(c, p)][1];
const introOrder = [0, 4, 8, 3, 10, 1, 11, 9, 7, 2];
const precautions = [
  'đừng vì muốn làm vừa lòng người khác mà nhận việc trái sở trường',
  'nên thống nhất với cha mẹ phần mình làm được trước khi hứa thay anh em',
  'đừng nhận lo trọn việc họ khi trong nhà còn có người cần chăm sóc',
  'nên kiểm tra quyền sở hữu, chi phí sửa chữa và phần đóng góp của mỗi người',
  'cần làm rõ quyền quyết định và người chịu trách nhiệm nếu tiến độ thay đổi',
  'không nên đứng tên hộ hay bảo lãnh chỉ vì nể chỗ thân tình',
  'cần có thỏa thuận rõ về chỗ ở, thời gian và tiền đi lại trước khi chuyển đi',
  'nên dành đủ thời gian hồi phục sau một đợt bận rộn',
  'nên để riêng phần sinh hoạt thiết yếu trước khi góp vốn hoặc cho mượn',
  'đừng vội chọn thay đường học hoặc đường nghề của người trẻ',
  'nên nói rõ kỳ vọng về tiền chung và thời gian dành cho hai họ',
  'nên thống nhất trước việc chăm nom và chi phí chung giữa anh chị em',
];
const caution = (p) => precautions[ids.indexOf(p.id)];
const priority = (p) => domains[p.id].subject;
function contents(rows, year, span, n = 10) {
  const titles = [
    'Mười lời đúc kết chính',
    'Những năm đầu đời',
    'Mười hai cung và cách cục của lá số',
    'Từng đại vận, ' + span,
    'Ba năm vừa qua, từng năm' + (year ? ' (' + (year - 3) + '–' + (year - 1) + ')' : ''),
    'Năm nay và ' +
      (n === 10 ? 'mười' : 'mười hai') +
      ' năm tới, từng năm' +
      (year ? ' (' + year + '–' + (year + n) + ')' : ''),
    'Mười hai tháng tới, từng tháng',
    'Lời dặn và hậu vận',
  ];
  return titles.map((t, i) => [t, rows[i]]);
}
const annualNote = (c, a) =>
  [
    heading(a),
    'Tiểu hạn ' + title(c.palaces[a.minor]),
    a.decade === null ? 'Ngoài đại vận đã an' : 'Đại vận ' + title(c.palaces[a.decade]),
    'Tứ Hóa năm ' +
      a.year +
      ' · ' +
      overlay(c, a.stem)
        .map((x) => x.text)
        .join(', '),
  ].join(' · ');
function annualPage(c, a, firstYear) {
  const p = c.palaces[a.minor],
    d = c.palaces[a.decade],
    f = overlay(c, a.stem),
    l = c.palaces[f[0].branch],
    k = c.palaces[f[3].branch];
  const hit = f.find((x) => x.branch === p.branch);
  const prior = a.year >= firstYear + 10 ? period(c, a.age - 10) : null;
  const back = prior ? c.palaces[prior.minor] : null;
  const same = prior
    ? 'Năm ' +
      prior.year +
      ' cũng mang can ' +
      can[a.stem] +
      '. Khi ấy tiểu hạn ở ' +
      vn(back.id) +
      ', nay chuyển sang ' +
      vn(p.id) +
      '. Cùng gặp Lộc tại ' +
      vn(l.id) +
      ' và Kỵ tại ' +
      vn(k.id) +
      ', nhưng việc cần ưu tiên lần này là ' +
      byAge(p, a.age, action(c, p)) +
      '.'
    : '';
  const again = a.year >= firstYear + 12 ? period(c, a.age - 12) : null;
  const altered = again ? overlay(c, again.stem)[3] : null;
  const revisit = again
    ? 'Tiểu hạn trở lại ' +
      vn(p.id) +
      ' sau mười hai năm. Năm ' +
      again.year +
      ', ' +
      altered.text +
      '. Năm ' +
      a.year +
      ', ' +
      f[3].text +
      '.'
    : '';
  const carry = d ? overlay(c, d.stem).filter((x) => x.branch === p.branch) : [];
  const layer = carry.length
    ? 'Trong vận ' +
      d.decade.join('–') +
      ' tuổi mụ, ' +
      carry.map((x) => x.text).join(', ') +
      '. ' +
      (hit
        ? 'Lớp năm thêm Hóa ' + hit.label + ' trên ' + names[hit.ref] + '.'
        : 'Năm ' +
          a.year +
          ' là lúc tiểu hạn đi qua ' +
          vn(p.id) +
          ', vì thế nên dành sức cho việc ' +
          byAge(p, a.age, action(c, p)) +
          '.')
    : '';

  const bridge = d
    ? d === p
      ? 'Tiểu hạn trùng cung đại vận, khiến việc ' + priority(p) + ' trở thành điểm nổi bật của cả chặng.'
      : a.age === d.decade[0]
        ? 'Đây là năm đầu chuyển sang đại vận ' +
          vn(d.id) +
          '. Nếp cũ cần điều chỉnh để dành sức cho ' +
          priority(d) +
          '.'
        : a.age === d.decade[1]
          ? 'Đây là năm cuối của đại vận ' +
            vn(d.id) +
            '. Nên thu xếp cho xong những việc về ' +
            priority(d) +
            ' trước khi nhận thêm trách nhiệm.'
          : 'Trong đại vận ' +
            vn(d.id) +
            ', việc ' +
            priority(d) +
            ' có liên hệ trực tiếp với ' +
            priority(p) +
            ' của năm này.'
    : 'Chưa có cung đại vận trong phạm vi đang xét.';
  const detail = hit
    ? hit.text +
      ' ngay tại tiểu hạn. ' +
      [
        'Có thể mở rộng phần việc đã có kết quả.',
        'Đây là lúc cần tự đứng ra định đoạt.',
        'Kết quả dễ được nhìn nhận qua việc học và uy tín.',
        'Điều còn vướng cần giải quyết trước khi nhận thêm việc mới.',
      ][f.indexOf(hit)]
    : 'Tiểu hạn ở ' + title(p) + '. Việc cụ thể nằm ở chỗ ' + byAge(p, a.age, action(c, p)) + '.';
  const child = a.age < 16;
  return block(
    heading(a) + ' · ' + subjects[ids.indexOf(p.id)],
    expand(
      yearTurn(c, a) || bridge,
      revisit || detail,
      layer,
      child
        ? 'Ở tuổi này, người lớn giữ vai trò chính. Chỗ nên nâng đỡ là khả năng ' +
            how(c, l) +
            '. Khi trẻ có khuynh hướng ' +
            risk(c, k) +
            ', gia đình nên cùng trẻ làm thử một việc nhỏ trước khi giao hẳn.'
        : same ||
            f[0].text +
              ', thuận cho việc ' +
              byAge(l, a.age, action(c, l)) +
              '. ' +
              f[3].text +
              ', vì thế ' +
              (a.age < 21 || a.age >= 60 ? 'cần chú ý ' + byAge(k, a.age) : caution(k)) +
              '.',
      schoolNote(c, a.stem) && !prior ? schoolNote(c, a.stem) : '',
      l === k
        ? 'Lộc và Kỵ cùng cung. Việc thuận lúc đầu cũng chính là chỗ dễ phát sinh nghĩa vụ về sau.'
        : '',
    ),
    annualNote(c, a),
  );
}
function annualSpan(charts, y, n, fn) {
  if (!y) return [block('Chọn năm xem', 'Cần tuổi mụ hợp lệ từ 1 đến 120 để lập phần này.')];
  return sequence(n, (i) => y + i).map((year) => {
    const ages = charts.map((c) => ageAt(c, year));
    if (ages.every((a) => a < 1))
      return block(String(year), 'Trước năm sinh âm lịch. Không có tiểu hạn để luận.');
    if (ages.every((a) => !valid(a)))
      return block(String(year), 'Ngoài phạm vi tuổi mụ 1–120. Mốc này chỉ là giới hạn tính toán.');
    return fn(year, ages);
  });
}
function early(c, f) {
  const at = (x) => byAge(c.palaces[x.branch], 8);
  return (
    'Với trẻ, ' +
    f[0].text +
    ' ứng vào việc học cách ' +
    at(f[0]) +
    '. ' +
    f[3].text +
    ' là chỗ người lớn cần làm mẫu để trẻ biết ' +
    at(f[3]) +
    '.'
  );
}
function decade(c, p, i) {
  const f = overlay(c, p.stem),
    k = c.palaces[f[3].branch],
    l = c.palaces[f[0].branch];
  const turns = sequence(10, (j) => period(c, p.decade[0] + j)).filter(
    (a) => a.minor === l.branch || a.minor === k.branch || a.minor === p.branch,
  );
  return block(
    range(c, p) + ' · ' + vn(p.id),
    expand(
      scene(i),
      i ? passage(c, stages(c)[i - 1], p, i) : 'Đại vận đầu khởi tại ' + vn(p.id) + '.',
      i === 0
        ? 'Mầm sở trường là khả năng ' + how(c, p) + '. Khi bị ép quá sức, trẻ dễ ' + risk(c, p) + '.'
        : i === 1 || i >= 5
          ? 'Cung ' +
            title(p) +
            ' đặt ra việc ' +
            task(p, i) +
            '. Ở ' + vn(p.id) + ', điều giúp ích là khả năng ' +
            how(c, p) +
            '.'
          : decadeTheme(c, p),
      i > 0 ? thread(c, i) : '',
      i === 0
        ? early(c, f)
        : 'Theo can ' +
            can[p.stem] +
            ' của đại vận ' + vn(p.id) + ', ' +
            f[0].text +
            '. Ở tuổi mụ ' + p.decade[0] + ', điều có thể làm ngay là ' +
            task(l, i, action(c, l)) +
            '. ' +
            f[3].text +
            '. Khi xét ' + vn(k.id) + ' trong vận ' + vn(p.id) + ', ' +
            (i === 1 || i >= 5 ? 'việc cần kiên nhẫn hơn là ' + task(k, i) : caution(k)) +
            '.',
      turns
        .map(
          (a) =>
            heading(a) +
            ' khi tiểu hạn trở về ' +
            vn(c.palaces[a.minor].id) +
            ', ' +
            (a.minor === k.branch
              ? 'cần thận trọng vì gặp Kỵ của đại vận.'
              : a.minor === l.branch
                ? 'gặp Lộc của đại vận, thuận cho việc đã chuẩn bị kỹ.'
                : 'trùng với cung chủ của mười năm này.'),
        )
        .join(' '),
    ),
    proof(p) + ' · ' + f.map((x) => x.text).join(', '),
  );
}
const colors = {
  Kim: 'trắng, xám bạc · Tây và Tây Bắc',
  Thủy: 'đen, xanh nước biển · Bắc',
  Mộc: 'xanh lá · Đông và Đông Nam',
  Hỏa: 'đỏ, tím · Nam',
  Thổ: 'vàng đất, nâu · Đông Bắc và Tây Nam',
};
const convention = 'Đây là đối ứng dân gian, không đủ để quyết định hôn nhân, hướng nhà hay chuyện hợp tác.';
function closing(c, shared = false) {
  const m = house(c, '命宫'),
    f = house(c, '福德'),
    s = c.palaces.find((p) => p.isThan),
    [, , , k] = overlay(c, c.yearStem);
  const age = c.yearBranch;
  return [
    block(
      'Nên và kỵ',
      'Nên phát huy sở trường ' +
        how(c, m) +
        '. Khi phải lựa chọn, dễ mắc ở chỗ ' +
        risk(c, m) +
        '. ' +
        k.text +
        ' theo can năm sinh, vì thế ' +
        caution(c.palaces[k.branch]) +
        '.',
      proof(m) + ' · ' + k.text,
    ),
    block(
      'Màu, hướng và tuổi hợp',
      'Theo ngũ hành nạp âm ' +
        c.natalElement +
        ', màu và hướng tượng trưng là ' +
        colors[c.natalElement] +
        '. Tuổi ' +
        chi[age] +
        ' cùng tam hợp với ' +
        chi[(age + 4) % 12] +
        ' và ' +
        chi[(age + 8) % 12] +
        ', lục hợp với ' +
        chi[(13 - age) % 12] +
        ', trực xung với ' +
        chi[(age + 6) % 12] +
        '.' +
        (shared ? '' : ' ' + convention),
      'Chi năm sinh ' + chi[age] + ' · Nạp âm ' + c.natalElement,
    ),
    block('Hậu vận', legacy(c, s, f), proof(s) + ' · ' + proof(f)),
  ];
}
export function life(c, reading, age, months) {
  if (!reading || c.engineVersion !== 'vn-lasotuvi-ace8379-r03') return null;
  const y = valid(age) ? period(c, age).year : null;
  const ordered = ids.map((id) => house(c, id)),
    [m, h, f] = ordered,
    ds = stages(c);
  const pages = contents(
    [
      introOrder.map((i) => block(subjects[i], takeaway(c, ordered[i]), evidence(c, ordered[i]), [2, i])),
      [
        block(
          'Tâm tính thuở nhỏ',
          thread(c, 0) +
            ' Với đứa trẻ biết ' +
            how(c, m) +
            ', nếu bị ép làm theo ý người khác thì dễ ' +
            risk(c, m) +
            '. ' +
            'Căn tính này được xét từ ' +
            proof(m) +
            '.',
          evidence(c, m),
        ),
        block(
          'Nếp dạy trong nhà',
          'Cung Phụ Mẫu đặt trọng tâm vào việc ' +
            action(c, h) +
            '. Trẻ cần được học cách ' +
            how(c, h) +
            ' từ người lớn. Khi người dạy có xu hướng ' +
            risk(c, h) +
            ', trẻ dễ dè dặt cả trong chuyện mình đã biết làm.',
          proof(h),
        ),
        block(
          'Bước đầu tự lập',
          'Trước tuổi ' +
            ds[0].decade[0] +
            ' chưa an đại vận. Chặng đầu ' +
            range(c, ds[0]) +
            ' khởi tại Mệnh. Nếp nhà bồi đắp khả năng ' +
            how(c, f) +
            '. Sang vận ' +
            title(ds[1]) +
            ', điều cần tập là ' +
            task(ds[1], 1) +
            '.',
          proof(f) + ' · ' + proof(ds[1]),
        ),
      ],
      ordered.map((p, i) =>
        block(
          title(p),
          expand(
            palace(c, p),
            caseReading(c, p),
            personalChoice(c, p, ds),
            starNotes([c], [''], p.id),
            season(c, p, y),
            ...(y
              ? overlay(c, period(c, age).stem)
                  .filter((x) => x.branch === p.branch)
                  .map(
                    (x) =>
                      'Lưu niên ' +
                      y +
                      ' · ' +
                      x.text +
                      '. ' +
                      {
                        Lộc: 'Có thêm cơ hội về ' + priority(p),
                        Quyền: 'Chủ động hơn trong việc ' + action(c, p),
                        Khoa: 'Dễ được ghi nhận nhờ biết ' + action(c, p),
                        Kỵ: 'Để tránh vướng mắc, ' + caution(p),
                      }[x.label] +
                      '.',
                  )
              : []),
            i === 10
              ? 'Khung tuổi dễ thành hôn · ' +
                  bond(c)
                    .map((a) => a.age + ' tuổi mụ (' + a.year + ')')
                    .join(', ') +
                  '. Đây là những lần tiểu hạn qua Phu Thê trong khoảng 20–50 tuổi mụ. Chỉ xét thời điểm chuyện đôi lứa dễ được quan tâm, không dự báo chắc chắn năm cưới.'
              : '',
          ),
          evidence(c, p),
        ),
      ),
      ds.map((p, i) => decade(c, p, i)),
      annualSpan([c], y && y - 3, 3, (_, ages) =>
        annualPage(c, period(c, ages[0]), Math.max(y - 3, birth(c))),
      ),
      annualSpan([c], y, 11, (_, ages) => annualPage(c, period(c, ages[0]), Math.max(y - 3, birth(c)))),
      monthlyPages([c], [''], y, months),
      closing(c),
    ],
    y,
    'từ ' + ds[0].decade[0] + ' đến ' + ds.at(-1).decade[1] + ' tuổi',
  );
  pages[3][2] =
    'Dưới mỗi chặng là mười năm tính theo tuổi mụ. Sau tên cung tiểu hạn là sao hóa trùng cung ấy hoặc vị trí Lộc và Kỵ của năm. Mốc cuối không dùng để suy tuổi thọ.';
  pages[3][1].forEach((row, i) => {
    row.text += expand('\n\nĐối chiếu từng năm trong vận', chronicle(c, ds[i]));
  });
  linkYears(pages, c, y);
  pages[2][2] = schoolNote(c, c.yearStem);
  const hold = money(c, age);
  pages[5][2] = hold
    ? 'Năm cần giữ tiền · ' +
      heading(hold.a) +
      '. ' +
      hold.k.text +
      '. Xét lần đầu lưu Kỵ vào Tài Bạch hoặc Điền Trạch, ưu tiên năm trùng tiểu hạn. Đây là mốc để rà lại nghĩa vụ tài chính, không hàm ý chắc chắn mất tiền.'
    : y
      ? 'Trong phạm vi đang xem chưa thấy lưu Kỵ vào Tài Bạch hoặc Điền Trạch.'
      : '';
  connectMonths(pages, [c], [''], y, months);
  if (pages[6][1].length === 13) pages[6][0] = "Mười ba tháng âm lịch, từng tháng";
  pages[6][2] = y ? monthIntro(y, months) : 'Chọn tuổi mụ hợp lệ để xem tháng.';
  pages.push(['Bảy bước tự đọc lá số', guide(c, age)]);
  return everyday(pages, [c], ['Bạn'], false, y, months, introOrder, colors);
}
export function together(charts, labels, family, start, months) {
  if (charts.some((c) => c.engineVersion !== 'vn-lasotuvi-ace8379-r03')) return null;
  const normalizedNames = labels.map((x) => x.trim().normalize('NFC'));
  const reserved = new Set(normalizedNames);
  labels = normalizedNames.map((name, i) => {
    if (normalizedNames.indexOf(name) === normalizedNames.lastIndexOf(name)) return name;
    let number = i + 1;
    while (reserved.has(name + ' (hồ sơ ' + number + ')')) number++;
    const label = name + ' (hồ sơ ' + number + ')';
    reserved.add(label);
    return label;
  });
  const pairs = [];
  for (let i = 0; i < charts.length; i++) for (let j = i + 1; j < charts.length; j++) pairs.push([i, j]);
  const named = (fn) => charts.map((c, i) => labels[i] + ' · ' + fn(c, i)).join('\n\n');
  const note = (fn) => charts.map((c, i) => labels[i] + ' · ' + fn(c, i)).join(' / ');
  const relation = (a, b) => {
    const diff = Math.abs(a.yearBranch - b.yearBranch);
    if (diff === 6)
      return 'Hai chi năm sinh trực xung. Khi bất đồng, nên thống nhất thời hạn quyết định để một người không phải chờ còn người kia thấy bị thúc ép.';
    if ((a.yearBranch + b.yearBranch) % 12 === 1)
      return 'Hai chi năm sinh lục hợp. Dễ nhường nhau trong việc thường ngày, nhưng việc tốn kém vẫn nên cùng bàn trước khi nhận lời.';
    if (diff === 4 || diff === 8)
      return 'Hai chi năm sinh nằm trong cùng một tam hợp. Chỗ dễ đồng lòng là cùng lo một việc lâu dài, chỗ cần giữ là để mỗi người tự chọn cách làm.';
    return (
      'Chi ' +
      chi[a.yearBranch] +
      ' và ' +
      chi[b.yearBranch] +
      ' không tạo thành cặp trực xung, lục hợp hay hai chi khác nhau cùng tam hợp.'
    );
  };
  const shared = [
    'Khi bất đồng, người có sở trường thu xếp nên trình bày trước các lựa chọn, người phải thay đổi nhiều nhất cần được nói lời quyết định.',
    'Với chuyện phụng dưỡng, cần bàn riêng thời gian chăm sóc và tiền chu cấp. Cả hai đều là phần đóng góp.',
    'Giữ nếp sum họp bằng một ngày cả nhà thực sự có thể về. Người ở xa cũng có thể nhận lo phần chuẩn bị từ trước.',
    'Việc chọn chỗ ở ảnh hưởng cả giờ đi làm lẫn giờ chăm người thân. Trước khi đặt cọc cần tính thử một ngày đi lại của từng người.',
    'Khi một người đổi nghề, cần ấn định khoảng thời gian cả nhà có thể san sẻ thu nhập và việc nhà cho người ấy.',
    'Bạn của một người có thể trở thành cộng sự của cả nhà. Tình thân không thay cho một thỏa thuận về tiền vốn và trách nhiệm.',
    'Việc xa nhà chỉ bền khi người ở lại không phải gánh luôn phần việc chưa bàn giao. Nên có lịch về và phương án thay người rõ ràng.',
    'Người hay thức khuya giải quyết việc chung cũng cần được nghỉ bù. Khi một người đã mệt, nên chủ động nhận phần việc có thể làm thay.',
    'Nên tách quỹ sinh hoạt, quỹ dự phòng và phần riêng. Những khoản làm giảm quỹ dự phòng cần được cả hai phía đồng ý.',
    'Trước mặt trẻ, người lớn cần giữ cùng một giới hạn. Những bất đồng về cách dạy nên giải quyết riêng sau đó.',
    'Điểm dễ gây tổn thương trong đời sống đôi lứa là quyết thay nhau vì nghĩ mình đã hiểu ý. Cùng bàn từ khi còn lựa chọn sẽ giữ được sự tin cậy.',
    'Chuyện vay mượn giữa người thân nên ghi rõ khi nào trả và trường hợp nào chuyển thành khoản hỗ trợ. Đừng để người đứng giữa phải giải thích thay.',
  ];
  function pairPoint(i, j, k) {
    const a = charts[i],
      b = charts[j],
      p = house(a, ids[k]),
      q = house(b, ids[k]);
    return (
      labels[i] +
      ' và ' +
      labels[j] +
      ' · ' +
      (point(a, p) === point(b, q)
        ? 'Cùng chịu ảnh hưởng của ' +
          names[point(a, p)] +
          ', cả hai dễ đồng lòng khi cần ' +
          action(a, p) +
          '. Cùng một sở trường cũng khiến đôi bên dễ ' +
          risk(a, p) +
          '.'
        : labels[i] +
          ' thiên về ' +
          action(a, p) +
          ', còn ' +
          labels[j] +
          ' thiên về ' +
          action(b, q) +
          '. Khi bàn chuyện ' +
          subjects[k].toLowerCase() +
          ', ' +
          labels[i] +
          ' dễ ' +
          risk(a, p) +
          ', trong khi ' +
          labels[j] +
          ' dễ ' +
          risk(b, q) +
          '.')
    );
  }
  function familyOpening(k) {
    const groups = new Map();
    for (const [i, c] of charts.entries()) {
      const p = house(c, ids[k]),
        stars = focus(c, p)
          .map((s) => s.ref)
          .sort((a, b) => a - b);
      const key = stars.join(',');
      if (!groups.has(key)) groups.set(key, { names: [], stars });
      groups.get(key).names.push(labels[i]);
    }
    const lines = [...groups.values()].map((group) => {
      const skills = group.stars.map((r) => domains[ids[k]].motifs[r - 1]);
      return (
        group.names.join(' và ') +
        ' · ' +
        group.stars.map((r) => names[r]).join(' và ') +
        ' — ' +
        skills.join(' và ') +
        '.'
      );
    });
    return expand(...lines, family ? shared[k] : '');
  }
  // Overlay the two branch rings without ever transferring a transformation to the other person's chart.
  function crossing(i, j) {
    const one = charts[i],
      two = charts[j];
    return [94, 95]
      .map((marker) => {
        const src = one.palaces.find((q) => q.stars.some((s) => s.marker === marker));
        const host = src.stars.find((s) => s.marker === marker),
          dest = two.palaces[src.branch];
        return (
          names[host.ref] +
          ' hóa ' +
          vn(host.transformation) +
          ' ở ' +
          title(src) +
          ' của ' +
          labels[i] +
          ', cùng vị trí với cung ' +
          vn(dest.id) +
          ' của ' +
          labels[j] +
          '. ' +
          (marker === 94
            ? 'Chỗ có thể đỡ nhau là ' + action(two, dest) + '.'
            : 'Khi bàn chuyện ' + priority(dest) + ', ' + caution(dest) + '.')
        );
      })
      .join(' ');
  }
  const seenPairDetails = new Set();
  const windows = [];
  const pairNotes = pairs.map(([i, j]) => {
    const a = charts[i],
      b = charts[j],
      ma = house(a, '命宫'),
      mb = house(b, '命宫'),
      ab = b.palaces[ma.branch],
      ba = a.palaces[mb.branch];
    const read = (u, v, p, c) =>
      'Mệnh của ' +
      labels[u] +
      ' trùng vị trí cung ' +
      vn(p.id) +
      ' của ' +
      labels[v] +
      ', làm nổi bật ' +
      priority(p) +
      '. Khi ' +
      labels[u] +
      ' muốn đỡ đần, nên để ' +
      labels[v] +
      ' tự chọn cách ' +
      action(c, p) +
      '.';
    return block(
      labels[i] + ' và ' + labels[j],
      expand(
        read(i, j, ab, b),
        read(j, i, ba, a),
        relation(a, b),
        pairWindow(a, b, labels[i], labels[j], start, seenPairDetails, windows),
        family ? '' : crossing(i, j),
        family ? '' : crossing(j, i),
      ),
      labels[i] + ' · ' + proof(ma) + ' / ' + labels[j] + ' · ' + proof(mb),
    );
  });
  const ds = charts.map(stages);
  // Revisit only the changes when a ten-year stem returns. Keep the full source positions in the notes.
  const covered = new Set();
  const gateHistory = new Map();
  function groupedLines(id, read) {
    const groups = new Map();
    charts.forEach((c, i) => {
      const line = read(house(c, id), c);
      if (!line) return;
      if (!groups.has(line)) groups.set(line, []);
      groups.get(line).push(labels[i]);
    });
    return Array.from(groups, ([line, people]) => people.join(' và ') + ' · ' + line).join('\n\n');
  }
  const grouped = new Map();
  charts.forEach((c, i) => {
    for (const line of patterns(c, house(c, ids[0]), true)) {
      if (!grouped.has(line)) grouped.set(line, []);
      grouped.get(line).push(labels[i]);
    }
  });
  function groupYear(y, ages) {
    const rows = charts.map((c, i) => {
      if (!valid(ages[i]))
        return {
          text: labels[i] + (ages[i] < 1 ? ' · Trước năm sinh.' : ' · Ngoài phạm vi 120 tuổi mụ.'),
          note: 'Chưa luận',
        };
      const a = period(c, ages[i]),
        p = c.palaces[a.minor],
        d = c.palaces[a.decade];
      const f = overlay(c, a.stem),
        l = c.palaces[f[0].branch],
        k = c.palaces[f[3].branch];
      const lead = labels[i] + ' · ' + a.age + ' tuổi mụ · Tiểu hạn ' + vn(p.id) + '. ';
      const change =
        d && a.age === d.decade[0]
          ? 'Bước sang vận ' + vn(d.id) + ', '
          : d === p
            ? 'Tiểu hạn trùng đại vận, '
            : '';
      let text;
      if (a.age < 16)
        text =
          'Ở tuổi này, người lớn nên giúp trẻ học cách ' +
          how(c, p) +
          ', nhất là khi trẻ dễ ' +
          risk(c, k) +
          '.';
      else if (p === k)
        text =
          f[3].text +
          ' đúng cung tiểu hạn. Trước khi tính chuyện ' +
          byAge(l, a.age, action(c, l)) +
          ', ' +
          (a.age < 21 || a.age >= 60 ? 'cần chú ý ' + byAge(k, a.age) : caution(k)) +
          '.';
      else if (p === l)
        text =
          f[0].text +
          ' trùng tiểu hạn. Có thể chủ động ' +
          byAge(p, a.age, action(c, p)) +
          ', song ' +
          (a.age < 21 || a.age >= 60 ? 'cần chú ý ' + byAge(k, a.age) : caution(k)) +
          '.';
      else if (y >= start + 7 && a.age > 10)
        text =
          'Cùng can với năm ' +
          (y - 10) +
          ', Lộc và Kỵ trở lại ' +
          vn(l.id) +
          ' và ' +
          vn(k.id) +
          ', còn tiểu hạn từ ' +
          vn(c.palaces[period(c, a.age - 10).minor].id) +
          ' chuyển sang ' +
          vn(p.id) +
          '. Lần này nên ' +
          byAge(p, a.age, action(c, p)) +
          '.';
      else
        text =
          names[f[0].ref] +
          ' hóa Lộc ở ' +
          vn(l.id) +
          ' giúp ' +
          byAge(l, a.age, action(c, l)) +
          '. ' +
          names[f[3].ref] +
          ' hóa Kỵ tại ' +
          vn(k.id) +
          ' nhắc rằng trong lúc ' +
          byAge(p, a.age, action(c, p)) +
          ', ' +
          (a.age < 21 || a.age >= 60 ? 'cần chú ý ' + byAge(k, a.age) : caution(k)) +
          '.';
      if (change) text = change + text[0].toLowerCase() + text.slice(1);
      return { text: lead + text, turn: yearTurn(c, a), note: annualNote(c, a), l, k, p };
    });
    const directions = pairs
      .flatMap(([a, b]) => [
        [a, b],
        [b, a],
      ])
      .filter(([i, j]) => ages[i] >= 18 && rows[i].p && rows[j].p);
    const matches = directions.filter(([i, j]) => rows[i].l.id === rows[j].k.id);
    const match = matches.find(([i, j]) => !covered.has(i + '-' + j + '-' + rows[i].l.id)) || matches[0];
    const overlap = directions.find(([i, j]) => rows[i].p.id === rows[j].p.id);
    let theme = '';
    if (match) {
      const [i, j] = match;
      covered.add(i + '-' + j + '-' + rows[i].l.id);
      theme =
        labels[i] +
        ' có Lộc ở ' +
        vn(rows[i].l.id) +
        ', đúng nơi ' +
        labels[j] +
        ' gặp Kỵ. ' +
        labels[i] +
        ' có thể đỡ phần ' +
        priority(rows[i].l) +
        ' để ' +
        labels[j] +
        ' dành sức cho việc ' +
        byAge(rows[j].p, ages[j], action(charts[j], rows[j].p)) +
        '.';
    } else if (overlap) {
      const [i, j] = overlap;
      const common = rows[i].p;
      const sameRisk = rows[i].k.id === rows[j].k.id;
      theme =
        'Hai tiểu hạn cùng vào ' +
        vn(common.id) +
        '. ' +
        (sameRisk
          ? 'Cả hai cùng gặp Kỵ ở ' + vn(rows[i].k.id) + ', nên bàn trước phần mỗi người có thể gánh.'
          : 'Cùng lo một việc nhưng ' +
            labels[i] +
            ' còn phải để tâm đến ' +
            priority(rows[i].k) +
            ', còn ' +
            labels[j] +
            ' dễ bận lòng về ' +
            priority(rows[j].k) +
            '.') +
        ' ' +
        (family || covered.has('scene' + common.id)
          ? ''
          : (covered.add('scene' + common.id), shared[ids.indexOf(common.id)]));
    } else {
      const key = rows.map((x) => x.k?.id).find((id) => id && !covered.has(id));
      if (key) {
        covered.add(key);
        const i = rows.findIndex((x) => x.k?.id === key);
        const j = rows.findIndex((x, n) => n !== i && ages[n] >= 18 && x.p);
        if (j !== -1)
          theme =
            'Việc chung cần lưu ý là ' +
            priority(rows[i].k) +
            '. Trong khi ' +
            labels[i] +
            ' phải lo việc ' +
            byAge(rows[i].p, ages[i], action(charts[i], rows[i].p)) +
            ', ' +
            labels[j] +
            ' có thể giúp bằng cách ' +
            byAge(house(charts[j], key), ages[j], action(charts[j], house(charts[j], key))) +
            '.';
      }
    }
    const handovers = new Map();
    rows.forEach(({turn}, i) => {
      if (!turn) return;
      if (!handovers.has(turn)) handovers.set(turn, []);
      handovers.get(turn).push(labels[i]);
    });
    const changes = Array.from(handovers, ([turn, people]) => people.join(' và ') + ' · ' + turn);
    return block(
      y + ' · ' + can[(y - 4) % 10] + ' ' + chi[(y - 4) % 12],
      expand(...rows.map((x) => x.text), ...changes, theme),
      note((_, i) => rows[i].note),
    );
  }
  const explained = new Map();
  const count = family ? 12 : 10;
  const pages = contents(
    [
      introOrder.map((k) =>
        block(
          subjects[k],
          family ? familyOpening(k) : pairPoint(0, 1, k),
          note((c) => proof(house(c, ids[k]))),
          [2, k],
        ),
      ),
      [0, 1, 2].map((k) =>
        block(
          ['Tâm tính thuở nhỏ', 'Nếp dạy trong nhà', 'Bước đầu tự lập'][k],
          named((c) => {
            const p = house(c, ids[k]);
            return [
              thread(c, 0) +
                ' Sở trường sớm bộc lộ là ' +
                how(c, p) +
                '. Khi thiếu người hướng dẫn, có thể ' +
                risk(c, p) +
                '.',
              'Điều học từ gia đình là cách ' +
                action(c, p) +
                '. Ảnh hưởng ấy thường rõ khi cần ' +
                how(c, house(c, '命宫')) +
                '.',
              'Từ chặng ' + range(c, stages(c)[0]) + ', khả năng ' + how(c, p) + ' là chỗ dựa để dần tự lập.',
            ][k];
          }),
          note((c) => proof(house(c, ids[k]))),
        ),
      ),
      ids.map((id, k) =>
        block(
          'Cung ' + vn(id) + ' · ' + subjects[k],
          expand(
            named((c) => {
              const p = house(c, id);
              return expand(
                mainPoint(c, p),
                natalSupport(c, p),
              );
            }),
            groupedLines(id, (p,c) => weighing(c, p, true)),
            groupedLines(id, supportLine),
            groupedLines(id, gateReading),
            groupedLines(id, (p,c) => gateStars(p, c.palaces[p.oppositeBranch], gateHistory)),
            k === 0 ? Array.from(grouped, ([line, people]) => people.join(' và ') + ' · ' + line).join('\n\n') : '',
            family
              ? ''
              : k === 10 && !family
                ? 'Phu Thê và Quan Lộc xung chiếu. Khi một người phải dành thêm thời gian cho việc nghề, người kia thường là người đầu tiên phải thay đổi nếp sinh hoạt. ' +
                  labels[0] +
                  ' cần ' +
                  action(charts[0], house(charts[0], '官禄')) +
                  ', còn ' +
                  labels[1] +
                  ' cần ' +
                  action(charts[1], house(charts[1], '官禄')) +
                  '. Hãy hẹn rõ việc nào có thể thay nhau và lúc nào cả hai cùng có mặt.'
                : shared[k],
            sharedCase(charts, labels, id),
            starNotes(charts, labels, id, explained),
            groupedLines(id, (p,c) => season(c, p, start)),
          ),
          note((c) => evidence(c, house(c, id))),
        ),
      ),
      sequence(9, (i) =>
        block(
          'Đại vận thứ ' + (i + 1),
          expand(
            scene(i),
            sameYear(charts, labels, ds, i),
            i === 0
              ? 'Các chặng dưới đây xếp theo tuổi mụ của mỗi người. Hai người cùng ở vận thứ nhất có thể cách nhau nhiều năm sinh.'
              : '',
            named((c, j) => {
              const p = ds[j][i],
                f = overlay(c, p.stem);
              const l = c.palaces[f[0].branch],
                k = c.palaces[f[3].branch];
              if (i === 0)
                return (
                  range(c, p) + ' · ' + title(p) + '. Sở trường ban đầu là ' + how(c, p) + '. ' + early(c, f)
                );
              const passes = sequence(10, (n) => period(c, p.decade[0] + n));
              const time = passes.find((a) => a.minor === l.branch);
              const limit = passes.find((a) => a.minor === k.branch);
              const link = time
                ? 'Năm ' +
                  time.year +
                  ' (' +
                  time.age +
                  ' tuổi mụ), tiểu hạn đi qua cung có Lộc của vận, thuận để ' +
                  task(l, i, action(c, l)) +
                  '. '
                : 'Lộc ở ' + vn(l.id) + ' thuận cho việc ' + task(l, i, action(c, l)) + '. ';
              const warning = (h) =>
                i === 1 || i >= 5 ? 'nên dành thêm thời gian để ' + task(h, i) : caution(h);
              const why =
                p === l
                  ? 'Lộc vào chính cung đại vận. Có thể phát huy sở trường ' +
                    how(c, p) +
                    ', song ' +
                    warning(k)
                  : p === k
                    ? 'Kỵ ở ngay cung đại vận. Trước khi tính chuyện ' +
                      task(l, i, action(c, l)) +
                      ', ' +
                      warning(p)
                    : link +
                      (limit
                        ? 'Tiểu hạn gặp Kỵ của vận năm ' + limit.year + ' (' + limit.age + ' tuổi mụ), '
                        : 'Về ' + priority(k) + ', ') +
                      warning(k);
              return (
                range(c, p) +
                ' · ' +
                title(p) +
                '. ' +
                passage(c, ds[j][i - 1], p, i, true, ds.findIndex((row) => row[1].id === ds[j][1].id) === j) +
                ' Năm ' + (birth(c) + p.decade[0] - 1) + ', ở tuổi mụ ' +
                p.decade[0] +
                ', điều đáng để tâm là ' +
                task(p, i, action(c, p)) +
                '. ' +
                'Với ' + labels[j] + ', theo can ' +
                can[p.stem] +
                ' của vận ' +
                vn(p.id) +
                ', ' +
                f[0].text +
                ' và ' +
                f[3].text +
                '. ' +
                why +
                '.' +
                (i === 2 || i === 3 || i === 6 ? ' ' + thread(c, i) : '')
              );
            }),
          ),
          note((c, j) => proof(ds[j][i])),
        ),
      ),
      annualSpan(charts, start && start - 3, 3, groupYear),
      annualSpan(charts, start, count + 1, groupYear),
      monthlyPages(charts, labels, start, months),
      [0, 1, 2].map((k) =>
        block(
          closing(charts[0])[k].title,
          expand(
            named((c) => closing(c, true)[k].text),
            k === 1 ? convention : '',
          ),
          note((c) => closing(c)[k].note),
        ),
      ),
    ],
    start,
    'theo tuổi mụ của từng người',
    count,
  );
  pairYears(pages, windows, start);
  pages[2][1][0].text += '\n\n' + pairNotes.map((x) => x.title + '\n\n' + x.text).join('\n\n');
  pages[2][2] = family
    ? 'Tương hợp, xung khắc giữa các thành viên. Chi năm sinh chỉ là một lớp tham khảo.'
    : 'Hai lá số đặt cạnh nhau. Vị trí Mệnh được đối chiếu theo địa chi, giữ nguyên các sao của mỗi người.';
  const schools = charts.map((c, i) => {
    const text = schoolNote(c, c.yearStem);
    return text ? labels[i] + ' · ' + text : '';
  });
  pages[2][2] = expand(
    pages[2][2],
    ...schools,
    'Trong phần đối chiếu từng cặp, lời giải của cùng một người về cùng đại vận hay cùng năm được ghi đầy đủ ở lần đầu.',
  );
  if (family)
    pages[0][2] =
      'Các nhóm dưới đây xét chính tinh tọa thủ hoặc chiếu từ đối cung nếu cung đang đọc vô chính diệu. Căn cứ riêng của từng thành viên ghi sau mỗi mục.';
  pages[3][1].forEach((row, i) => {
    row.text +=
      '\n\n' +
      expand(...charts.map((c, j) => 'Tiểu hạn từng năm · ' + labels[j] + '\n' + chronicle(c, ds[j][i])));
  });
  pages[3][2] =
    'Sau tên cung tiểu hạn là sao hóa trùng cung ấy hoặc vị trí Lộc và Kỵ của năm. Mốc cuối không dùng để suy tuổi thọ. Mỗi người khởi vận ở tuổi riêng. Cùng thứ tự đại vận có thể thuộc các năm khác nhau.';
  connectMonths(pages, charts, labels, start, months);
  if (pages[6][1].length === 13) pages[6][0] = "Mười ba tháng âm lịch, từng tháng";
  pages[6][2] = monthIntro(start, months);
  return everyday(pages, charts, labels, family, start, months, introOrder, colors);
}
export function reader(root, name, subtitle, pages, node, index = 0) {
  const top = node('div', undefined, 'book-head'),
    toc = node('div', undefined, 'toc'),
    appendix = node('div', undefined, 'appendix'),
    article = node('article'),
    steps = node('div', undefined, 'steps');
  const plainSubtitle = subtitle.split(/  ·  |   \/   /).map(x=>x.split(' · Mệnh ')[0]).filter(x=>! /^(Mệnh |Can |An sao |.* cục$)/i.test(x)).join(' · ');
  top.append(node('p', 'Thiên Thư · ' + name, 'eyebrow'), node('h2', name), node('p', pages.plain ? plainSubtitle : subtitle));
  const actions = node('div', undefined, 'book-actions');
  const print = node('button', 'In hoặc lưu PDF · A5', 'secondary');
  print.type = 'button';
  const contents = node('button', 'Xem mục lục ↓', 'secondary');
  contents.type = 'button';
  contents.onclick = () => toc.firstChild.focus();
  actions.append(contents);
  const guideIndex = pages.findIndex(([title]) => title === 'Bảy bước tự đọc lá số');
  if (guideIndex !== -1) {
    const study = node('button', 'Đọc theo 7 bước', 'secondary');
    study.type = 'button';
    study.onclick = () => open(guideIndex);
    actions.append(study);
  }
  if (pages.plain) {
    const easy = node('button', 'In sách dễ đọc · A5', 'plain-print');
    easy.type = 'button';
    easy.onclick = () => printVolume(true);
    actions.append(easy);
    print.textContent = 'In bản tra cứu · A5';
  }
  actions.append(print);
  top.append(actions, node('small', 'In toàn sách trên thiết bị. Bản in có thông tin riêng tư.', 'hint'));
  const label = (i) => (i >= 8 ? 'Phụ lục' : i ? 'Phần ' + i : 'Mở đầu');
  function write(container, i, paper = false, plain = !paper) {
    const simple = plain && pages.plain?.parts[i];
    container.replaceChildren(node('small', label(i), 'rubric'), node('h3', pages[i][0]));
    if (simple) container.append(node("p", pages.plain.leads[i], "book-lead"));
    else if (pages[i][2]) container.append(...pages[i][2].split('\n\n').map((t) => node('p', t, 'book-lead')));
    for (const [n, original] of pages[i][1].entries()) {
      const part = simple ? simple[n] : original;
      const section = node('section', undefined, 'passage');
      const heading = node('h4', (i === 0 ? String(n + 1).padStart(2, '0') + ' · ' : '') + part.title);
      section.append(heading, ...part.text.split('\n\n').map((t) => node('p', t)));
      if (part.note) section.append(node('p', 'Căn cứ · ' + part.note, 'hint'));
      if (simple && !paper) {
        const more = node('details');
        more.append(node('summary', 'Xem căn cứ và lời luận chi tiết'), node('strong', original.title),
          ...original.text.split('\n\n').map(t=>node('p', t)));
        if (original.note) more.append(node('p', original.note, 'hint'));
        section.append(more);
      }
      if (original.jump) {
        const [ch, partIndex] = original.jump;
        const dest = (simple && pages.plain.parts[ch] || pages[ch][1])[partIndex];
        const link = node(
          paper ? 'small' : 'button',
          label(ch) + ' · ' + dest.title + (paper ? '' : ' →'),
          'crossref',
        );
        if (!paper) link.onclick = () => open(ch, true, partIndex);
        section.append(link);
      }
      if (simple && part.paths?.length) {
        const nav = node('div', undefined, 'book-paths');
        for (const { ch, n: target, names } of part.paths) {
          const title = pages.plain.parts[ch][target].title;
          const who = names.length ? names.join(', ') + ' · ' : '';
          const link = node(paper ? 'small' : 'button',
            label(ch) + ' · ' + who + title + (paper ? '' : ' →'), 'crossref');
          link.dataset.chapter = ch;
          link.dataset.row = target;
          if (!paper) link.onclick = () => open(ch, true, target);
          nav.append(link);
        }
        section.append(nav);
      }
      container.append(section);
    }
    if (!paper) container.append(node('p', source + '.', 'hint'));
  }
  print.onclick = () => printVolume(false);
  function printVolume(plain) {
    const volume = node('div', undefined, 'volume');
    const cover = node('section', undefined, 'cover');
    cover.append(
      node('small', 'Z I V Y R A    /    T H I Ê N   T H Ư'),
      node('h1', name),
      node('p', plain ? plainSubtitle : subtitle),
      node('p', plain ? 'Bản dễ đọc · Các ví dụ để tham khảo, không phải lời tiên đoán.' : source, 'hint'),
    );
    const index = node('ol');
    for (const [i, [name]] of pages.slice(0, 8).entries())
      index.append(node('li', label(i) + '   ·   ' + name));
    cover.append(index);
    volume.append(cover);
    for (let i = 0; i < (plain ? 8 : pages.length); i++) {
      const chapter = node('article');
      write(chapter, i, true, plain);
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
      b.onclick = () => (idx === null ? toc.firstChild.focus() : open(idx));
      steps.append(b);
    }
    for (const [j, b] of [...toc.children, ...appendix.children].entries()) {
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
    (i < 8 ? toc : appendix).append(b);
  });
  article.tabIndex = -1;
  root.replaceChildren(top, article, steps, node('p', 'Mục lục', 'rubric'), toc);
  if (appendix.children.length) root.append(node('p', 'Phụ lục', 'rubric'), appendix);
  root.openPart = open;
  open(index < pages.length ? index : 0, false);
}
