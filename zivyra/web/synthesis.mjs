// Original editorial readings, keyed by the two real lasotuvi positions at the same seat.
// Do not use a trine, a borrowed pair from two different seats, or a secondary profile as a conjunction.
import { majors, title, starName } from './reading.mjs';
import { vn } from './labels.mjs';
import { domains } from '../src/editorial.mjs';
import { names } from '../src/vn-tables.mjs';
import { overlay, toanThu } from './method.mjs';

export const conjunctions = {
  '1,7':
    'Tử Vi muốn đứng ra định đoạt, Thiên Phủ lại quý cái đã tích cóp được. Bởi vậy, trước khi nhận một việc lớn, người có bộ này thường tính cả phần cơ nghiệp sẽ phải đem ra bảo đảm. Có thể giao quyền từng phần mà vẫn giữ được nền nếp chung.',
  '1,9':
    'Tử Vi coi trọng vị thế, Tham Lang giỏi mở rộng giao tình. Nhờ quen biết rộng mà dễ quy tụ người, song càng có tiếng càng khó từ chối những lời nhờ vả. Một lần nể tình phá lệ dễ khiến người đến sau cũng trông vào ngoại lệ ấy.',
  '1,11':
    'Tử Vi quyết việc, Thiên Tướng lo cho người chịu ảnh hưởng của quyết định ấy. Hai sao đi cùng hợp với hoàn cảnh phải dung hòa nhiều quyền lợi. Điều khó là dám bác một lời nhờ cậy của chính người thân tín.',
  '1,13':
    'Tử Vi lo đại cục, Thất Sát dám cắt bỏ điều gây trì trệ. Khi việc rối, người mang bộ sao này dễ trở thành chỗ dựa. Qua lúc cấp bách, nếu vẫn giữ hết quyền quyết định thì người từng được giúp lại khó tự đứng vững.',
  '1,14':
    'Tử Vi muốn nắm quyền sắp đặt, Phá Quân muốn thay những gì đã cũ. Hai ý ấy gặp nhau ở khả năng dựng lại trật tự sau một lần xáo trộn. Một cuộc đổi thay có lợi khi người đứng ra quyết cũng tính được cách thu xếp cho những người còn nương vào nếp cũ.',
  '2,7':
    'Liêm Trinh giữ ranh giới, Thiên Phủ giữ của. Cẩn trọng là ưu điểm khi phải trông coi phần chung. Nhưng càng sợ mang tiếng thiên vị, người giữ việc càng dễ ngại mở lời giúp một người thân đang thật sự cần.',
  '2,9':
    'Liêm Trinh coi trọng danh dự, Tham Lang dễ bị cuốn vào những cuộc gặp nhiều hứng thú. Lúc mới quen, sự nồng nhiệt có thể đi nhanh hơn lòng tin. Cứ để một lời hẹn được giữ trọn rồi hãy nhận thêm một ràng buộc.',
  '2,11':
    'Liêm Trinh muốn giữ đúng phép, Thiên Tướng còn xét tình cảnh của từng người. Bộ này hợp đứng giữa một cuộc phân xử, miễn là tiêu chuẩn dùng để bênh người thân cũng dùng được với một người xa lạ.',
  '2,13':
    'Liêm Trinh phân rõ điều chấp nhận được, Thất Sát muốn giải quyết ngay khi giới hạn ấy bị vượt qua. Cái khó là phân biệt một lần lỡ hẹn có thể bù đắp với một thói quen đã làm mất lòng tin.',
  '2,14':
    'Liêm Trinh giữ lời đã hứa, Phá Quân nhận ra có những thỏa thuận không thể giữ nguyên. Điều đáng quý là dám bàn lại khi điều kiện đổi khác, chịu phần thiệt do mình gây ra trước khi đòi người khác cùng thay đổi.',
  '3,8':
    'Thiên Đồng muốn giữ hòa khí, Thái Âm để tâm tới những điều người khác ít nói ra. Sự ân cần vì thế thường đến rất sớm, còn lời bày tỏ nỗi buồn của chính mình lại đến muộn. Đến lúc lên tiếng, chuyện nhỏ có khi đã tích lại từ lâu.',
  '3,10':
    'Thiên Đồng ngại làm người khác buồn, Cự Môn lại khó bỏ qua điều chưa thông. Một lời bằng lòng ngoài miệng có thể đi kèm nhiều điều còn cân nhắc. Nên nói phần mình còn lấn cấn ngay khi đôi bên vẫn còn cách sửa.',
  '3,12':
    'Thiên Đồng biết làm dịu nỗi khó chịu trước mắt, Thiên Lương muốn che chở lâu dài. Chỗ quý là có lòng với người yếu thế. Chỗ dễ quá tay là cứ mỗi lần người ấy gặp khó lại đứng ra giải quyết thay.',
  '4,7':
    'Vũ Khúc giỏi tính phần thu về, Thiên Phủ giỏi giữ phần đã có. Hai sao đi cùng thiên về tích lũy bằng kỷ luật. Có khi vì quá quen nhìn số tiền vơi đi trước mắt mà chần chừ với một khoản sửa chữa đáng làm từ sớm.',
  '4,9':
    'Vũ Khúc tính hiệu quả, Tham Lang nhìn thấy cơ hội từ những mối quen. Có duyên mở việc qua giao thiệp, song giá trị của một mối làm ăn chỉ rõ khi đã trừ cả thời giờ đi lại và những khoản phải ứng trước.',
  '4,11':
    'Vũ Khúc đòi hỏi rành mạch, Thiên Tướng muốn đối đãi công bằng. Khi chia quyền lợi, điểm mạnh là biết tính cả công người đứng sau. Trở ngại thường đến khi cố giữ hòa khí bằng cách tự nhận phần thiệt.',
  '4,13':
    'Vũ Khúc coi trọng kết quả, Thất Sát nhận phần khó. Khi thời gian gấp, hai tính ấy giúp quyết rất nhanh. Việc gì có thể mất nhiều năm để gây dựng lại thì càng cần một người độc lập kiểm tra trước khi quyết.',
  '4,14':
    'Vũ Khúc giữ chặt từng khoản, Phá Quân sẵn lòng bỏ tiền làm lại. Hai khuynh hướng ấy có thể khiến một người rất dè sẻn trong việc nhỏ lại mạnh tay khi tin vào một cuộc đổi đời. Nên dành sẵn phần sinh hoạt trước khi thử cách mới.',
  '5,8':
    'Thái Dương muốn nói rõ và đứng ra gánh vác, Thái Âm thường thu xếp kín đáo từ trước. Một việc thành nhờ cả hai phần, nhưng người xuất hiện sau cùng thường được nhớ tới nhiều hơn. Ghi nhận đúng công người chuẩn bị là điều giữ được lòng nhau.',
  '5,10':
    'Thái Dương muốn việc được sáng tỏ, Cự Môn có tài tìm ra chỗ chưa hợp lý. Lời phân tích dễ thuyết phục khi có chứng cứ. Nếu nêu lỗi quá thẳng trước đông người, người nghe lại bận giữ thể diện hơn là sửa sai.',
  '5,12':
    'Thái Dương sẵn lòng đứng ra, Thiên Lương bênh vực người cần được bảo vệ. Uy tín thường đến từ những lần dám nhận trách nhiệm. Cần nghe đủ hai phía trước khi đem uy tín ấy ra bảo đảm cho một lời kể.',
  '6,8':
    'Thiên Cơ dự liệu nhiều đường, Thái Âm nhớ từng chi tiết. Nhờ vậy có thể nhận ra từ sớm điều bất tiện mà người khác chưa thấy. Khi mọi phương án đều có chỗ chưa vừa ý, nên tách việc có thể sửa sau khỏi việc chỉ được quyết một lần.',
  '6,10':
    'Thiên Cơ tìm đường giải quyết, Cự Môn thử lại từng lý lẽ. Tài nhìn ra sơ hở có ích trước khi cam kết. Khi đôi bên đã hiểu nhau, tiếp tục truy đến cùng một câu chữ lại dễ biến sự cẩn trọng thành cảm giác bị chất vấn.',
  '6,12':
    'Thiên Cơ nghĩ cách tháo gỡ, Thiên Lương cân nhắc hậu quả lâu dài cho người khác. Càng từng trải càng có thể chỉ cho người sau một đường đi ngắn hơn. Điều phải giữ là để họ còn quyền chọn một lối khác.',
};
const axes = {
  命宫: ['ra ngoài gặp việc trái dự tính', 'cách tự quyết trong lòng', 'cách ứng xử trước người lạ'],
  父母: [
    'người lớn cần được chăm nom',
    'điều muốn làm để báo đáp',
    'sức mình có thể duy trì qua nhiều tháng',
  ],
  福德: ['trong họ có việc cần góp sức', 'nghĩa tình muốn giữ', 'số tiền thực sự có thể dành ra'],
  田宅: ['tính chuyện đổi nơi ở', 'ý định giữ gìn cơ nghiệp', 'nhu cầu sinh hoạt của thế hệ sau'],
  官禄: ['có cơ hội nhận chức vụ mới', 'phần trách nhiệm ở chỗ làm', 'thời gian còn lại bên người bạn đời'],
  仆役: ['mời người quen cùng cộng tác', 'cách đối đãi với người ngoài', 'lòng tin dành cho người thân cận'],
  迁移: [
    'bước vào một môi trường mới',
    'cách gây dựng quan hệ bên ngoài',
    'điều bản thân có thể theo đuổi lâu dài',
  ],
  疾厄: ['việc nhà nối tiếp nhau', 'nhịp nghỉ ngơi của mình', 'trách nhiệm với cha mẹ'],
  财帛: [
    'chia khoản thu nhập đầu tiên sau một đợt làm ăn',
    'phần cần để dành',
    'điều đáng chi để lòng được yên',
  ],
  子女: ['con cái muốn có khoảng riêng', 'cách trao quyền tự lập', 'điều kiện chỗ ở của cả nhà'],
  夫妻: ['một người phải đổi giờ làm', 'nhu cầu gần gũi của hai người', 'đòi hỏi của đường nghề'],
  兄弟: ['anh em định đứng chung một việc', 'nghĩa thân thuộc', 'cách phân công như những người cùng làm'],
};
const markSense = {
  94: 'cơ hội được bồi đắp',
  93: 'quyền đứng ra quyết',
  92: 'sự ghi nhận qua học vấn và uy tín',
  95: 'điều dễ vướng lòng',
};
export function jointReading(c, p) {
  const source = majors(p).length ? p : c.palaces[p.oppositeBranch];
  const stars = majors(source).sort((a, b) => a.ref - b.ref);
  if (stars.length !== 2) return '';
  const pair = stars.map((s) => s.ref).join(',');
  if (!conjunctions[pair]) return '';
  const where =
    p === source
      ? 'đồng cung tại ' + title(p)
      : 'cùng chiếu từ ' + title(source) + ' về ' + vn(p.id) + ' vô chính diệu';
  const lead = stars.map(starName).join(' và ') + ' ' + where + '. ';
  if (p !== source) {
    const [occasion, left, right] = axes[p.id];
    return (
      lead +
      'Khi ' +
      occasion +
      ', phải xét cả ' +
      left +
      ' lẫn ' +
      right +
      '. Ảnh hưởng của hai sao này bộc lộ qua ' +
      domains[source.id].subject +
      '.'
    );
  }
  return lead + conjunctions[pair];
}
// Each trine is seen from three seats. Explain the decision at the focal seat once.
const trineContext = {
  命宫: 'Muốn hiểu tính tự chủ, hãy nhìn lúc một người được trả công cao hơn để làm điều trái sở trường. Cách chọn nghề và cách tiêu đồng tiền đầu tiên thường nói rõ giới hạn người ấy tự đặt cho mình.',
  父母: 'Cách mình nhận sự giúp đỡ của bề trên dễ trở thành cách mình đối đãi với người đi sau. Một lời giới thiệu quý nhất khi người được giới thiệu còn có dịp tự chứng tỏ khả năng.',
  福德: 'Nếu một cuộc gặp ở quê khiến cả hai phải bỏ dở công việc, nên bàn từ đầu chuyến nào cần đi cùng và chuyến nào có thể thay mặt nhau. Giữ nghĩa với họ hàng cũng cần giữ sự thuận lòng ở nhà.',
  田宅: 'Khi nhiều anh chị em cùng chăm một người thân, chỗ ở thuận tiện có khi quý hơn một căn nhà rộng. Hãy tính cả quãng đường người đến thay ca phải đi vào buổi tối.',
  官禄: 'Một chức danh chỉ thực sự có ích khi người nhận đủ quyền làm việc và đủ nguồn lực để chịu trách nhiệm. Cần biết rõ khoản nào được tự quyết trước khi đứng tên nhận một việc lớn.',
  仆役: 'Ở giữa người có kinh nghiệm và người mới học, bạn bè dễ thành người đứng ra bảo chứng. Nên nói rõ mình biết tận mắt phần việc nào của người được giới thiệu.',
  迁移: 'Đi xa có thể giúp một người được làm đúng nghề, nhưng cũng đổi hẳn nếp sống của hai người. Một lần về nhà đều đặn có ý nghĩa hơn lời hẹn sẽ bù đắp khi hết bận.',
  疾厄: 'Trong một nhà, người ở gần thường là người được gọi đầu tiên lúc có việc. Chia trước lượt trực và chỗ nghỉ giúp việc chăm nom kéo dài mà người ở gần vẫn có buổi dành cho mình.',
  财帛: 'Khi tính công một việc làm thêm, nên cộng cả giờ tìm khách, sửa việc và đòi tiền. Biết nghề nào nuôi được mình lâu dài phải nhìn cả phần công ít ai thấy ấy.',
  子女: 'Khi con muốn theo một nghề lạ với gia đình, người quen đang làm nghề ấy có thể giúp bằng một buổi cho con theo việc. Để con tự kể lại phần khó thường có ích hơn một lời khuyên chọn nghề.',
  夫妻: 'Hai người có thể quý gia đình như nhau mà một người muốn về quê mỗi tuần, người kia lại mong có ngày nghỉ ở nhà. Thỏa thuận một lịch đi về thử trong một tháng giúp nhận ra bên nào đang phải nhường nhiều hơn.',
  兄弟: 'Chia đều tiền sửa nhà chưa hẳn đã chia đều phần lo. Người ở gần còn phải gặp thợ, trông nom và thu dọn. Nên kể phần công ấy vào lúc anh chị em cùng tính toán.',
};

