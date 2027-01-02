import { lifeDecision } from './life-decisions.mjs';
import { annualChoice } from './first-choices.mjs';
import { familyMemory } from './family-practice.mjs';
import { sharedChores } from './growing-up.mjs';
import { smallChild, lookingBack } from './growing-up.mjs';
import { crossing } from './life-crossings.mjs';
// The yearly chapter follows the same branch as the dated entry in part 3.
// Here the emphasis is on consequences and a test for the decision.
import { ids, valid, focus } from './essays.mjs';
import { choices } from './plain-portrait.mjs';
import { byAge } from './life-stages.mjs';
import { period } from '../src/interpretation.mjs';
import { overlay } from './method.mjs';
import { practical } from './period-reading.mjs';
import { scenes } from './month-stages.mjs';

const measures = [
  'Bạn chọn đúng với lòng mình khi vẫn thấy việc ấy đáng làm ngay cả lúc không còn ai khen.',
  'Trong nhà đã có sự tin cậy khi cha mẹ dám nhờ đúng việc, còn con có thể nói thật lúc mình chưa thu xếp được.',
  'Một dịp sum họp thật sự vui thường khiến cả người vất vả nhất cũng mong có lần sau.',
  'Chỗ ở phù hợp giúp từng người có một khoảng yên tĩnh ngay cả vào ngày cả nhà cùng bận.',
  'Giá trị lâu dài của việc vừa làm nằm ở phần khó mà lần sau bạn đã đủ sức tự đảm đương.',
  'Cách chia việc có bền hay không thường lộ ra vào hôm có một người xin nghỉ. Nếu mọi người biết thay nhau từ đâu, công sức chuẩn bị đã có ích.',
  'Bạn đã dần quen với nơi mới khi có thể tự xoay xở cả vào những hôm người quen vắng mặt.',
  'Một tuần bận rộn sẽ nhẹ hơn nếu sau đó bạn sớm trở về được với giờ ăn ngủ thường lệ.',
  'Khoản dành dụm thực sự là số tiền còn lại sau khi trừ cả những hóa đơn sắp đến hạn.',
  'Điều đáng mừng là người được chỉ dẫn vẫn dám tự thử lần nữa sau khi làm hỏng.',
  'Sự gần gũi bộc lộ rõ vào lúc bất đồng mà cả hai vẫn nói thật được điều mình muốn.',
  'Việc chung đã bớt phụ thuộc vào một người khi cả người ở gần lẫn người ở xa đều biết phần nào còn phải lo.',
];
export const costs = [
  'nhận một việc mà từ đầu mình đã biết khó giữ lời',
  'hứa thay cho người trong nhà trước khi biết họ có thể thu xếp đến đâu',
  'để một chuyện cũ lấy mất niềm vui của cả một dịp gặp mặt',
  'tính đủ tiền mua sắm mà quên công chăm nom về sau',
  'nhận trách nhiệm về kết quả trong khi người khác vẫn giữ quyền quyết định',
  'vì nể tình mà để một người làm thay phần của người khác quá lâu',
  'chỉ tính lúc đến nơi, bỏ sót chi phí và thời gian của những lần đi về',
  'bớt giờ nghỉ mỗi ngày để bù cho một lịch làm việc quá dày',
  'chi trước một khoản tiền còn chưa về tay',
  'quá nóng lòng thấy kết quả nên làm hộ cả phần người trẻ cần tự tập',
  'đợi người bên cạnh tự hiểu một điều chưa từng nói ra',
  'đếm tiền góp mà quên số ngày một người đã nghỉ để lo việc chung',
];
const seniorChecks = [
  'giữ quyền chọn lịch sinh hoạt của chính mình',
  'truyền lại những kỷ niệm về cha mẹ mà lớp trẻ chưa biết',
  'có dịp gặp người mình quý mà không phải gắng sức tiếp đón',
  'đi lại trong nhà được thuận tiện kể cả lúc ở một mình',
  'giữ niềm vui làm nghề mà vẫn được tự chọn giờ nghỉ',
  'giữ liên lạc với người cũ dù không còn chung lịch làm việc',
  'sắp chuyến đi có chỗ dừng và người hỗ trợ khi cần',
  'giữ sức cho cả những ngày sau cuộc vui',
  'tự lo được chi tiêu đều đặn dù có tháng thu nhập giảm',
  'để người sau có cơ hội tự quyết và trưởng thành',
  'dành cho nhau thời giờ riêng ngoài chuyện chăm nom',
  'giữ liên lạc khi người thân không còn dễ đi lại như trước',
];

