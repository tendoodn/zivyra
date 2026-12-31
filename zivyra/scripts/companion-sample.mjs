// Companion editions exclusively for the fixed fictional QA chart. No user inputs accepted.
import { writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { calendarDay } from '../src/almanac.mjs';
import { assessPillars, tenGod, elements } from '../src/four-pillars.mjs';
import { generateChart } from '../src/engine.mjs';
import { period } from '../src/interpretation.mjs';
import { overlay } from '../web/method.mjs';
import { STEM_VN as can, BRANCH_VN as chi, vn } from '../web/labels.mjs';
import { monthlyPosition } from '../web/period-reading.mjs';
import { house, proof } from '../web/reading.mjs';
import { action } from '../web/essays.mjs';
const dest = process.argv[2];
const date = { year: 2007, month: 2, day: 17, hour: 22 };
const c = generateChart({
  profile: 'vn',
  calendar: 'solar',
  year: 2007,
  month: 2,
  day: 17,
  clockHour: 22,
  clockMinute: 0,
  unknownTime: false,
  genderForChart: 'male',
  utcOffsetMinutes: 420,
  trueSolar: false,
  lateZi: 'next-day',
  leapPolicy: 'split',
});
const ps = calendarDay(date).pillars,
  assessment = assessPillars(ps);
const pair = (x) => can[x.stem] + ' ' + chi[x.branch];
assert.equal(ps.map(pair).join(' / '), 'Đinh Hợi / Nhâm Dần / Nhâm Ngọ / Tân Hợi');
assert.match(proof(house(c, '命宫')), /Phá Quân/);
const prose = (s) => '<p>' + s + '</p>';
const part = (h, ...text) => '<h2>' + h + '</h2>' + text.map(prose).join('');
const angle = (i) => (i * Math.PI) / 6;
const ornament =
  '<svg viewBox="0 0 300 155" fill="none" stroke="#af8547" aria-hidden="true"><circle cx="150" cy="77" r="70"/><circle cx="150" cy="77" r="54"/>' +
  chi
    .map(
      (_, i) =>
        '<circle cx="' +
        (150 + 60 * Math.cos(angle(i))) +
        '" cy="' +
        (77 + 60 * Math.sin(angle(i))) +
        '" r="' +
        (i === 11 ? 6 : 2) +
        '"/>',
    )
    .join('') +
  '<path d="M8 111 Q65 104 110 73 T195 92 T293 98 M12 126 Q120 80 160 111 T293 106 M55 114 L143 41 L180 80 L208 63 L248 102 M113 121 Q170 113 189 131 M122 135 H180"/><circle cx="175" cy="43" r="10" fill="#d5af65"/></svg>';
function volume(key, title, sub, body) {
  const s =
    '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    title +
    '</title><style>@page{size:A5;margin:16mm 14mm 18mm;@bottom-center{content:"Z I V Y R A   ·   " counter(page);font:8pt sans-serif;color:#82521f}}body{font:11pt/1.48 "Liberation Serif",serif;color:#272019;margin:auto;max-width:44rem}header{text-align:center;padding:9mm 0;break-after:page}h1,h2,h3,small{font-family:sans-serif;color:#815023}h1{font-size:23pt;line-height:1.18}h2{font-size:15pt;border-bottom:1px solid #d8c19e;padding-bottom:5px;break-after:avoid}h3{font-size:11pt;break-after:avoid}small{font-size:9pt;letter-spacing:1px}p{margin:0 0 2.8mm;orphans:2;widows:2}svg{width:87%;display:block;margin:5mm auto}section{break-before:page}table{border-collapse:collapse;width:100%;font:9pt/1.4 sans-serif}td,th{text-align:left;padding:4px;border-bottom:1px solid #ddccb2}tr{break-inside:avoid}@media screen{body{padding:5vw}section{margin:50px 0}}</style><header><small>ZIVYRA　/　THIÊN THƯ　·　R45</small><h1>' +
    title +
    '</h1>' +
    sub +
    ornament +
    '<p>Nguyễn Minh An · Hồ sơ giả lập<br>17/02/2007 · Nam · Giờ Hợi · Việt Nam</p><i>Đường xa một khúc sông đầy<br>Qua mùa nước lớn mới hay bến gần.</i></header>' +
    body +
    part(
      'Ghi chú bản đọc',
      'Bản mẫu văn hóa dùng riêng cho hồ sơ thử. Lấy 22 giờ làm mốc đại diện cho giờ Hợi, giờ dân sự UTC+7. Các chặng tuổi giúp đọc diễn biến theo hệ quy chiếu truyền thống, không dùng để suy tuổi thọ hoặc quyết định thay cho tư vấn chuyên môn.',
    ) +
    '</html>';
  writeFileSync(dest + '/' + key + '.html', s);
}
const roles = {
  'Tỷ Kiên': 'Khi cùng làm với người ngang sức, nên định phần ai có quyền quyết cuối cùng.',
  'Kiếp Tài': 'Trong việc chung, giữ rõ phần vốn và phần công của mỗi bên.',
  'Thực Thần': 'Tích lũy bằng một việc làm đều tay, giữ lại thành phẩm để tự so bước tiến.',
  'Thương Quan': 'Nếu muốn đổi cách làm, hãy thử ở phạm vi nhỏ và trình bày cả chỗ chưa đạt.',
  'Thiên Tài': 'Cơ hội ngoài dự tính chỉ đáng theo khi đã biết thời gian và chi phí có thể dành ra.',
  'Chính Tài': 'Ưu tiên nguồn thu có lịch rõ ràng, tách vốn dành cho việc khác khỏi tiền sinh hoạt.',
  'Thất Sát': 'Khi bị thúc phải quyết nhanh, cần biết ai có thể giúp kiểm lại phần rủi ro.',
  'Chính Quan': 'Danh vị đi kèm trách nhiệm. Trước một lời hứa, hãy xem mình có đủ quyền thực hiện.',
  'Thiên Ấn': 'Thử học bằng một con đường khác rồi kiểm tra điều đã hiểu bằng thực hành.',
  'Chính Ấn': 'Nên tìm người có kinh nghiệm xem lại công việc, giữ bản ghi những chỗ đã sửa.',
};
const god = (x) => tenGod(ps[2].stem, x.stem);
const annual = (y) => calendarDay({ year: y, month: 7, day: 1 }).pillars[0];
let intro = part(
  'Một người, hai cách đọc',
  'An sinh đúng mùng Một Tết Việt năm 2007, khi Lập Xuân đã qua. Cả hai phép cùng ghi Đinh Hợi. Điều ấy chỉ đúng với ngày này vì Tử Vi đổi năm ở Tết còn Bát Tự đổi năm ở Lập Xuân.',
  'Mệnh tại Thân có Phá Quân, một nét dễ thấy là muốn tự tay thử lại điều đã thành nếp. Nhật chủ Nhâm gặp can tháng cũng là Nhâm, vì thế chuyện làm cùng người ngang tài đáng được đọc kỹ. Khi được tự nghĩ cách mà vẫn phải cùng người khác chịu trách nhiệm, cả sở trường lẫn chỗ dễ va chạm đều có dịp bộc lộ.',
);
assert.equal(c.normalized.effective.year, 2007);
for (const [id, head, text, decision] of [
  [
    '官禄',
    'Học nghề và lập nghiệp',
    'Tham Lang đưa mắt nhìn ra nhiều nơi, còn Tân ở trụ giờ là Chính Ấn, gợi giá trị của người biết sửa bài cho mình. Một công việc có nhiều mối quen mà không cho An giữ lại tay nghề dễ khiến vài năm bận rộn trôi qua rất nhanh.',
    'Nên chọn nơi sau một năm có thể tự làm trọn một việc và giải thích được vì sao làm như vậy.',
  ],
  [
    '财帛',
    'Tiền kiếm được và tiền giữ lại',
    'Thất Sát ở Tài Bạch thiên về quyết nhanh. Đinh là Chính Tài của Nhâm, nhấn vào phần làm ra có thể tính trước. Hai nét này gặp nhau ở khả năng dứt khoát nhận việc nhưng cần thận trọng khi hẹn ngày có tiền.',
    'Chốt giá, ngày giao và thời điểm nhận từng khoản trước khi bỏ vốn.',
  ],
  [
    '夫妻',
    'Khi nghề nghiệp chạm vào tình duyên',
    'Phu Thê và Quan Lộc xung chiếu. Tử Vi ở cung đôi lứa coi trọng tiếng nói trong việc chung. Nhâm tháng và Nhâm ngày lại gợi hai người đều muốn tự quyết. Một cơ hội đi xa có thể làm người ở lại thấy phần mình đã bị quyết thay.',
    'Nên đưa ra cả hai phương án từ lúc còn quyền từ chối, đặc biệt với việc đổi nơi sống.',
  ],
  [
    '福德',
    'Cái được về sau',
    'Một người quen tự sửa mọi thứ dễ đem cả lối ấy vào tình thân. Đến lúc người nhà chỉ muốn được lắng nghe, sự sốt sắng tìm lời giải lại khiến họ phải tự bảo vệ lựa chọn của mình.',
    'Giữ cho nhau một khoảng được làm khác ý mình mà vẫn có thể trở về nhờ cậy.',
  ],
])
  intro += part(head, proof(house(c, id)), text, 'Lời chốt · ' + decision);
intro +=
  '<section>' +
  part(
    'Mười năm tới · 2027–2036',
    'Mỗi dòng ghép Tứ Hóa theo can năm với Thập Thần của can năm so với Nhâm. Tử Vi đổi tại Tết, Bát Tự đổi ở Lập Xuân. Các dòng dùng phần năm sau cả hai mốc. Nhãn tiến hay giữ chỉ đề nghị một việc cụ thể.',
  );
for (let y = 2027; y <= 2036; y++) {
  const a = period(c, y - 2006),
    f = overlay(c, a.stem),
    p = c.palaces[a.minor],
    role = god(annual(y));
  const word =
    f[3].branch === a.minor
      ? 'Giữ phần đã hứa'
      : f[0].branch === a.minor
        ? 'Tiến ở việc đã chuẩn bị'
        : 'Tiến từng bước, giữ đường lui';
  intro +=
    '<h3>' +
    y +
    ' · ' +
    pair(annual(y)) +
    ' · ' +
    word +
    '</h3>' +
    prose(
      'Tiểu hạn ' +
        vn(p.id) +
        '. ' +
        f[0].text +
        ', ' +
        f[3].text +
        '. Việc đáng cân nhắc là ' +
        action(c, p) +
        '.',
    ) +
    prose(role + ' · ' + roles[role]);
}
volume('Tong-luan', 'Tổng luận', 'Tử Vi và Bát Tự · Mười năm tới', intro + '</section>');
let bt = part(
  'Nhật chủ Nhâm giữa tháng Dần',
  'Nhâm là can ngày, được dùng làm mốc xét chín can còn lại trong bảng Thập Thần. Sang tháng Dần, Mộc đương mùa. Thủy sinh Mộc, nên sức của Thủy được hình dung như nước nuôi cây. Theo riêng lệnh tháng, Thủy ở thế Hưu.',
  'Nhìn thêm hai chi Hợi ở trụ năm và giờ đều có tàng Nhâm, lại có Nhâm ở can tháng và Tân Kim sinh Thủy. Vì thế chỉ một chữ Hưu chưa đủ để kết luận thân nhược. Cũng chưa thể lấy tỷ lệ Thủy lớn nhất làm căn cứ chọn dụng thần.',
);
const pillars = [
  'Gốc nhà · Đinh hiện ở trụ năm đem câu chuyện bổn phận và cách giữ của vào phần đầu đời. Trong Hợi lại có Nhâm và Giáp. Việc được tự làm rồi thấy thành quả là một cách học giá trị của công sức.',
  'Đường học · Tỷ Kiên hiện ngay trên tháng. Người ngang hàng có thể là bạn đồng hành rất tốt, cũng dễ thành người để mình tự so sánh. Cần nhìn vào sản phẩm sau mỗi lần cùng làm.',
  'Đời riêng · Chi Ngọ có Đinh và Kỷ. Khi bàn chuyện gắn bó, hai đề tài gần với đời sống là tiền dùng chung và phần trách nhiệm một người có thể nhận thay người kia.',
  'Điều để lại · Tân là Chính Ấn. Về sau, những gì học được từ một người thầy có thể thành cách An dìu dắt người mới, nhất là khi biết cho họ tự sửa lần thứ hai.',
];
ps.forEach((x, i) => {
  const row = assessment.rows[i];
  bt += part(
    ['Năm', 'Tháng', 'Ngày', 'Giờ'][i] + ' · ' + pair(x) + ' · ' + row.role,
    chi[x.branch] + ' tàng ' + row.concealed.map((t) => can[t.stem] + ' (' + t.role + ')').join(', ') + '.',
    pillars[i],
  );
});
bt += part(
  'Ngũ hành và cách tính',
  assessment.percent.map((n, i) => elements[i] + ' ' + n.toLocaleString('vi') + '%').join(' · '),
  'Mỗi can nổi có 10 điểm. Mỗi chi chia 10 điểm cho tàng can theo tỷ lệ 10, 7–3 hoặc 6–3–1 tùy số can. Tổng 80 điểm quy về 100%. Đây là trọng số minh họa, chưa tính đủ hợp hóa hay cường độ mùa.',
);
let left = Date.UTC(2007, 0, 25),
  right = Date.UTC(2007, 1, 17, 15);
function civil(ms) {
  const d = new Date(ms + 7 * 3600000);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    hour: d.getUTCHours(),
    minute: d.getUTCMinutes(),
    second: d.getUTCSeconds(),
  };
}
while (right - left > 1000) {
  const mid = Math.floor((left + right) / 2);
  if (calendarDay(civil(mid)).solarYear === 2007) right = mid;
  else left = mid;
}
const start = (Date.UTC(2007, 1, 17, 15) - right) / 86400000 / 3;
assert.ok(start > 4 && start < 5);
bt +=
  '<section>' +
  part(
    'Khởi vận và chiều nghịch',
    'Theo quy ước thử nam sinh năm âm đi nghịch, đếm từ lúc sinh về Lập Xuân 04/02/2007. Ba ngày quy một năm, tuổi khởi vận xấp xỉ ' +
      start.toFixed(2).replace('.', ',') +
      ' tuổi tính từ ngày sinh. Đây là tuổi thực ước lượng, khác tuổi mụ trong cuốn Tử Vi.',
    'Trụ tháng Nhâm Dần lùi một bước thành Tân Sửu. Mỗi chặng tính mười năm từ mốc khởi vận. Mốc dưới đây lấy năm chứa ngày chuyển vận ước tính, bởi thế năm đầu còn có phần thời gian thuộc chặng trước. Đọc can năm từ Lập Xuân.',
  );