// Read the three actual seats that illuminate a palace. A star in the opposite seat stays there.
export function axisReading(c, p) {
  const op = c.palaces[p.oppositeBranch],
    trines = p.trine.map((i) => c.palaces[i]);
  const [scene, left, right] = axes[p.id];
  const angle = majors(p).length ? 'Khi ' + scene + ', cần cân nhắc cả ' + left + ' lẫn ' + right + '. ' : '';
  const opposed = majors(op).length
    ? 'Ở thế xung chiếu, ' +
      majors(op).map(starName).join(' và ') +
      ' tại ' +
      vn(op.id) +
      ' làm nổi bật ' +
      right +
      '.'
    : 'Cung ' +
      vn(op.id) +
      ' đối diện vô chính diệu. Cần nhìn thêm hai cung tam hợp trước khi xét ' +
      right +
      '.';
  const actual = trines.flatMap((q) => q.stars.filter((s) => s.marker).map((s) => ({ q, s })));
  const detail = actual
    .map(
      ({ q, s }) =>
        names[s.ref] +
        ' hóa ' +
        vn(s.transformation) +
        ' ở ' +
        vn(q.id) +
        ' cho thấy ' +
        markSense[s.marker] +
        ' khi xét ' +
        vn(p.id) +
        '.',
    )
    .join(' ');
  const clue = trines.map((q) => {
    const strong = majors(q);
    return strong.length
      ? vn(q.id) +
          ' có ' +
          strong.map((s) => names[s.ref]).join(' và ') +
          ', coi trọng việc ' +
          strong.map((s) => domains[q.id].motifs[s.ref - 1]).join(' và ')
      : vn(q.id) + ' vô chính diệu, cần xét thêm ' + vn(c.palaces[q.oppositeBranch].id);
  });
  return [angle + opposed, 'Hai cung tam hợp của ' + vn(p.id) + ' cùng góp phần giải thích việc này. ' + clue.join(', còn ') + '.', trineContext[p.id], detail].filter(Boolean).join(' ');
}