// Each row is one subject, with a choice, a boundary, a later check and a
// family perspective. The same household hears each illustration only once.
export const forks = [
  [
    'Thử dành một buổi làm phần bạn sẽ phải làm mỗi ngày nếu chọn hướng mới. Lúc chẳng còn ai đứng xem mà bạn vẫn muốn làm đến cùng, đó mới là lý do đáng tin để đi tiếp.',
    'Sự cả nể thường bắt đầu bằng một lần nhận giúp trong lúc người khác đang bí. Ngay từ hôm đó, hãy hẹn ngày trả việc về cho người có trách nhiệm.',
    'Một lựa chọn thật sự hợp với bạn thường để lại sức cho những việc quan trọng khác. Nếu mỗi lần giữ lời đều phải nhờ người thân cứu nguy, đã đến lúc thu hẹp lời hứa.',
    'Trước khi đổi một dự định chung, hãy nói riêng với người phải đổi lịch nhiều nhất. Người ấy có thể đồng ý với đích đến mà vẫn cần thêm thời gian để chuẩn bị.',
  ],
  [
    'Có khi cha mẹ phản đối vì chỉ nghe con kể phần được, chưa thấy đường lui. Việc cụ thể nên nói trước là nếu kế hoạch bị chậm, khoản nào con vẫn tự lo được.',
    'Người lớn ngại phiền thường trả lời rằng việc gì cũng đã có người lo. Nhờ họ chọn giữa hai việc bạn thực sự làm được sẽ dễ nhận lời hơn một lời hứa lo tất cả.',
    'Nếu một cách giúp đã thành lệ, hãy để cha mẹ có dịp đổi ý. Chuyến xe đưa đón từng rất cần có thể nay lại lấy mất buổi họ muốn tự đi cùng bạn cũ.',
    'Khi con cháu ở xa, có người chỉ biết chuyện trong nhà qua tin báo lúc gấp. Một cuộc gọi sau buổi chợ cũng giúp họ hiểu cha mẹ đang xoay xở hằng ngày ra sao.',
  ],
  [
    'Có lúc điều khiến bạn thấy một ngày trôi qua thật đáng là nhìn người mình từng giúp nay đã biết giúp lại người khác. Một buổi cùng nấu món nhà hay chỉ cách sửa đồ cũ cũng có thể để lại kỷ niệm như thế.',
    'Chuyện bất hòa dễ kéo dài khi ai cũng có một người kể lại hộ. Hãy chọn lúc hai bên được nói chuyện riêng, dừng lại nếu người kia còn chưa muốn nhắc tới.',
    'Sau một dịp sum họp, để ý người nào ra về sớm nhất vì còn việc phải lo. Lần sau, nhận thay họ một phần từ hôm trước để họ cũng được ở lại đến cuối.',
    'Một nếp nhà đáng giữ thường có chỗ cho người xa quê. Đứa cháu ở xa vẫn có thể cùng bà làm món cũ qua một cuộc gọi, dù năm ấy chưa về kịp.',
  ],
  [
    'Thử nhìn vào căn phòng hay để trống lúc ban ngày. Nếu người làm việc khuya cũng cần dùng phòng ấy, một thỏa thuận về giờ giấc có thể giải quyết được việc mà cả nhà ngỡ phải chuyển đi mới xong.',
    'Việc sửa chữa dễ lấn vào khoản dành cho sinh hoạt khi chưa ai chịu dừng. Bàn rõ phần nào được làm ngay nếu phát sinh hư hỏng, phần nào phải chờ mọi người cùng xem.',
    'Sau khi đổi cách sắp nhà, hãy quan sát một buổi sáng vội. Chỗ nào vẫn khiến hai người phải đợi nhau thì nên sửa chỗ đó trước khi mua thêm đồ.',
    'Nếu ông bà đến ở cùng, thử để họ tự chọn góc ngồi và chỗ để đồ. Một căn phòng đẹp mà xa mọi tiếng nói trong nhà có khi lại làm người mới đến thấy lẻ loi.',
  ],
  [
    'Trước khi nhận vị trí cao hơn, hãy hình dung một ngày cả nhóm trễ hẹn vì phải chờ một chữ ký. Nếu bạn chịu trách nhiệm giao hàng, bạn cần biết mình được quyền đổi cách làm đến đâu.',
    'Khi cả nhóm chậm ở một bước, hãy đưa một việc thật qua bước ấy cùng người đang làm. Biết họ phải chờ thông tin nào thường có ích hơn việc giục thêm một lần.',
    'Thử để người kế tiếp tự giải quyết một trường hợp chưa gặp. Nếu họ biết khi nào cần dừng và hỏi, bạn đã truyền được cách phán đoán, phần khó nhất của nghề.',
    'Một nghề tốt vẫn có thể khiến người trong nhà mệt vì giờ giấc thất thường. Chỉ nên nhận thêm đầu việc sau khi biết buổi nào mình có thể về đúng hẹn.',
  ],
  [
    'Hãy thử làm chung một việc đủ nhỏ để có thể dừng êm đẹp. Lần hai người bất đồng về cách sửa sẽ cho thấy họ có giữ sự tôn trọng như lúc mới bắt tay hay không.',
    'Có người quý mình thật nhưng không có giờ lo chung. Thay vì đợi một lời hứa rộng, hãy chốt phần nhỏ họ có thể làm xong trước ngày cả nhóm cần đến.',
    'Khi công việc ổn trở lại, xem ai đã phải sửa phần người khác bỏ dở. Nếu lần nào cũng một người cứu việc, cần đổi cách phân công trước khi họ nản.',
    'Người quen đứng ra giới thiệu thường lo mất lòng cả đôi bên. Nếu không hợp tác được, hãy tự nói rõ lý do với nhau và cảm ơn người đã nối lời.',
  ],
  [
    'Trước khi nhận việc xa, hãy thử sống theo lịch mới trong một tuần bình thường. Những buổi phải tự lo bữa tối, đi lại hay tìm người giúp mới cho thấy nơi ấy có hợp để ở lâu.',
    'Một lời mời đi xa đôi khi chỉ bảo đảm có việc mà chưa bảo đảm chỗ ở. Xác nhận từng điều bằng văn bản trước khi trả chỗ cũ hoặc đặt cọc.',
    'Sau lần đầu tới nơi mới, điều đáng giữ là một người có thể hỏi đúng việc. Hãy báo lại kết quả sau lần họ giúp để mối quen biết có dịp thành tình thân.',
    'Nếu dự tính về gần cha mẹ, nên thống nhất những việc mình sẽ phụ và những giờ còn dành cho nhà riêng. Khoảng cách ngắn lại chưa chắc làm quỹ giờ rộng thêm.',
  ],
  [
    'Thử ghi lại giờ kết thúc việc cuối cùng mỗi tối. Nếu thường muộn vì một việc có thể dời sang sáng hôm sau, sửa chính thói quen ấy trước khi ép mình dậy sớm.',
    'Lúc đã kín lịch, lời nhờ nhỏ cũng có thể lấy mất giờ ăn. Hãy nói rõ khi nào mình có thể trả lời, kể cả với người vẫn quen được giúp ngay.',
    'Một nếp sống vừa sức cần giữ được cả vào tuần bận. Nếu đã giảm việc mà cảm giác mệt vẫn kéo dài, hãy nhờ người có chuyên môn thăm khám.',
    'Người đang chăm người thân có thể ngại rời nhà dù đã có người tới thay. Bàn giao trước giờ thuốc và số liên lạc cần thiết giúp họ thật sự được nghỉ.',
  ],
  [
    'Thu nhập chưa đều thì nên thử tính một tháng chỉ bằng những khoản đã nhận chắc chắn. Phần còn lại sau tiền nhà, ăn ở và nghĩa vụ cũ cho biết sức mình có thể gánh thêm đến đâu.',
    'Khoản cho mượn dễ gây khó xử nếu người cho đã tính dùng lại số tiền ấy vào một ngày cụ thể. Nói rõ ngày cần tiền trước khi hứa và đừng lấy quỹ thiết yếu để cho vay.',
    'Khi nhìn lại sổ chi, tìm khoản tăng đều dù từng lần trả rất nhỏ. Chỉ cần hỏi lại bên cung cấp về phần dịch vụ không dùng đến cũng có thể bớt một gánh lâu dài.',
    'Nếu hai người góp chung mà thu nhập khác xa nhau, hãy so phần mỗi người còn giữ sau khi góp. Một con số chia đôi có thể lấy hết khoản dự phòng của người kiếm ít hơn.',
  ],
  [
    'Người mới thường cần được làm trọn một việc dễ trước khi nhận phần khó. Hãy nói rõ điều phải giữ an toàn và để họ tự chọn cách làm phần còn lại.',
    'Khi người trẻ làm sai, thử đứng cạnh lúc họ sửa thay vì cầm việc làm luôn. Chính lúc ấy mới thấy họ chưa hiểu nguyên do hay chỉ thiếu một lần luyện tập.',
    'Sau vài lần hướng dẫn, đổi một chi tiết trong bài cũ. Người học biết tự điều chỉnh là dấu hiệu có thể lùi lại cho họ thử sức.',
    'Khi con cháu ở xa, lời khuyên gửi tới ngay sau một tin buồn dễ giống lời trách. Nghe hết chuyện rồi mới bàn phần có thể giúp từ xa.',
  ],
  [
    'Một lời hẹn dễ giữ nhất khi cả hai biết mình sẵn lòng gác việc gì để đến đúng giờ. Nếu một bên luôn phải đổi lịch, hãy để người ấy chọn buổi gặp kế tiếp.',
    'Có những lần cãi nhau về một khoản chi nhỏ vì một người chỉ được biết sau khi tiền đã dùng xong. Hãy bàn ngưỡng cần hỏi nhau trước, kể cả lúc đang dư dả.',
    'Sau một lần hòa giải, thử nhìn vào lần bất đồng kế tiếp. Khi cả hai còn dám nói điều khó nghe mà vẫn để người kia nói hết, sự tin cậy đang trở lại.',
    'Nếu đôi bên cùng bận chăm người thân, hãy giữ một quãng ngắn được trò chuyện ngoài việc nhà. Một buổi đi bộ có khi giúp hai người nghe được nỗi mệt của nhau.',
  ],
  [
    'Anh chị em ở xa vẫn có thể đặt lịch, giữ giấy tờ và gọi xác nhận trước mỗi lần đưa cha mẹ đi khám. Nhờ vậy người ở gần bớt một lượt chạy đi hỏi.',
    'Khoản tạm ứng cho cả nhà dễ bị quên khi việc gấp đã qua. Ghi lại từ đầu ai đã trả và lúc nào cùng hoàn lại sẽ tránh cho người đứng ra lo phải đi đòi.',
    'Sau khi chia việc, hãy nhìn người hay im lặng nhất có thật sự bớt bận hay không. Đôi khi họ chỉ thôi kể vì lần nào kể cũng bị nhờ làm nốt.',
    'Khi một người muốn giữ lại đồ cũ, hãy nghe kỷ niệm gắn với món ấy trước khi bàn chia. Có khi họ chỉ muốn chụp lại một dòng chữ quen tay của cha mẹ.',
  ],
];

