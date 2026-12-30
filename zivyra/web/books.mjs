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
  weighing,
  palace,
  expand,
  valid,
  heading,
  bond,
  money,
} from './essays.mjs';
export { house, majors, highlights } from './reading.mjs';
const source = 'Lời bàn của ZIVYRA · Bản thử R38 · Tham khảo văn hóa, chưa qua thẩm định trường phái';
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
function annualPage(c, a) {
  const p = c.palaces[a.minor],
    d = c.palaces[a.decade],
    f = overlay(c, a.stem),
    l = c.palaces[f[0].branch],
    k = c.palaces[f[3].branch];
  const hit = f.find((x) => x.branch === p.branch);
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
    : 'Tiểu hạn ở ' + title(p) + '. Việc cụ thể nằm ở chỗ ' + action(c, p) + '.';
  const child = a.age < 16;
  return block(
    heading(a) + ' · ' + subjects[ids.indexOf(p.id)],
    expand(
      bridge,
      detail,
      child
        ? 'Ở tuổi này, người lớn giữ vai trò chính. Chỗ nên nâng đỡ là khả năng ' +
            how(c, l) +
            '. Khi trẻ có khuynh hướng ' +
            risk(c, k) +
            ', gia đình nên cùng trẻ làm thử một việc nhỏ trước khi giao hẳn.'
        : f[0].text + ', thuận cho việc ' + action(c, l) + '. ' + f[3].text + ', vì thế ' + caution(k) + '.',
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
const themeAges = [
  'Nền tính tình hình thành qua cách người lớn khen, phạt và giao việc.',
  'Lúc rời nếp học quen thuộc, việc chọn người dẫn dắt có ảnh hưởng dài hơn một lần thi cử.',
  'Bước tự lập đòi hỏi cân đối giữa đường nghề và những ràng buộc mới trong đời sống riêng.',
  'Một sở trường đã thành nghề cũng có thể thành gánh nặng khi ai cũng trông vào mình.',
  'Đây là chặng phải tính cùng lúc việc mưu sinh, trách nhiệm với cha mẹ và phần dành cho mình.',
  'Kinh nghiệm tích lũy có giá trị nhất ở chỗ giúp người khác tự đứng được.',
  'Nếp sống bền phụ thuộc nhiều vào việc giữ được quyền tự quyết trong những việc thường ngày.',
  'Điều để lại cho con cháu gồm cả cách gia đình phân xử khi có bất đồng.',
  'Về cuối các chặng được xét, sự gần gũi với người thân đáng quý hơn việc phải lo thay mọi người.',
];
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
      themeAges[i],
      'Đại vận đi qua ' +
        title(p) +
        '. ' +
        (i === 0
          ? 'Mầm sở trường là khả năng ' + how(c, p) + '. Khi bị ép quá sức, trẻ dễ ' + risk(c, p) + '.'
          : mainPoint(c, p)),
      'Theo can ' +
        can[p.stem] +
        ' của đại vận, ' +
        f[0].text +
        '. Thuận nhất là biết ' +
        action(c, l) +
        '. ' +
        f[3].text +
        ', bởi vậy ' +
        caution(k) +
        '.',
      turns
        .map(
          (a) =>
            heading(a) +
            '. Tiểu hạn trở về ' +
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
function monthsAt(year, months) {
  if (!year) return [];
  if (months?.length) return months;
  return sequence(12, (i) => ({ year, month: i + 1, leapMonth: false }));
}
const monthIntro = (months) =>
  (months?.length
    ? 'Tính từ tháng âm kế tiếp ngày lập sách. Tháng nhuận xét cùng số tháng với tháng chính.'
    : 'Năm xem riêng dùng mười hai tháng chính từ tháng Giêng, không tính tháng nhuận.') +
  ' Phép thử khởi tháng Giêng từ tiểu hạn, đếm nghịch theo tháng sinh rồi thuận theo giờ sinh. Mỗi tháng tiến một cung. Đây là cách tham khảo, chưa thẩm định.';
function monthEntry(c, date) {
  const age = ageAt(c, date.year);
  if (!valid(age)) return block('Ngoài phạm vi', 'Chỉ luận tuổi mụ từ 1 đến 120.');
  const a = period(c, age),
    seat = (a.minor - c.normalized.effective.month + c.normalized.branch + date.month + 24) % 12,
    p = c.palaces[seat];
  const mark = overlay(c, a.stem).filter((x) => x.branch === seat);
  return block(
    vn(p.id),
    expand(
      'Trọng tâm là ' + priority(p) + '. ' + actionSentence(c, p),
      mark
        .map(
          (x) =>
            x.text +
            ', ' +
            {
              Lộc: 'thuận để nối lại việc đang có kết quả',
              Khoa: 'nên dựa vào chuyên môn và chứng cứ rõ ràng',
              Quyền: 'cần chủ động đứng ra sắp xếp',
              Kỵ: caution(p),
            }[x.label] +
            '.',
        )
        .join(' '),
    ),
    proof(p) +
      ' · Tiểu hạn ' +
      chi[a.minor] +
      ' · Giờ ' +
      chi[c.normalized.branch] +
      ' · Tháng an sao ' +
      c.normalized.effective.month,
  );
}
function actionSentence(c, p) {
  return 'Nên ' + action(c, p) + '. Nếu việc chưa thuận, ' + caution(p) + '.';
}
const monthTitle = (d) => 'Tháng ' + d.month + (d.leapMonth ? ' nhuận' : '') + ' âm lịch năm ' + d.year;
const colors = {
  Kim: 'trắng, xám bạc · Tây và Tây Bắc',
  Thủy: 'đen, xanh nước biển · Bắc',
  Mộc: 'xanh lá · Đông và Đông Nam',
  Hỏa: 'đỏ, tím · Nam',
  Thổ: 'vàng đất, nâu · Đông Bắc và Tây Nam',
};
function closing(c) {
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
        '. Đây là đối ứng dân gian, không đủ để quyết định hôn nhân, hướng nhà hay chuyện hợp tác.',
      'Chi năm sinh ' + chi[age] + ' · Nạp âm ' + c.natalElement,
    ),
    block(
      'Hậu vận',
      'Thân cư ' +
        vn(s.id) +
        '. Càng về sau, việc ' +
        action(c, s) +
        ' càng đáng để tâm. ' +
        mainPoint(c, f) +
        ' Khi lui khỏi phần việc từng gắn bó, nên tránh khuynh hướng ' +
        risk(c, s) +
        '. Phần có thể truyền lại cho người sau chính là kinh nghiệm ' +
        how(c, f) +
        '.',
      proof(s) + ' · ' + proof(f),
    ),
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
      introOrder.map((i) => block(subjects[i], mainPoint(c, ordered[i]), evidence(c, ordered[i]), [2, i])),
      [
        block(
          'Tâm tính thuở nhỏ',
          'Từ nhỏ, nét dễ nhận ra là khả năng ' +
            how(c, m) +
            '. Khi bị ép làm theo ý người khác, tính ấy có thể chuyển thành khuynh hướng ' +
            risk(c, m) +
            '. ' +
            weighing(c, m),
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
            action(c, ds[1]) +
            '.',
          proof(f) + ' · ' + proof(ds[1]),
        ),
      ],
      ordered.map((p, i) =>
        block(
          title(p),
          expand(
            palace(c, p),
            ...['Cát tinh', 'Sát tinh · Hung tinh', 'Phụ tinh khác', 'Vòng Tràng Sinh'].map((label) => {
              const group = p.stars.filter((s) => category(s) === label);
              return group.length ? label + ' · ' + group.map(starName).join(', ') + '.' : '';
            }),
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
      annualSpan([c], y && y - 3, 3, (_, ages) => annualPage(c, period(c, ages[0]))),
      annualSpan([c], y, 11, (_, ages) => annualPage(c, period(c, ages[0]))),
      monthsAt(y, months).map((date) => {
        const item = monthEntry(c, date);
        return { ...item, title: monthTitle(date) + ' · ' + item.title };
      }),
      closing(c),
    ],
    y,
    'từ ' + ds[0].decade[0] + ' đến ' + ds.at(-1).decade[1] + ' tuổi',
  );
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
  pages[6][2] = y ? monthIntro(months) : 'Chọn tuổi mụ hợp lệ để xem tháng.';
  pages.push(['Bảy bước tự đọc lá số', guide(c, age)]);
  return pages;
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
    return 'Hai chi năm sinh không thuộc cặp trực xung, lục hợp hay hai chi khác nhau trong cùng tam hợp. Mức thuận nghịch nên xét từ cách hai người hành xử.';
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
          '. Khi cùng lo việc này, ' +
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
      '. Đặt hai bàn số cạnh nhau, điểm tiếp xúc là ' +
      priority(p) +
      '. Với ' +
      labels[v] +
      ', điều cần được tôn trọng là cách ' +
      action(c, p) +
      '.';
    return block(
      labels[i] + ' và ' + labels[j],
      expand(read(i, j, ab, b), read(j, i, ba, a), relation(a, b)),
      labels[i] + ' · ' + proof(ma) + ' / ' + labels[j] + ' · ' + proof(mb),
    );
  });
  const ds = charts.map(stages);
  // Revisit only the changes when a ten-year stem returns. Keep the full source positions in the notes.
  const covered = new Set();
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
          f[3].text + ' đúng cung tiểu hạn. Trước khi tính chuyện ' + action(c, l) + ', ' + caution(k) + '.';
      else if (p === l)
        text = f[0].text + ' trùng tiểu hạn. Có thể chủ động ' + action(c, p) + ', song ' + caution(k) + '.';
      else if (y >= start + 7)
        text =
          'Cùng can với năm ' +
          (y - 10) +
          ', Lộc và Kỵ trở lại ' +
          vn(l.id) +
          ' và ' +
          vn(k.id) +
          '. Lần này tiểu hạn đặt trọng tâm vào việc ' +
          action(c, p) +
          '.';
      else
        text =
          'Lộc ở ' +
          vn(l.id) +
          ' giúp ' +
          action(c, l) +
          '. Kỵ tại ' +
          vn(k.id) +
          ' nhắc rằng trong lúc ' +
          action(c, p) +
          ', ' +
          caution(k) +
          '.';
      if (change) text = change + text[0].toLowerCase() + text.slice(1);
      return { text: lead + text, note: annualNote(c, a), l, k, p };
    });
    const directions = pairs
      .flatMap(([a, b]) => [
        [a, b],
        [b, a],
      ])
      .filter(([i, j]) => ages[i] >= 18 && rows[i].p && rows[j].p);
    const match = directions.find(([i, j]) => rows[i].l.id === rows[j].k.id);
    const overlap = directions.find(([i, j]) => rows[i].p.id === rows[j].p.id);
    let theme = '';
    if (match) {
      const [i, j] = match;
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
        action(charts[j], rows[j].p) +
        '.';
    } else if (overlap) {
      const [i, j] = overlap;
      theme = 'Hai tiểu hạn cùng vào ' + vn(rows[i].p.id) + '. ' + pairPoint(i, j, ids.indexOf(rows[i].p.id));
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
            action(charts[i], rows[i].p) +
            ', ' +
            labels[j] +
            ' có thể giúp bằng cách ' +
            action(charts[j], house(charts[j], key)) +
            '.';
      }
    }
    return block(
      y + ' · ' + can[(y - 4) % 10] + ' ' + chi[(y - 4) % 12],
      expand(...rows.map((x) => x.text), theme),
      note((_, i) => rows[i].note),
    );
  }
  const count = family ? 12 : 10;
  const pages = contents(
    [
      introOrder.map((k) =>
        block(
          subjects[k],
          pairPoint(...pairs[k % pairs.length], k),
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
              'Sở trường sớm bộc lộ là ' +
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
              return expand(mainPoint(c, p), weighing(c, p, true), k === 0 ? patterns(c, p) : '');
            }),
            k === 10 && !family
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
          ),
          note((c) => evidence(c, house(c, id))),
        ),
      ),
      sequence(9, (i) =>
        block(
          'Đại vận thứ ' + (i + 1),
          expand(
            themeAges[i],
            named((c, j) => {
              const p = ds[j][i],
                f = overlay(c, p.stem);
              return (
                range(c, p) +
                ' · ' +
                title(p) +
                '. Chặng này cần ' +
                action(c, p) +
                '. ' +
                f[0].text +
                ' mở ra cơ hội về ' +
                priority(c.palaces[f[0].branch]) +
                ', trong khi ' +
                f[3].text +
                ' khiến việc ' +
                priority(c.palaces[f[3].branch]) +
                ' cần được thu xếp kỹ.'
              );
            }),
          ),
          note((c, j) => proof(ds[j][i])),
        ),
      ),
      annualSpan(charts, start && start - 3, 3, groupYear),
      annualSpan(charts, start, count + 1, groupYear),
      monthsAt(start, months).map((date) => {
        const entries = charts.map((c) => monthEntry(c, date));
        return block(
          monthTitle(date),
          named((c, i) => {
            const x = entries[i],
              p = c.palaces.find((q) => vn(q.id) === x.title);
            if (!p) return x.text;
            const a = period(c, ageAt(c, date.year)),
              marks = overlay(c, a.stem).filter((m) => m.branch === p.branch);
            const shifts = marks.map((m) => m.text).join(', ');
            return (
              x.title +
              ' · ' +
              (shifts ? shifts + '. ' : '') +
              (marks.some((m) => m.label === 'Kỵ')
                ? 'Điều cần giữ trong tháng là tránh ' + risk(c, p) + '.'
                : 'Nên ' + action(c, p) + '.')
            );
          }),
          note((_, i) => entries[i].note),
        );
      }),
      [0, 1, 2].map((k) =>
        block(
          closing(charts[0])[k].title,
          named((c) => closing(c)[k].text),
          note((c) => closing(c)[k].note),
        ),
      ),
    ],
    start,
    'theo tuổi mụ của từng người',
    count,
  );
  pages[2][1][0].text += '\n\n' + pairNotes.map((x) => x.title + '\n\n' + x.text).join('\n\n');
  pages[2][2] = family
    ? 'Tương hợp, xung khắc giữa các thành viên. Chi năm sinh chỉ là một lớp tham khảo.'
    : 'Hai lá số đặt cạnh nhau. Vị trí Mệnh được đối chiếu theo địa chi, giữ nguyên các sao của mỗi người.';
  pages[3][2] = 'Mỗi người khởi vận ở tuổi riêng. Cùng thứ tự đại vận có thể thuộc các năm khác nhau.';
  pages[6][2] = monthIntro(months);
  return pages;
}
export function reader(root, name, subtitle, pages, node, index = 0) {
  const top = node('div', undefined, 'book-head'),
    toc = node('div', undefined, 'toc'),
    appendix = node('div', undefined, 'appendix'),
    article = node('article'),
    steps = node('div', undefined, 'steps');
  top.append(node('p', 'Thiên Thư · ' + name, 'eyebrow'), node('h2', name), node('p', subtitle));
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
  actions.append(print);
  top.append(actions, node('small', 'In toàn sách trên thiết bị. Bản in có thông tin riêng tư.', 'hint'));
  const label = (i) => (i >= 8 ? 'Phụ lục' : i ? 'Phần ' + i : 'Mở đầu');
  function write(container, i, paper = false) {
    container.replaceChildren(node('small', label(i), 'rubric'), node('h3', pages[i][0]));
    if (pages[i][2]) container.append(...pages[i][2].split('\n\n').map((t) => node('p', t, 'book-lead')));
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
    for (const [i, [name]] of pages.slice(0, 8).entries())
      index.append(node('li', label(i) + '   ·   ' + name));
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
