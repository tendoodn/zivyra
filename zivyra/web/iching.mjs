import { cast, symbols } from './oracle.mjs';
import { elements } from '../src/four-pillars.mjs';
import { BRANCH_VN as chi, STEM_VN as can } from './labels.mjs';

// Codes in oracle.mjs are bottom-first binary, not the Tiên Thiên ordinals.
export const trigramElement = [2, 0, 4, 3, 2, 1, 0, 3];
const early = [0, 7, 3, 5, 1, 6, 2, 4];
export function maiHoa(upper, lower, sum) {
  const hi = early[upper % 8],
    lo = early[lower % 8],
    n = (sum + 5) % 6;
  const data = cast(
    Array.from({ length: 6 }, (_, i) => {
      const yang = ((hi * 8 + lo) >> i) & 1;
      return i === n ? (yang ? 9 : 6) : yang ? 7 : 8;
    }),
  );
  const [body, use] = n < 3 ? [hi, lo] : [lo, hi];
  const delta = (trigramElement[body] - trigramElement[use] + 5) % 5;
  const relation = ['tỷ hòa', 'Dụng sinh Thể', 'Dụng khắc Thể', 'Thể khắc Dụng', 'Thể sinh Dụng'][delta];
  const label = (x) => symbols[x] + ' ' + elements[trigramElement[x]];
  return {
    ...data,
    delta,
    method:
      'Thượng ' +
      upper +
      ' · Hạ ' +
      lower +
      ' · Tổng an hào ' +
      sum +
      '. Thể ' +
      label(body) +
      ', Dụng ' +
      label(use) +
      ' · ' +
      relation +
      '.',
  };
}
export function timeFigure({ lunar, pillars }) {
  const upper = ((lunar.year - 4) % 12) + 1 + lunar.month + lunar.day;
  const lower = upper + pillars[3].branch + 1;
  return maiHoa(upper, lower, lower);
}
const stages = ['Thuần', 'Nhất thế', 'Nhị thế', 'Tam thế', 'Tứ thế', 'Ngũ thế', 'Du hồn', 'Quy hồn'];
const masks = [0, 1, 3, 7, 15, 31, 23, 16];
export function palace({ lo, hi }) {
  for (const [stage, mask] of masks.entries()) {
    const pure = (hi * 8 + lo) ^ mask;
    if (pure % 9 === 0) {
      const base = pure / 9,
        self = [6, 1, 2, 3, 4, 5, 4, 3][stage];
      return { base, stage: stages[stage], self, other: ((self + 2) % 6) + 1 };
    }
  }
}
// Each row is lower can, starting chi, upper can, starting chi, signed step.
const nap = [
  [1, 7, 9, 1, -2],
  [6, 0, 6, 6, 2],
  [4, 2, 4, 8, 2],
  [3, 5, 3, 11, -2],
  [2, 4, 2, 10, 2],
  [5, 3, 5, 9, -2],
  [7, 1, 7, 7, -2],
  [0, 0, 8, 6, 2],
];
const earthly = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
const roles = ['Huynh Đệ', 'Tử Tôn', 'Thê Tài', 'Quan Quỷ', 'Phụ Mẫu'];
const spirits = ['Thanh Long', 'Chu Tước', 'Câu Trần', 'Đằng Xà', 'Bạch Hổ', 'Huyền Vũ'];
const pair = (p) => can[p.stem] + ' ' + chi[p.branch];
const diff = (a, b) => (a - b + 5) % 5;
export function lines(data, month, day) {
  const home = palace(data.main),
    element = trigramElement[home.base];
  const empty = [10, 11].map((offset) => (day.branch - day.stem + offset) % 12);
  function assign(fig, i) {
    const r = nap[i < 3 ? fig.lo : fig.hi],
      k = i < 3 ? 0 : 2;
    const branch = (r[k + 1] + r[4] * (i % 3) + 12) % 12,
      el = earthly[branch];
    const role = roles[diff(el, element)],
      name = can[r[k]] + ' ' + chi[branch] + ' ' + elements[el];
    const season = diff(el, earthly[month.branch]);
    const state = ['Vượng', 'Tướng', 'Tử', 'Tù', 'Hưu'][season];
    const signs = [
      state,
      ['đồng hành với ngày', 'ngày sinh hào', 'ngày khắc hào', 'hào khắc ngày', 'hào sinh ngày'][
        diff(el, earthly[day.branch])
      ],
    ];
    if (empty.includes(branch)) signs.push('Tuần Không');
    if (Math.abs(branch - month.branch) === 6) signs.push('nguyệt phá');
    if (Math.abs(branch - day.branch) === 6) {
      const still = fig === data.main && !data.moving.includes(i + 1);
      signs.push(still && season < 2 ? 'ám động' : still && season > 2 ? 'nhật phá' : 'xung ngày');
    }
    return { branch, el, role, name, signs };
  }
  const visible = data.values.map((_, i) => assign(data.main, i));
  const rows = visible.map((row, i) => {
    const n = i + 1,
      moving = data.moving.includes(n);
    const hidden = assign({ hi: home.base, lo: home.base }, i);
    const change = data.next ? assign(data.next, i) : null;
    const spirit = spirits[([0, 0, 1, 1, 2, 3, 4, 4, 5, 5][day.stem] + i) % 6];
    const position = n === home.self ? 'Thế' : n === home.other ? 'Ứng' : '';
    const structure = [
      i === 1 || i === 4 ? 'đắc trung' : '',
      data.main.bits[i] === n % 2 ? 'đắc chính' : 'trái vị',
      data.main.bits[i] !== data.main.bits[(i + 3) % 6] ? 'có ứng' : '',
    ]
      .filter(Boolean)
      .join(' · ');
    const back = moving
      ? ['tỷ hòa', 'hồi đầu sinh', 'hồi đầu khắc', 'hào gốc khắc hào biến', 'hào gốc sinh hào biến'][
          diff(row.el, change.el)
        ]
      : '';
    return {
      ...row,
      n,
      moving,
      spirit,
      position,
      structure,
      change,
      back,
      hidden: visible.some((v) => v.role === hidden.role) ? null : hidden,
    };
  });
  return {
    ...home,
    rows,
    summary:
      'Cung ' +
      symbols[home.base] +
      ' (' +
      elements[element] +
      ') · ' +
      home.stage +
      ' · Thế ' +
      home.self +
      ' · Ứng ' +
      home.other +
      '. Tháng ' +
      pair(month) +
      ', ngày ' +
      pair(day) +
      '. Tuần Không tại ' +
      empty.map((x) => chi[x]).join(' và ') +
      '.',
  };
}
// Explain the placement, without adding an auspice or adjudicating multiple targets.
export function changeGuide(board) {
  const changing = board.rows.filter((r) => r.moving);
  const covered = board.rows.filter((r) => r.hidden);
  const movement = changing.length
    ? changing
        .map((r) => 'Hào ' + r.n + ' từ ' + r.name + ' biến thành ' + r.change.name + ' (' + r.back + ').')
        .join(' ')
    : 'Sáu hào đều tĩnh. Chỉ đọc các vai ở quẻ chủ và xét phục thần nếu có vai còn thiếu.';
  const hidden = covered.length
    ? 'Tra quẻ thuần ' +
      symbols[board.base] +
      ' của cung quẻ chủ. ' +
      covered
        .map(
          (r) =>
            r.hidden.role +
            ' (' +
            r.hidden.name +
            ') phục dưới hào ' +
            r.n +
            ', có ' +
            r.name +
            ' làm phi thần.',
        )
        .join(' ')
    : 'Cả năm vai đều hiện trên quẻ chủ. Không cần tìm phục thần ở quẻ thuần.';
  return [movement, hidden];
}
export function readingOrder({ moving, main }) {
  const still = [1, 2, 3, 4, 5, 6].filter((x) => !moving.includes(x));
  return [
    'Sáu hào tĩnh. Đọc lời quẻ và Đại Tượng của quẻ chủ.',
    'Đọc lời hào ' + moving[0] + ' của quẻ chủ.',
    'Đọc hai hào động ở quẻ chủ, trọng hào trên (' + moving[1] + ').',
    'Đọc lời cả hai quẻ, lấy quẻ chủ làm gốc rồi xét quẻ biến.',
    'Đọc hai hào tĩnh ở quẻ biến, trọng hào dưới (' + still[0] + ').',
    'Tra hào ' + still[0] + ' còn tĩnh ở quẻ biến.',
    main.id === 1
      ? 'Càn biến cả sáu hào, tra Dụng Cửu.'
      : main.id === 2
        ? 'Khôn biến cả sáu hào, tra Dụng Lục.'
        : 'Sáu hào cùng động, tra lời quẻ biến.',
  ][moving.length];
}
export const topics = {
  self: [
    'Chuyển đổi, quyết định',
    'Thế',
    'Khoan hỏi nên đi hay ở. Nếu đi một bước rồi phải lùi, điều gì vẫn giữ được? Hãy thử ở chỗ có đường quay về trước.',
  ],
  work: [
    'Công việc',
    'Quan Quỷ',
    'Xét việc làm, trước định rõ chức phận. Một lời mời nghe trọng mà quyền quyết định còn ở tay người khác thì nên hỏi lại phạm vi trách nhiệm.',
  ],
  money: [
    'Tài lộc, kinh doanh',
    'Thê Tài',
    'Có khách hỏi hàng chưa hẳn đã thu được tiền. Hãy tách lời hẹn, kỳ thanh toán và phần công sức bỏ ra để thấy khâu nào còn vướng.',
  ],
  love: [
    'Tình cảm · phía bên kia',
    'Ứng',
    'Giữa hai người, một lời chưa nói dễ thành điều mình tự đoán. Hãy hỏi người ấy muốn giữ điều gì, rồi lắng nghe cho hết câu.',
  ],
  wife: [
    'Tình cảm · nam hỏi vợ',
    'Thê Tài',
    'Khi bàn chuyện lâu dài, thử kể cho nhau nghe một ngày thường sau khi về chung nhà. Nếp sống nhỏ cho thấy điều cả hai cần thu xếp.',
  ],
  husband: [
    'Tình cảm · nữ hỏi chồng',
    'Quan Quỷ',
    'Lời hứa lúc thuận lòng hãy soi vào cách cùng gánh việc khi bận rộn. Nên nói rõ việc nào cần cả hai cùng đứng ra lo.',
  ],
  study: [
    'Học hành, văn thư',
    'Phụ Mẫu',
    'Hãy kiểm lại văn bản gốc, hạn nộp và điều kiện còn thiếu. Một chỗ hiểu sai đề bài dễ khiến bao công phu lạc hướng.',
  ],
  child: [
    'Con cái',
    'Tử Tôn',
    'Trước khi định việc cho con, hãy nghe con kể chỗ thấy khó. Có khi điều người lớn cần làm là lùi lại để con tự thử.',
  ],
  peer: [
    'Anh chị em, bạn bè',
    'Huynh Đệ',
    'Cùng làm một việc, tình thân giúp mở lời nhưng khó thay một lời hẹn rõ. Nên bàn trước cách chia công và chia phần.',
  ],
};
export function counsel(board, key) {
  const [title, target, advice] = topics[key];
  let focus = board.rows.filter((r) => r.position === target || r.role === target);
  const hidden = !focus.length;
  if (hidden) focus = board.rows.filter((r) => r.hidden?.role === target);
  const where = focus.map((r) => 'hào ' + r.n + ' (' + (hidden ? r.hidden.name : r.name) + ')').join(' và ');
  const facts = focus.map((r) => {
    const item = hidden ? r.hidden : r;
    const link = hidden
      ? ['đồng hành với', 'được sinh bởi', 'bị khắc bởi', 'khắc', 'sinh'][diff(item.el, r.el)]
      : '';
    return (
      'Hào ' +
      r.n +
      ' · ' +
      item.role +
      ' ' +
      item.name +
      (hidden ? ' ' + link + ' phi thần ' + r.name : '') +
      ' · ' +
      item.signs.join(', ') +
      (r.moving && !hidden ? '. Động thành ' + r.change.name + ' (' + r.back + ')' : '') +
      '.'
    );
  });
  const multiple = focus.length > 1;
  const guide = multiple
    ? 'Có ' +
      focus.length +
      ' hào cùng ứng với ' +
      target +
      (hidden ? ' ở thế phục.' : '.') +
      ' Đọc từng hào theo việc đang hỏi. Hãy đối chiếu Thế, Ứng, sức của hào theo tháng và ngày, rồi xét động biến. Chưa đủ căn cứ để chọn một hào duy nhất.'
    : hidden
      ? 'Vai cần tìm ẩn dưới hào hiện. Hãy xem điều kiện nào còn chưa lộ rõ trước khi quyết định.'
      : focus[0]?.moving
        ? 'Điểm đang xét cũng là nơi chuyển động. Hãy xét kỹ điều gì thay đổi sau khi đã nhận lời.'
        : 'Hào đang xét còn tĩnh. Hãy lần sang những hào động để tìm điều kiện bên ngoài có thể làm thay đổi việc này.';
  return {
    title,
    focus: focus.map((r) => r.n),
    headline: target + (hidden ? ' phục dưới ' : ' ở ') + where + '.',
    facts: [...facts, ...connections(board, focus, hidden, key)],
    guide:
      !multiple && !hidden && !board.rows.some((r) => r.moving)
        ? 'Quẻ tĩnh, hãy xét điều đang duy trì cục diện trước khi mong có bước ngoặt.'
        : guide,
    advice,
  };
}