// Use the alternative host table only to disclose differences, never to assign another star.
export function schoolNote(c, stem) {
  if (stem !== 6 && stem !== 8) return '';
  const primary = overlay(c, stem),
    alt = overlay(c, stem, toanThu);
  const diff = primary
    .map((m, i) =>
      m.ref === alt[i].ref
        ? ''
        : m.label +
          ' · ' +
          names[m.ref] +
          ' tại ' +
          vn(c.palaces[m.branch].id) +
          ' (bảng đang an), ' +
          names[alt[i].ref] +
          ' tại ' +
          vn(c.palaces[alt[i].branch].id) +
          ' (bảng Toàn Thư đối chiếu)',
    )
    .filter(Boolean);
  return diff.length
    ? 'Khác biệt can ' + (stem === 6 ? 'Canh' : 'Nhâm') + ' · ' + diff.join(' / ') + '.'
    : '';
}
export function natalSupport(c, p) {
  const marks = p.stars.filter((s) => s.marker);
  const combined = [];
  const pair = [
    [57, 58, 'học và diễn đạt'],
    [61, 62, 'tổ chức và chia việc'],
    [59, 60, 'được người có kinh nghiệm chỉ dẫn'],
    [67, 68, 'nhận sự giúp đỡ từ người có ân tình'],
  ];
  const local = p.stars.map((s) => s.ref);
  const neighbors = [...p.trine, p.oppositeBranch].map((i) => c.palaces[i]);
  for (const [a, b, value] of pair) {
    const ref = local.includes(a) ? a : local.includes(b) ? b : null;
    if (!ref) continue;
    const second = ref === a ? b : a;
    const seat = [p, ...neighbors].find((q) => q.stars.some((s) => s.ref === second));
    if (!seat) continue;
    const status =
      seat === p
        ? 'cùng ở ' + vn(p.id)
        : 'từ ' + vn(seat.id) + (seat.branch === p.oppositeBranch ? ' xung chiếu' : ' tam hợp');
    const lead =
      seat === p
        ? names[ref] + ' và ' + names[second] + ' ' + status
        : names[ref] + ' tọa thủ, được ' + names[second] + ' ' + status;
    combined.push(lead + '. Hai sao hỗ trợ việc ' + value + '.');
  }
  return combined
    .concat(
      marks.map((star) => {
        const verb = {
          94: 'dễ đem lại cơ hội',
          93: 'đặt người trong cuộc vào thế phải tự quyết',
          92: 'dễ được người khác ghi nhận',
          95: 'dễ thành điều phải lo nghĩ',
        }[star.marker];
        const theme =
          star.type === 'major'
            ? domains[p.id].motifs[star.ref - 1]
            : {
                57: 'trình bày bằng văn bản',
                58: 'lựa lời để người khác hiểu',
                61: 'góp sức cùng người khác',
                62: 'đỡ đần người cùng làm',
              }[star.ref];
        return theme
          ? 'Với ' +
              names[star.ref] +
              ' hóa ' +
              vn(star.transformation) +
              ', việc ' +
              theme +
              ' ' +
              verb +
              '.'
          : '';
      }),
    )
    .join(' ');
}