for (let i = 0; i < 9; i++) {
  const base = 2011 + i * 10,
    x = { stem: (ps[1].stem + 9 - i) % 10, branch: (ps[1].branch + 11 - i) % 12 },
    role = god(x);
  bt += part(pair(x) + ' · ' + base + '–' + (base + 9), role + ' · ' + roles[role]);
  for (let y = base; y < base + 10; y++) {
    const sy = { stem: (y - 4) % 10, branch: (y - 4) % 12 },
      r = god(sy);
    const links = [
      'đồng hành với can vận, chủ đề của chặng càng rõ',
      'được can vận sinh, có thể đem điều đã tích lũy ra dùng',
      'chịu can vận khắc, cần kiểm lại giới hạn của lời hứa',
      'khắc can vận, dễ có hai đòi hỏi cần sắp thứ tự',
      'sinh can vận, thích hợp bồi đắp việc đang làm',
    ];
    bt += prose(
      '<b>' +
        y +
        ' · ' +
        pair(sy) +
        ' · ' +
        r +
        '</b> — ' +
        elements[sy.stem >> 1] +
        ' ' +
        links[((sy.stem >> 1) - (x.stem >> 1) + 5) % 5] +
        '.',
    );
  }
}
volume('Bat-tu', 'Bát Tự trọn đời', 'Tứ trụ · Thập Thần · Chín đại vận', bt + '</section>');
import { shiftDay, solarToVn } from '../src/calendar-vn.mjs';
assert.equal(solarToVn(date).day, 1);
const startYear = { year: 2027, month: 2, day: 6 };
const days = Array.from({ length: 354 }, (_, i) => shiftDay(startYear, i)).map((d) => ({
  ...calendarDay(d),
  d,
}));
assert.ok(days.every((d) => d.lunar.year === 2027 && !d.lunar.leapMonth));
assert.equal(solarToVn(shiftDay(startYear, 354)).year, 2028);
const flow = overlay(c, period(c, 21).stem);
let book = part(
  'An ở tuổi mụ 21',
  'Năm Đinh Mùi ở đây tính từ mùng Một Tết Việt 06/02/2027 đến hết 25/01/2028. Dòng lịch tính theo giờ Việt Nam, đổi ngày lúc 0 giờ. Tháng theo tiết khí dùng để xét Trực có thể chuyển giữa một tháng âm. Cột Trực lấy theo tháng tiết khí cuối ngày.',
  'Tiểu hạn tại ' +
    proof(c.palaces[period(c, 21).minor]) +
    '. ' +
    flow.map((x) => x.text).join(', ') +
    '. Chữ Kỵ đánh dấu việc đáng để tâm thêm, không định trước một sự cố.',
  'Mỗi bảng ghi đủ ngày âm và dương, can chi ngày, Trực và thần ngày theo tháng âm. Đây là lịch tra văn hóa. Không dùng riêng tên thần để kết luận nên cưới, ký hợp đồng hoặc trì hoãn khám chữa.',
);
const advice = [
  'Đầu xuân dễ hứa nhiều vì lòng đang rộng. Giữ một buổi trong tuần cho những việc đã hẹn từ năm trước.',
  'Sau kỳ nghỉ, nên bắt đầu bằng một việc ngắn có thể hoàn tất. Một lần giao đúng hẹn giúp lấy lại tín nhiệm nhanh hơn lời thanh minh.',
  'Khi một lời mời đến từ bạn cũ, cần nói rõ phần nào là giúp nhau và phần nào là công việc có thù lao.',
  'Giữa mùa bận, đừng để người trong nhà chỉ biết lịch của mình khi họ đã đợi quá giờ.',
  'Nếu đang học nghề, nên đem một bài từng bị sửa ra làm lại từ đầu. Chỗ nay làm được một mình mới là phần đã học chắc.',
  'Đến giữa năm, nên nhìn lại khoản nào đang phải ứng trước quá lâu. Có khi cần đổi lịch nhận tiền trước khi tìm thêm việc.',
  'Một chuyến về nhà sẽ nhẹ lòng hơn nếu đã biết trước ai có thể lo cho công việc trong thời gian vắng mặt.',
  'Với một việc đang làm chung, nên để người ít nói trình bày nỗi lo trước khi cả nhóm biểu quyết.',
  'Trước khi nhận lời gắn bó lâu dài, dành một buổi nhìn vào những việc nhỏ nhất phải làm đều mỗi ngày.',
  'Nếu cần thay người phụ trách, nên bàn giao qua một lần cùng làm, kể cả cách xử lý khi có điều bất ngờ.',
  'Cuối năm nhiều khoản chi đến gần nhau. Tách phần phải trả đúng ngày trước khi tính tiền sắm sửa.',
  'Việc còn dở nên có một lời báo và một ngày trở lại rõ ràng. Khi ấy người đợi cũng có thể yên tâm nghỉ Tết.',
];
for (let m = 1; m <= 12; m++) {
  const rows = days.filter((x) => x.lunar.month === m),
    { p, marks } = monthlyPosition(c, { year: 2027, month: m });
  assert.ok([29, 30].includes(rows.length));
  const state = marks.length ? marks.map((x) => x.text).join(', ') + '. ' : '';
  book +=
    '<section>' +
    part(
      'Tháng ' + m + ' · ' + vn(p.id),
      proof(p) + '. ' + state + 'Theo cách đếm nguyệt hạn đang thử, việc nên để tâm là ' + action(c, p) + '.',
      advice[m - 1],
    ) +
    '<table><thead><tr><th>Âm</th><th>Dương</th><th>Ngày</th><th>Trực</th><th>Thần ngày</th></tr></thead><tbody>' +
    rows
      .map(
        (x) =>
          '<tr><td>' +
          x.lunar.day +
          '</td><td>' +
          x.day +
          '/' +
          x.d.month +
          '</td><td>' +
          pair(x.pillars[2]) +
          '</td><td>' +
          x.trucName +
          '</td><td>' +
          x.lunarSpirit.name +
          '</td></tr>',
      )
      .join('') +
    '</tbody></table></section>';
}
volume('Dinh-Mui', 'Sách năm Đinh Mùi', '2027 · Mười hai tháng · 354 ngày', book);
console.log('PASS 12 months, 354 days, 90 Bát Tự years, 10 years side by side. Sample only.');
