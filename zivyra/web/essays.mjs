import { BRANCH_VN as chi, STEM_VN as can, vn } from './labels.mjs';
import { house, majors, title, proof, block, starName } from './reading.mjs';
import { domains, principal } from '../src/editorial.mjs';
import { names } from '../src/vn-tables.mjs';
import { meaning } from '../src/knowledge.mjs';
import { period } from '../src/interpretation.mjs';
import { overlay } from './method.mjs';

export const ids = '命宫 父母 福德 田宅 官禄 仆役 迁移 疾厄 财帛 子女 夫妻 兄弟'.split(' ');
export const subjects = [
  'Tâm tính',
  'Cha mẹ',
  'Phúc đức',
  'Nhà đất',
  'Công danh',
  'Bạn bè, cộng sự',
  'Ra ngoài lập nghiệp',
  'Sức khỏe',
  'Tiền bạc',
  'Con cái',
  'Tình duyên',
  'Anh chị em',
];
export const expand = (...xs) => xs.filter(Boolean).join('\n\n');
export const valid = (a) => Number.isInteger(a) && a >= 1 && a <= 120;
const help = [
  59, 60, 61, 62, 57, 58, 27, 67, 68, 100, 101, 18, 22, 24, 29, 34, 63, 64, 65, 66, 71, 72, 75, 76, 77, 79,
  80, 81, 82, 83, 84, 85, 87, 103, 106, 109,
];
const obstacles = [
  51, 52, 53, 54, 55, 56, 36, 30, 108, 99, 37, 38, 19, 21, 17, 23, 35, 69, 70, 73, 88, 89, 90, 91, 96, 97,
  104,
];
export const category = (s) =>
  s.type === 'major'
    ? 'Chính tinh'
    : s.ref >= 39 && s.ref <= 50
      ? 'Vòng Tràng Sinh'
      : help.includes(s.ref)
        ? 'Cát tinh'
        : obstacles.includes(s.ref)
          ? 'Sát tinh · Hung tinh'
          : 'Phụ tinh khác';
export const focus = (c, p) => (majors(p).length ? majors(p) : majors(c.palaces[p.oppositeBranch]));
export const action = (c, p) =>
  focus(c, p)
    .map((s) => domains[p.id].motifs[s.ref - 1])
    .join(' và ');