// Links between the actual rows of this reading. Do not select a single winner
// among repeated roles, or infer an event from the name of a spirit.
function connections(board, focus, hidden, key) {
  const self = board.rows[board.self - 1],
    other = board.rows[board.other - 1];
  const output = [];
  const relation = (first, second) =>
    ['đồng hành với', 'sinh', 'khắc', 'chịu khắc từ', 'được sinh bởi'][diff(second.el, first.el)];
  const love = ['love', 'wife', 'husband'].includes(key);
  if (love) {
    output.push(
      'Hào Ứng ' +
        other.name +
        ' ' +
        relation(other, self) +
        ' hào Thế ' +
        self.name +
        '. ' +
        [
          'Hai bên có thể dễ tìm tiếng nói chung, nhưng cũng dễ giữ cùng một thói quen chưa ổn.',
          'Theo tượng Ứng sinh Thế, hãy nhớ một việc cụ thể người ấy đã làm để đỡ đần mình. Đó là chỗ có thể bắt đầu câu chuyện.',
          'Có điều từ phía người kia khiến mình khó tự quyết. Nên nói rõ giới hạn nào cần được tôn trọng.',
          'Khi mình muốn thu xếp mọi chuyện cho nhanh, hãy chừa cho người kia một khoảng để tự chọn.',
          'Thế sinh Ứng gợi phần mình đang vun vào mối quan hệ. Hãy hỏi xem đó có đúng là điều người ấy cần.',
        ][diff(self.el, other.el)],
    );
  }
  for (const r of focus) {
    const target = hidden ? r.hidden : r;
    if (!hidden && r.position)
      output.push(
        'Dụng Thần ở hào ' +
          r.n +
          ' trùng ' +
          r.position +
          '. ' +
          (r === self
            ? 'Hãy xét trước phần mình có thể chủ động.'
            : 'Điều cần làm sáng tỏ nằm ở câu trả lời hoặc điều kiện của phía đối diện.'),
      );
    else if (!love || hidden)
      output.push(
        'Thế ' +
          self.name +
          ' ' +
          relation(self, target) +
          ' ' +
          target.name +
          ' tại hào ' +
          r.n +
          '. ' +
          [
            'Hai bên cùng hành, nên làm rõ phần công sức và quyền quyết định của mỗi bên.',
            'Thế sinh Dụng, công sức từ mình đi ra. Nên ước lượng xem còn đủ sức theo việc đến cùng hay không.',
            'Thế khắc Dụng, dễ nghiêng về ý muốn tự xoay chuyển tình thế. Hãy nhìn kỹ giới hạn thực tế.',
            'Dụng khắc Thế, cần cân lại sức mình trước yêu cầu của sự việc.',
            'Dụng sinh Thế gợi một nguồn trợ lực. Hãy kiểm lại điều kiện để nhận được sự giúp sức ấy.',
          ][diff(target.el, self.el)],
      );
    if (target.signs.includes('Tuần Không'))
      output.push(
        'Hào ' + r.n + ' gặp Tuần Không. Phần còn treo cần có chứng cứ xác nhận, chưa thể coi là đã mất.',
      );
  }
  const moves = board.rows.filter((r) => r.moving);
  for (const r of moves) {
    const topic = [
      'người cùng làm và phần phải chia',
      'đầu ra của công sức, chỗ cần tháo gỡ',
      'nguồn lực và khoản thực nhận',
      'trách nhiệm và điều ràng buộc',
      'giấy tờ, lời cam kết và sự chuẩn thuận',
    ][roles.indexOf(r.role)];
    output.push(
      'Hào ' +
        r.n +
        ' động từ ' +
        r.role +
        ' sang ' +
        r.change.role +
        ' (' +
        r.back +
        '). Xét ' +
        topic +
        '. ' +
        (r.back === 'hồi đầu khắc'
          ? 'Điều mới có thể ràng buộc ngược việc ban đầu. Nên kiểm lại các điều khoản đã đổi trước khi chốt.'
          : r.back === 'hồi đầu sinh'
            ? 'Điều nảy sinh có thể bồi đắp việc cũ. Hãy xác nhận nguồn hỗ trợ này có bền hay chỉ nhất thời.'
            : 'Đặt điều mình dự định ban đầu cạnh điều sẽ phải lo sau đó, rồi mới tính phần được và mất.'),
    );
  }
  return output;
}
export function classicalNote(q) {
  if (q.main.id === 46 && q.next?.id === 48)
    return 'Hào năm quẻ Thăng lấy hình ảnh bước lên từng bậc. Cây đội đất mà lên, bộ rễ phải vững mới đỡ được cành cao. Đến quẻ Tỉnh, nước đã sẵn mà bình có thể vỡ ngay khi sắp kéo khỏi giếng. Việc gần thành càng nên giữ kỹ khâu bàn giao cuối cùng.';
  if (q.main.id === 53 && q.next?.id === 57)
    return 'Ở hào hai quẻ Tiệm, chim hồng đã tìm được phiến đá để đậu, có chỗ cùng ăn uống thảnh thơi. Tới Tốn, gió nối gió. Khi đã có nơi đứng vững, hãy dùng lời ôn hòa nhắc lại điều hai bên cùng nhận, để ý định đi vào việc làm.';
  return '';
}