// Role of a principal in its own seat or projected across the axis. All terms come from the same chart.
const opening = [
  'Đứng đầu nhà hay đứng đầu một việc, điều khó nhất là biết đến lúc nào nên giao lại quyền quyết.',
  'Lời hứa có sức nặng đặc biệt. Cần thưa từ đầu điều mình có thể làm đến đâu.',
  'Tài ứng biến giúp giữ được tình người, nhưng một lần cả nể dễ thành điều người khác mặc nhiên trông đợi.',
  'Ưa rành mạch và có thể tự cân đối phần hơn thiệt. Chớ quên công của người làm mà không lên tiếng.',
  'Càng có người trông cậy càng muốn đứng ra gánh vác. Nên dành chỗ cho người khác cùng góp sức.',
  'Thường nghĩ ra đường xoay xở khi việc tưởng đã bế tắc. Có lúc cần dừng tìm thêm phương án để làm cho xong.',
  'Giỏi giữ cái khó nhọc mới có được. Đáng cân nhắc nhất là lúc bỏ ra một phần nhỏ có thể giữ được phần lớn hơn.',
  'Quan sát kỹ cả những thay đổi nhỏ. Điều đã hiểu trong lòng đôi khi vẫn cần được nói ra thành lời.',
  'Dễ tìm thấy cơ hội trong những mối quen biết mới. Một mối bền có giá trị hơn nhiều lời hẹn thiếu ngày thực hiện.',
  'Thường nhận ra điểm chưa thỏa đáng từ sớm. Nói riêng với người có thể sửa sẽ có ích hơn làm rõ lỗi trước đám đông.',
  'Có sở trường điều hòa lợi ích. Nếu luôn nhường phần mình để giữ yên hai phía thì sự công bằng cũng khó bền.',
  'Thường được tin khi người khác cần một lời phân xử. Đôi khi người đến nhờ chỉ cần được lắng nghe cho trọn.',
  'Giỏi nhận phần khó lúc người khác còn do dự. Quyết nhanh có ích khi vẫn để ngỏ đường sửa.',
  'Dám làm lại từ đầu. Trước khi dứt nếp cũ, nên giữ lại phần còn nuôi được mình trong lúc chuyển giao.',
];
export function takeaway(c, p) {
  const local = majors(p);
  const seat = local.length ? p : c.palaces[p.oppositeBranch];
  const stars = majors(seat);
  const lead =
    stars.map(starName).join(' và ') +
    (local.length ? ' ở ' + vn(p.id) : ' từ ' + vn(seat.id) + ' chiếu về ' + vn(p.id));
  const theme = stars.map((s) => domains[p.id].motifs[s.ref - 1]).join(' và ');
  const obstacle = p.stars.find((s) => s.marker === 95 || s.brightness === '陷');
  const handle = obstacle
    ? 'Điều cần giữ là ' +
      (obstacle.marker === 95
        ? 'chỗ vướng của ' + names[obstacle.ref] + ' hóa Kỵ'
        : 'mặt khó của ' + starName(obstacle)) +
      '.'
    : p.tuan || p.triet
      ? 'Có ' +
        [p.tuan ? 'Tuần' : '', p.triet ? 'Triệt' : ''].filter(Boolean).join(' và ') +
        ' án ngữ, nên liệu cả trường hợp phải đổi cách làm giữa chừng.'
      : '';
  return (
    lead +
    '. ' +
    (p.id === '命宫' ? opening[stars[0].ref - 1] : 'Điểm đáng lưu tâm là ' + theme + '. ' + handle).trim()
  );
}