const themes = [
  'quyền tự quyết',
  'chuyện cha mẹ',
  'sự yên lòng',
  'nơi ở',
  'công việc',
  'việc hợp tác',
  'những chuyến đi',
  'giờ nghỉ',
  'khoản tiền dành dụm',
  'việc chỉ dẫn người trẻ',
  'chuyện đôi lứa',
  'tình cảm anh chị em',
];
export const ageLine = (c, p, age) =>
  byAge(p, age, choices(c, p)[0]).replace(
    'thử một ngày làm việc thật bên người trong nghề',
    'dành một ngày theo chân người trong nghề',
  );
export function annual(c, year, now, illustrate) {
  const age = year - c.normalized.effective.year + 1;
  if (!valid(age))
    return age < 1 ? 'Năm này còn trước năm sinh.' : 'Năm này nằm ngoài khoảng tuổi có thể đọc.';
  const a = period(c, age),
    p = c.palaces[a.minor],
    long = c.palaces[a.decade];
  const marks = overlay(c, a.stem).filter((m) => m.branch === p.branch);
  const past = year < now,
    i = ids.indexOf(p.id);
  const head = age + ' tuổi mụ. ';
  if (age < 6)
    return (
      head +
      (past
        ? [
            'Ở những tháng đầu, điều người nhà có thể nhớ rõ nhất là giọng nói nào từng giúp em dịu lại.',
            'Lúc em chưa nói được nhiều, một cái quay mặt đi cũng có thể là cách xin nghỉ.',
            'Một lần em muốn tự cầm thìa dù còn vụng có thể là dấu hiệu đầu tiên của ý muốn tự làm.',
            'Lúc bắt đầu chơi cùng bạn, chờ đến lượt mình đã là một điều khó.',
            'Có những việc em làm được khi ở nhà mà còn ngại thử ở chỗ lạ. Sự khác biệt ấy giúp người lớn hiểu em cần gì để thấy yên tâm.',
          ][age - 1]
        : smallChild(i))
    );
  if (age < 21) {
    if (past && age >= 16 && i === 11) return head + sharedChores(age, illustrate);
    const scene = past ? '' : illustrate(scenes[p.id][age < 18 ? 0 : 1]);
    const line = ageLine(c, p, age);
    if (past) return head + 'Đây là lúc em còn học cách ' + line + '. ' + lookingBack(i);
    return [
      head + (age < 16 ? 'Việc người lớn nên để em tự thử là ' : 'Bước đáng thử trong năm là ') + line + '.',
      scene,
      marks.some((m) => m.label === 'Kỵ')
        ? 'Vì đây cũng là việc dễ làm em nản, hãy để em sửa từng bước trước khi nhận thêm phần khó.'
        : '',
    ]
      .filter(Boolean)
      .join(' ');
  }
  const frame =
    long?.decade[0] === age
      ? 'Bước vào chặng mười năm mới'
      : long?.decade[1] === age
        ? 'Vào năm cuối của chặng này'
        : year === now
          ? 'Năm nay'
          : 'Năm ' + year;
  // Select the actual host when an annual transformation falls on a natal
  // principal. Otherwise the first portrait anchors the year.
  const subjects = choices(c, p);
  const host = focus(c, p).findIndex((s) => marks.some((m) => m.ref === s.ref));
  const what = age >= 60 ? seniorChecks[i] : subjects[Math.max(0, host)];
  const decision = !past && long !== p && annualChoice(i, age, what);
  const opening =
    decision ? frame + ', ' + decision[0].toLowerCase() + decision.slice(1) + '.' :
    !past && long === p
      ? 'Điều đáng lưu tâm suốt chặng này là ' + themes[i] + '. Năm ' + year + ', bạn có thể ' + what + '.'
      : past
        ? 'Nhìn lại ' + themes[i] + ', điều đáng nhớ là những lần bạn có dịp ' + what + '.'
        : frame +
          ', ' +
          [
            'khi tự chọn đường đi, bạn nên ',
            'khi lo cho cha mẹ, bạn có thể ',
            'để lòng được thảnh thơi, bạn nên ',
            'khi thu xếp chỗ ở, bạn nên ',
            'trong công việc, bạn nên ',
            'khi làm cùng người khác, bạn nên ',
            'nếu phải đi xa, bạn có thể ',
            'để giữ sức, bạn nên ',
            'khi tính chuyện tiền bạc, bạn nên ',
            'khi chỉ dẫn người trẻ, bạn có thể ',
            'trong chuyện tình cảm, bạn nên ',
            'khi bàn việc với anh chị em, bạn có thể ',
          ][i] +
          what +
          '.';
  const bearing = marks.map((m) => m.label);
  const accent = bearing.includes('Kỵ')
    ? 'Điều dễ làm bạn vướng nhất là ' + costs[i] + '.'
    : bearing.includes('Quyền')
      ? 'Trong chuyện này, nên nói rõ phần bạn muốn tự quyết ngay từ đầu.'
      : bearing.includes('Khoa')
        ? 'Đây cũng là lúc cách bạn xử sự dễ được người khác nhớ tới.'
        : bearing.includes('Lộc')
          ? 'Nếu có người mở lời giúp, nên bắt đầu từ một việc hai bên đều theo được đến cùng.'
          : '';
  const start = age >= 60 ? 3 : bearing.includes('Kỵ') ? 1 : past || bearing.includes('Khoa') ? 2 : 0;
  const examples = [...forks[i].slice(start), ...forks[i].slice(0, start)];
  const specific = !past && crossing(i, long, age);
  const follow = !past && lifeDecision(i, age)?.[2];
  const detail = past ? '' : (follow && illustrate(follow)) || (specific && illustrate(specific)) || examples.find((text) => illustrate(text));
  const check = detail ? '' : illustrate(measures[i]);
  return [
    head + (past && i === 1 ? familyMemory(age, what) : opening),
    accent && (!past || bearing.includes('Kỵ')) && illustrate(accent),
    past
      ? bearing.includes('Kỵ')
        ? ''
        : illustrate('Điều dễ bỏ qua khi ấy là ' + costs[i] + '.')
      : detail || check || illustrate(practical[p.id][1]),
    past && check,
  ]
    .filter(Boolean)
    .join(' ');
}

// Use the year actually printed, including the three years of hindsight.
// A shared chapter may concern different people in different decades.
export function readingPaths(parts, charts, labels, year, decades) {
  if (!year) return;
  function connect(source, ch, n, j) {
    if (!parts[ch][n]) return;
    const paths = (source.paths ??= []);
    let ref = paths.find((x) => x.ch === ch && x.n === n);
    if (!ref) {
      ref = { ch, n, names: [] };
      paths.push(ref);
    }
    if (charts.length > 1) ref.names.push(labels[j]);
  }
  for (const ch of [4, 5])
    parts[ch].forEach((row, n) => {
      const y = year + n - (ch === 4 ? 3 : 0);
      charts.forEach((c, j) => {
        const age = y - c.normalized.effective.year + 1;
        if (!valid(age)) return;
        const a = period(c, age);
        const k = ids.indexOf(c.palaces[a.minor].id);
        const d = decades[j].indexOf(c.palaces[a.decade]);
        connect(row, 2, k, j);
        connect(parts[2][k], ch, n, j);
        connect(row, 3, d, j);
      });
    });
}