const careers = [
  'điều hành, quản lý đội ngũ',
  'kiểm soát chất lượng, pháp chế',
  'chăm sóc khách hàng, dịch vụ',
  'kế toán, quản lý chi phí',
  'đào tạo, truyền thông',
  'kỹ thuật, lập kế hoạch',
  'quản trị tài sản, kho vận',
  'phân tích, thiết kế không gian',
  'kinh doanh, phát triển thị trường',
  'tư vấn, đàm phán',
  'nhân sự, điều phối',
  'giáo dục, hướng dẫn nghề',
  'quản lý hiện trường, xử lý sự cố',
  'tái cơ cấu, phát triển sản phẩm mới',
];
const income = [
  'điều phối một nhóm cùng chịu trách nhiệm về kết quả',
  'kiểm tra những điều khoản người khác dễ bỏ qua',
  'giữ khách quen nhờ chất lượng phục vụ',
  'quản được chi phí và định giá đúng công sức',
  'đứng tên và chịu trách nhiệm về chuyên môn',
  'giải quyết những bài toán kỹ thuật khó',
  'bảo quản và khai thác tài sản sẵn có',
  'tích góp từng khoản đều đặn',
  'mở rộng mối khách, tìm thêm nguồn hàng',
  'thuyết phục và tháo gỡ tranh chấp',
  'làm đầu mối giữa các bên',
  'đem kinh nghiệm nghề truyền cho người mới',
  'đảm đương việc khó có thời hạn rõ ràng',
  'sửa một cách làm đã không còn hiệu quả',
];
const love = [
  'được dự phần vào những quyết định lớn',
  'sự thủy chung và ranh giới rõ với người ngoài',
  'cảm giác được chiều chuộng khi mỏi mệt',
  'sự chu toàn qua những việc làm cụ thể',
  'được công khai trân trọng',
  'được bàn cả những điều còn dang dở',
  'một mái ấm có nề nếp',
  'được để ý đến cả điều chưa nói ra',
  'có thêm những trải nghiệm chung',
  'được nghe một lời giải thích thấu tình',
  'sự công bằng giữa hai bên nội ngoại',
  'cảm giác được nương tựa khi gặp khó',
  'quyền tự quyết trong phần việc riêng',
  'được cùng thay đổi nếp sống khi hoàn cảnh đổi thay',
];
const counsels = [
  'Khi được tin cậy, nên phân biệt phần mình làm giỏi với phần mình buộc phải đứng ra nhận. Nhận cả hai quá lâu sẽ làm người xung quanh quen dựa dẫm.',
  'Cha mẹ thường nhìn việc chọn nghề, chọn nơi ở qua sự an ổn của con. Trình bày cả cách tự xoay xở nếu việc mới không như ý sẽ khiến lời thưa chuyện có trọng lượng hơn.',
  'Trong họ, giữ được tình thân lâu nhất thường là những người biết giúp đúng sức. Một cuộc thăm nom đều đặn quý hơn một lần đứng ra gánh tất cả rồi vì mệt mà xa cách.',
  'Khi chung tiền làm nhà, quyền đứng tên, quyền ở và nghĩa vụ trả nợ cần được bàn cùng lúc. Người bỏ công chăm sóc nhà cửa cũng cần có tiếng nói khi định đoạt.',
  'Muốn tiến thêm một bậc, nên chọn việc có thể tự chịu trách nhiệm từ đầu tới cuối. Nếu chỉ được gọi tới lúc khó mà không được dự phần khi định đoạt, công sức dễ bị khuất.',
  'Người nhiệt tình lúc mở việc chưa hẳn là người theo được đến cuối. Việc nhỏ có hẹn trả kết quả sẽ cho thấy rõ ai giữ lời và ai cần được nhắc.',
  'Ra chỗ mới, điều đáng xét là ai hiểu nghề của mình và có thể giới thiệu một công việc vừa sức. Nên có một lời nhận việc rõ ràng trước khi bỏ chỗ đứng cũ.',
  'Đợt làm việc dồn dập thường lấy mất giờ ngủ trước khi người ta kịp nhận ra mình đang mệt. Nên giữ giờ ăn, giờ nghỉ đều. Nếu khó chịu kéo dài, cần đi khám.',
  'Tiền còn sau khi trả đủ nghĩa vụ mới là phần tích lũy. Khoản người khác hứa trả chưa nên dành trước cho một việc lớn trong nhà.',
  'Trẻ dễ nhớ cách người lớn xử sự khi chúng làm sai hơn cả lời dạy khi chúng làm đúng. Nên để trẻ tự sửa một việc vừa sức, người lớn nhận phần liên quan đến an toàn.',
  'Hai người dễ trách nhau nhất khi một bên coi việc mình vẫn làm là bổn phận đương nhiên của cả đôi. Bàn trước chuyện tiền chung, thời gian dành cho cha mẹ và nơi ở sẽ cho thấy mức hòa hợp rõ hơn lời hẹn.',
  'Khi cùng phụng dưỡng cha mẹ, người ở gần thường bỏ nhiều thời gian, người ở xa thường góp nhiều tiền. Tính cả công đi lại và những buổi phải nghỉ việc mới chia phần cho công bằng.',
];
export const counsel = (p) => counsels[ids.indexOf(p.id)];
const trade = [
  'Quyền quyết định đi kèm trách nhiệm về kết quả. Khó nhất là tin người khác đủ để giao việc.',
  'Chỗ khó là giữ nguyên tắc mà vẫn để người khác có đường sửa sai.',
  'Thuận ở khả năng hòa giải, dễ thiệt lúc phải từ chối một lời nhờ vả.',
  'Chỗ mạnh là rành mạch, chỗ dễ mất lòng là đem lẽ hơn thiệt vào cả việc tình nghĩa.',
  'Được người khác trông cậy cũng dễ thành người phải đứng mũi chịu sào quá lâu.',
  'Càng thấy nhiều đường giải quyết càng dễ lỡ thời cơ vì sửa đi sửa lại.',
  'Giữ được cái đã có là sở trường, nhưng khi hoàn cảnh đổi khác dễ mất nhiều thời gian mới chịu đổi theo.',
  'Sự chu đáo đi cùng nỗi lo xa. Những điều chưa nói ra rất dễ bị người bên cạnh hiểu là đã ưng thuận.',
  'Nhiều mối quen đem lại cơ hội, cũng khiến thời gian và tiền bạc bị chia cho quá nhiều nơi.',
  'Có lý lẽ là lợi thế khi bàn việc, nhưng tranh đến tận cùng dễ khiến người nghe quên mất thiện ý ban đầu.',
  'Đứng giữa giữ hòa khí có cái giá của nó. Càng nể cả hai bên càng khó nói rõ phần mình muốn giữ.',
  'Có kinh nghiệm nên dễ được hỏi ý. Khuyên quá sớm lại dễ khiến người khác cảm thấy mình bị xét đoán.',
  'Quyết nhanh có lợi lúc nguy cấp, còn việc lâu dài cần để người cùng gánh có thời gian cân nhắc.',
  'Dám bỏ nếp cũ là sở trường. Chỗ dễ hao là bỏ luôn cả phần vẫn đang có ích.',
];
export function mainPoint(c, p) {
  const stars = focus(c, p),
    refs = stars.map((s) => s.ref - 1);
  if (p.id === '官禄')
    return (
      'Nghề hợp sở trường thiên về ' +
      refs.map((i) => careers[i]).join(' hoặc ') +
      '. Con đường tiến thân nằm ở khả năng ' +
      action(c, p) +
      '.'
    );
  if (p.id === '财帛')
    return (
      'Nguồn thu có thể phát triển từ việc ' +
      refs.map((i) => income[i]).join(' và ') +
      '. Muốn giữ được của, điều cần học là ' +
      action(c, p) +
      '.'
    );
  if (p.id === '夫妻')
    return (
      'Trong tình cảm, điều được coi trọng là ' +
      refs.map((i) => love[i]).join(' và ') +
      '. Khi chung sống, hai người cần ' +
      action(c, p) +
      '.'
    );
  const stems = [
    'Khí chất nổi bật ở khả năng',
    'Trong chuyện cha mẹ và con cái, điều dễ gắn kết hai thế hệ là biết',
    'Lòng được yên hơn khi biết',
    'Muốn gây dựng cơ nghiệp bền lâu, trước hết cần',
    '',
    'Trong việc chọn người cộng tác, sở trường là',
    'Ra ngoài dễ tạo được chỗ đứng nhờ biết',
    'Nếp sinh hoạt dễ duy trì hơn khi biết',
    '',
    'Khi nuôi dạy con hoặc chỉ dẫn người trẻ, nên',
    '',
    'Để giữ tình thân giữa anh chị em, điều thiết thực nhất là',
  ];
  return stems[ids.indexOf(p.id)] + ' ' + action(c, p) + '.';
}
const first = (p, refs) => refs.map((r) => p.stars.find((s) => s.ref === r)).find(Boolean);
export function weighing(c, p, compact = false) {
  const good = first(p, help),
    bad = first(p, obstacles);
  const mods = p.stars
    .filter((s) => s.marker)
    .map(
      (s) =>
        names[s.ref] +
        ' hóa ' +
        vn(s.transformation) +
        ', ' +
        {
          94: 'mở thêm cơ hội',
          93: 'tăng phần chủ động',
          92: 'giúp gây dựng uy tín',
          95: 'khiến việc này dễ thành nỗi bận tâm',
        }[s.marker] +
        '.',
    );
  const stars = majors(p),
    absent = !stars.length,
    weak = stars.filter((s) => s.brightness === '陷'),
    bright = stars.filter((s) => ['庙', '旺', '得'].includes(s.brightness));
  const base = absent
    ? 'Cung ' +
      vn(p.id) +
      ' vô chính diệu, nên xét ' +
      focus(c, p).map(starName).join(' và ') +
      ' chiếu từ ' +
      title(c.palaces[p.oppositeBranch]) +
      '.'
    : proof(p) + '.';
  const balance = [
    bright.length
      ? bright.map(starName).join(' và ') +
        ' thuận cho việc ' +
        bright.map((s) => domains[p.id].motifs[s.ref - 1]).join(' và ') +
        '.'
      : '',
    weak.length
      ? weak.map(starName).join(' và ') +
        ' cần dè chừng khuynh hướng ' +
        weak.map((s) => principal[s.ref][1]).join(' hoặc ') +
        '.'
      : '',
  ]
    .filter(Boolean)
    .join(' ');
  if (compact) {
    const group = [
      good ? 'được ' + starName(good) + ' trợ lực' : '',
      bad ? 'gặp ' + starName(bad) + ' gây trở ngại' : '',
      p.tuan ? 'có Tuần' : '',
      p.triet ? 'có Triệt' : '',
    ].filter(Boolean);
    return [base, ...mods, group.length ? 'Cung ' + vn(p.id) + ' ' + group.join(', ') + '.' : '']
      .filter(Boolean)
      .join(' ');
  }
  return [
    base,
    balance,
    ...mods,
    good ? meaning(good.ref) : '',
    bad ? meaning(bad.ref) : '',
    p.tuan
      ? 'Tuần tại ' + vn(p.id) + ', thuận lợi thường cần thời gian mới rõ, trở lực cũng có thể dịu bớt.'
      : '',
    p.triet
      ? 'Triệt tại ' + vn(p.id) + ' chặn ngay bước đầu, nên tính đến khả năng phải đổi cách tiến hành.'
      : '',
  ]
    .filter(Boolean)
    .join(' ');
}
const configurations = [
  [
    [13, 14, 9],
    'Sát Phá Tham',
    'Có sức mở việc và thay đổi lề lối, cần người giữ phần ổn định sau khi việc mới đã vào guồng.',
  ],
  [
    [6, 8, 3, 12],
    'Cơ Nguyệt Đồng Lương',
    'Cái lợi ở sự suy xét, chăm chút và dẫn dắt người khác. Thành quả thường dày lên cùng kinh nghiệm.',
  ],
  [
    [1, 7, 4, 11],
    'Tử Phủ Vũ Tướng',
    'Năng lực tổ chức đi liền với việc giữ của và dùng người. Quyền hạn càng rõ càng dễ điều hành.',
  ],
  [[10, 5], 'Cự Nhật', 'Lời nói có sức thuyết phục khi đi cùng chứng cứ công khai.'],
  [[61, 62], 'Tả Hữu hội chiếu', 'Có lợi khi phân việc cho người cùng làm.'],
  [[57, 58], 'Xương Khúc hội chiếu', 'Học hành và diễn đạt là phương tiện gây dựng uy tín.'],
  [[59, 60], 'Khôi Việt hội chiếu', 'Gặp người đi trước chỉ đường là một lợi thế trong việc học nghề.'],
];
export function patterns(c, p) {
  const area = [p.branch, ...p.trine, p.oppositeBranch].flatMap((i) => c.palaces[i].stars);
  const result = configurations
    .filter(([refs]) => refs.every((ref) => area.some((s) => s.ref === ref)))
    .map(([refs, name, text]) => name + ' (' + refs.map((r) => names[r]).join(', ') + '). ' + text);
  if (
    p.id === '命宫' &&
    [2, 8].includes(p.branch) &&
    [1, 7].every((ref) => p.stars.some((s) => s.ref === ref))
  )
    result.unshift('Tử Phủ đồng cung. Tính tự chủ đi cùng thói quen giữ gìn cơ nghiệp.');
  if ([92, 93, 94].every((ref) => area.some((s) => s.marker === ref)))
    result.push('Tam kỳ gia hội. Lộc, Quyền và Khoa cùng hội, có cả cơ hội, quyền đảm đương và tiếng tốt.');
  return result.join(' ');
}
// Weigh only directly placed stars here. The trine and opposite are discussed separately.
const outcomes = [
  [
    'Có sức tự quyết, dễ được giao việc có quyền hạn rõ.',
    'Dễ tự gây áp lực vì muốn tự mình phân xử mọi việc.',
  ],
  [
    'Kinh nghiệm hoặc sự nâng đỡ của người lớn có ích khi chọn đường đi.',
    'Dễ có lúc khó thưa chuyện vì hai thế hệ coi trọng những điều khác nhau.',
  ],
  [
    'Dễ tìm được chỗ dựa tinh thần trong tình thân và nếp sống quen.',
    'Dễ mang nỗi lo của người thân về phần mình, nghỉ mà lòng vẫn bận.',
  ],
  [
    'Việc gây dựng nơi ở thuận hơn khi biết nhờ người có kinh nghiệm cùng xem xét.',
    'Chỗ khó nằm ở việc giữ ổn định chỗ ở, nhất là khi phải góp chung hoặc sửa sang.',
  ],
  [
    'Đường nghề có cơ sở tiến lên nhờ năng lực được người cùng làm ghi nhận.',
    'Đường nghề dễ có quãng chững lại khi công sức và quyền hạn không đi đôi với nhau.',
  ],
  [
    'Có thể nhờ người giỏi chuyên môn cùng gỡ việc khó.',
    'Dễ gặp trở ngại vì người cùng làm giữ lại thông tin hoặc mỗi bên hiểu lời hẹn một cách.',
  ],
  [
    'Ra ngoài dễ gặp người biết dùng sở trường của mình.',
    'Đổi môi trường cần thời gian gây dựng lại chữ tín và mối quen.',
  ],
  [
    'Sức bền được nâng đỡ bởi nếp sinh hoạt đều và người biết chia việc.',
    'Điều cần giữ là giờ nghỉ, nhất là khi việc nhà và việc làm cùng dồn lại.',
  ],
  [
    'Có cơ hội để dành nhờ biết giữ nguồn thu ổn định.',
    'Kiếm được tiền vẫn cần dè chừng khoản phải ứng trước hoặc chi thay người khác.',
  ],
  [
    'Việc dạy dỗ thuận hơn khi có người cùng hướng dẫn và làm gương.',
    'Dễ bất đồng với người trẻ vào lúc chúng muốn chọn đường riêng.',
  ],
  [
    'Tình cảm có chỗ bền ở sự tương trợ trong những việc thường ngày.',
    'Điều dễ gây xa cách là để một người phải đoán điều bên kia đang nghĩ.',
  ],
  [
    'Anh chị em có thể đỡ đần nhau ở những việc cần người thân tín.',
    'Tình thân dễ sứt mẻ khi công sức chăm lo gia đình được nhìn nhận không đều.',
  ],
];
export function verdict(p) {
  const good = first(p, help),
    bad = first(p, obstacles);
  const plus =
    good || p.stars.some((s) => [92, 93, 94].includes(s.marker) || ['庙', '旺', '得'].includes(s.brightness));
  const minus = bad || p.tuan || p.triet || p.stars.some((s) => s.marker === 95 || s.brightness === '陷');
  const [a, b] = outcomes[ids.indexOf(p.id)];
  return [plus ? a : '', minus ? b : ''].filter(Boolean).join(' ');
}
const connections = [
  'Tính cách biểu lộ rõ qua đường làm ăn. Quan Lộc cho thấy cách nhận việc, Tài Bạch cho thấy cách định giá công sức và Thiên Di cho thấy người ngoài nhìn nhận mình ra sao.',
  'Cách được cha mẹ dạy thường theo sang cả lúc chọn bạn và dạy con. Khi chăm nom người lớn cần tính đến sức khỏe và nhịp sống của chính mình.',
  'Lòng có yên hay không còn tùy nếp sống bên người bạn đời và môi trường bên ngoài. Quá bận giữ của dễ làm mình quên mất lý do ban đầu muốn tích góp.',
  'Nơi ở ảnh hưởng đến giờ nghỉ và khả năng chăm sóc anh em trong nhà. Việc để lại nhà cửa cho đời sau nên được nói rõ khi các bên còn đủ thời gian thu xếp.',
  'Được cất nhắc có đáng nhận hay không còn tùy tiền công có tương xứng với năng lực và thời gian dành cho người bạn đời có bị thu hẹp quá mức.',
  'Chọn bạn làm ăn cũng là chọn người để con trẻ nhìn vào và cha mẹ có thể tin cậy. Với anh em, càng thân càng cần rõ ràng chuyện công việc.',
  'Chuyển chỗ làm hoặc đi xa có lợi khi nơi mới hợp tính mình và không làm đứt quãng việc chăm sóc gia đình. Người bạn đời thường là người chịu ảnh hưởng trước tiên.',
  'Nhịp sống liên quan trực tiếp tới điều kiện chỗ ở, phần việc anh em chia nhau và thời gian chăm sóc cha mẹ. Đây là lời bàn về sinh hoạt, không dùng để chẩn đoán.',
  'Sở trường ở Mệnh chỉ thành nguồn thu khi tìm được công việc phù hợp ở Quan Lộc. Nhìn thêm Phúc Đức để thấy khoản nào đáng chi cho sự an ổn lâu dài.',
  'Lối dạy trẻ thường chịu ảnh hưởng của cha mẹ và những người gần gũi trong nhà. Điều kiện chỗ ở quyết định trẻ có bao nhiêu khoảng riêng để tập tự lập.',
  'Tình cảm có bền còn phụ thuộc cách mỗi người sống khi ra ngoài, nếp nhà đã quen và đòi hỏi của công việc. Đây là những chỗ cần bàn trước khi về chung một nhà.',
  'Tình anh em thường lộ rõ khi phải chia việc trông nhà và chăm người đau yếu. Sự giúp đỡ của bạn bè có thể giảm phần nặng cho người ở gần.',
];
export function palace(c, p) {
  const stars = focus(c, p);
  const nuance = stars.map((s) => names[s.ref] + ' · ' + trade[s.ref - 1]).join(' ');
  const cross = connections[ids.indexOf(p.id)];
  return expand(
    verdict(p),
    mainPoint(c, p),
    weighing(c, p),
    nuance,
    p.isThan
      ? 'Thân cư ' +
          vn(p.id) +
          '. Càng trưởng thành, lựa chọn về ' +
          domains[p.id].subject +
          ' càng ảnh hưởng đến cách đương số nhìn nhận chính mình.'
      : '',
    counsel(p),
    'Xét tam phương tứ chính. ' + cross,
    p.id === '命宫' ? patterns(c, p) : '',
  );
}
export const heading = (a) => a.year + ' · ' + can[a.stem] + ' ' + chi[a.branch] + ' · ' + a.age + ' tuổi mụ';
export function money(c, age) {
  if (!valid(age)) return null;
  const years = Array.from({ length: Math.min(11, 121 - age) }, (_, i) => period(c, age + i));
  const found = years
    .map((a) => ({ a, k: overlay(c, a.stem)[3] }))
    .filter(({ k }) => ['财帛', '田宅'].includes(c.palaces[k.branch].id));
  return found.find(({ a, k }) => a.minor === k.branch) || found[0] || null;
}
export function bond(c) {
  const p = house(c, '夫妻');
  return Array.from({ length: 31 }, (_, i) => period(c, 20 + i)).filter((a) => a.minor === p.branch);
}
export const themes = [
  ['Công việc, công danh', 'Nghề hợp, đường thăng tiến và người giúp, người cản.', ['官禄', '仆役']],
  ['Tiền bạc, nhà đất', 'Tiền đến bằng gì, giữ được không, nhà cửa đất đai.', ['财帛', '田宅']],
  ['Tình duyên, gia đạo', 'Vợ chồng, cha mẹ, anh em, con cái.', ['夫妻', '父母', '兄弟', '子女']],
  ['Sức khỏe, phúc đức', 'Thân thể cần giữ và sự yên ổn trong lòng.', ['疾厄', '福德']],
];
export function basic(c) {
  return themes.map(([label, sub, keys]) => [
    label,
    sub,
    keys.map((k) => {
      const p = house(c, k);
      return block(
        subjects[ids.indexOf(k)],
        [verdict(p), mainPoint(c, p), weighing(c, p)].filter(Boolean).join(' '),
        counsel(p),
      );
    }),
  ]);
}
