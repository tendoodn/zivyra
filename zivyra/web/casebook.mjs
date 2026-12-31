// Situations for discussion, written for the reader. No events are inferred from birth data.
import { ids, category, focus, expand, action } from './essays.mjs';
import { vn } from './labels.mjs';
import { house, starName, title } from './reading.mjs';
import { meaning } from '../src/knowledge.mjs';
import { principal } from '../src/editorial.mjs';
import { names } from '../src/vn-tables.mjs';
import { monthlyPosition } from './period-reading.mjs';
import { overlay } from './method.mjs';
import { period } from '../src/interpretation.mjs';
const cases = [
  [
    'Tâm tính khi phải tự quyết',
    'Ngày thường, một người có thể rất dễ chiều vì những việc trước mắt chưa chạm đến điều họ quý. Đến lúc phải chọn giữa một chỗ đứng đã quen và một đường đi do mình tự mở, nết người mới lộ rõ. Ở lại vì còn muốn theo nghề khác hẳn ở lại vì ngại phụ lòng người đã cất nhắc.',
    'Có người về nhà đã tính xong mọi đường, đến bữa cơm mới báo một câu. Người thân nghe ra sự xa cách, trong khi người tính việc lại nghĩ mình đã đỡ cho cả nhà một mối lo. Khoảng cách ấy thường nằm ở quãng từ lúc bắt đầu phân vân đến lúc ngỏ lời.',
    'Với một lựa chọn còn có thể thử, hãy ấn định phần việc được phép làm lại. Với lựa chọn khiến người khác cũng phải đổi nơi ở hay giờ giấc, nên nói từ lúc còn hai đường để chọn. Người có lòng tự chủ vẫn có thể dành cho người bên cạnh một tiếng nói thực sự.',
  ],
  [
    'Ân tình và quyền tự lập',
    'Một lời dặn của cha mẹ có khi giữ nguyên từ ngày con còn nhỏ đến khi con đã nuôi một gia đình. Người nói vẫn muốn chở che. Người nghe lại thấy công sức trưởng thành của mình chưa được nhìn nhận. Chỗ khó của chữ hiếu nằm ở lúc hai ý tốt ấy đi ngược nhau.',
    'Chẳng hạn cha mẹ muốn con về gần để tiện chăm sóc. Nếu đổi việc khiến thu nhập bấp bênh, sự gần gũi vừa có được dễ đi kèm một nỗi lo khác. Cần phân biệt việc nào nhất thiết phải có mặt, việc nào anh em có thể thay phiên, việc nào người lớn vẫn muốn tự tay làm.',
    'Lòng biết ơn có sức bền khi lời hứa vừa với phần mình gánh được. Một buổi thăm nom có giờ giấc, một người theo sát giấy tờ và một người sẵn sàng thay lúc bất ngờ thường khiến cha mẹ yên lòng hơn nhiều lời hẹn lớn chưa biết ngày thực hiện.',
  ],
  [
    'Phúc nhà và nơi lòng được nghỉ',
    'Phúc Đức có thể nhìn từ cách một gia đình đi qua lúc khó mà sau đó vẫn còn muốn ngồi với nhau. Một nhà giữ được nhiều lệ cũ chưa chắc người trong nhà đã thảnh thơi. Cũng có nhà ở tản mác, hễ một người lỡ bước thì những người khác biết đón về mà không chì chiết.',
    'Thử lấy ngày giỗ làm thí dụ. Khi một người phải đứng bếp từ sớm, ứng tiền trước rồi thu dọn đến khuya, cuộc sum họp có thể thành điều họ ngại nhất. Việc đổi cách góp công đôi khi giữ được tình nghĩa lâu hơn cố giữ một mâm cỗ thật đủ.',
    'Điều nên truyền lại là cách đối đãi với nhau khi có người không kham nổi phần cũ. Cho người ấy được nói sớm, được xin đổi việc mà vẫn có chỗ ngồi ngang hàng trong nhà, ấy cũng là một cách bồi đắp phúc phần.',
  ],
  [
    'Từ chỗ ở đến cơ nghiệp',
    'Điền Trạch chứa hai chuyện thường bị nhập làm một. Căn nhà có thể đáng giá mà ở bất tiện, cũng có thể vừa vặn với nếp sống nhưng khó xoay xở khi cần chuyển đi. Người quý sự ổn định dễ chỉ nhìn vào ngày nhận nhà, quên những ngày phải sống trong đó suốt nhiều năm.',
    'Khi anh em góp tiền sửa nhà cha mẹ, một người có thể nghĩ đó là quà biếu, người khác lại hiểu phần góp hôm nay sẽ tính vào quyền lợi mai sau. Tình nghĩa dễ tổn thương nhất khi hai bên đều tin rằng điều mình hiểu đã quá rõ để phải nói thành lời.',
    'Trước khoản chi chung, nên ghi riêng người đứng tên, người sử dụng, phần đóng góp và cách xử lý nếu có người cần rút. Giấy tờ sở hữu cần được người có chuyên môn kiểm tra. Phần luận này chỉ giúp nhận diện chỗ dễ hiểu lầm trong gia đình.',
  ],
  [
    'Nghề hợp, đường tiến và người nâng đỡ',
    'Ngày mới vào nghề, người chỉ ra một lỗi nhỏ trước khi giao việc cho khách thường giúp mình hơn người chỉ nói lời khen. Khi đã vững tay, sự nâng đỡ đổi hình thức. Đó có thể là người chịu giao một việc khó, cho đủ quyền để làm và đứng ra xác nhận công sức khi việc thành.',
    'Có một lần thử rất rõ trong đường công danh. Một người được giao hướng dẫn đồng nghiệp mới nhưng vẫn phải hoàn tất nguyên phần việc cũ. Nếu quyền phân việc, thời gian và cách ghi nhận đều giữ nguyên, chức danh nghe sang hơn mà đường tiến lại hẹp đi.',
    'Muốn biết mình nên đi sâu vào nghề hay đứng ra quản việc, hãy nhìn phần người khác thường tìm đến nhờ. Nếu họ cần lời giải cho việc khó, nên gây dựng tay nghề và lưu lại kết quả. Nếu họ cần người dung hòa các bên, cần học thêm cách giao quyền và nhận trách nhiệm.',
  ],
  [
    'Bạn thân, người cùng làm và chữ tín',
    'Có tình bạn rất đẹp khi đôi bên cùng ở cảnh khó, nhưng bắt đầu sứt mẻ từ lúc làm ăn có lãi. Khi chưa có gì để chia, một người bỏ công, một người bỏ vốn đều thấy phần kia đáng quý. Đến lúc có tiền, mỗi bên dễ nhớ rõ những đêm mình mất ngủ hơn phần người kia gánh.',
    'Đừng vội xem người hay phản biện là người cản trở. Người báo sớm một khoản thiếu, chịu đưa căn cứ và cùng mình tìm cách sửa thường đáng tin hơn người đồng ý rất nhanh rồi vắng mặt đúng lúc cần chịu trách nhiệm.',
    'Trước khi cùng đứng tên, nên thử một việc ngắn có đủ ngày giao, chi phí và người nhận kết quả. Lúc kế hoạch thay đổi sẽ thấy rõ ai biết báo tin, ai giữ lời và ai sẵn lòng nhận phần sai. Đó là điều có thể quan sát thật trong cách dùng người.',
  ],
  [
    'Duyên ở phương xa',
    'Thiên Di cho thấy một mặt của con người chỉ bộc lộ khi ra khỏi vòng thân thuộc. Có người ở nhà ít nói vì ai cũng đã biết ý, đến chỗ mới lại được tin nhờ biết giải thích cặn kẽ. Có người quen được nâng đỡ, khi đi xa mới nhận ra mình còn thiếu một nghề có thể tự mang theo.',
    'Một lời mời đi làm xa thường kể kỹ tiền công mà nói rất ít về thời gian đi lại, người dạy nghề và đường trở về nếu công việc không hợp. Ba điều sau có thể quyết định mình bám trụ được bao lâu.',
    'Nên tìm hiểu một ngày làm việc bình thường ở nơi mới. Nếu có thể, hãy gặp người từng giữ vị trí ấy. Cơ hội đáng theo là nơi mình có thể học được điều còn dùng được cả sau khi rời đi.',
  ],
  [
    'Sức bền trong đời sống thường ngày',
    'Khi trong nhà có người bận, giấc ngủ, bữa cơm và thời gian riêng thường là ba thứ bị lấy bớt đầu tiên. Điều khó nhận ra là sau khi việc gấp đã qua, cả nhà có thể vẫn quen để một người thu xếp mọi thứ như cũ.',
    'Người lo việc nhà nhiều nhất đôi khi vẫn được bảo cứ nghỉ đi, nhưng trong lúc nghỉ lại liên tục phải trả lời đồ dùng ở đâu, hẹn mấy giờ, ngày nào cần đóng tiền. Muốn người ấy được nghỉ thực sự thì phải có người khác nắm cả lịch lẫn cách làm.',
    'Lời luận Tật Ách chỉ bàn về sức chịu đựng và cách tổ chức sinh hoạt. Khi có dấu hiệu bất thường hoặc kéo dài, cần tìm trợ giúp y tế phù hợp. Không suy bệnh danh, tuổi thọ hay thời điểm phát bệnh từ một sao.',
  ],
  [
    'Đường kiếm tiền và phần giữ được',
    'Có tháng làm ra nhiều nhất cũng là tháng trong tay ít tiền nhất. Hàng đã giao mà tiền chưa về, vốn đã bỏ cho đợt mới, người ngoài nhìn việc chạy đều dễ tưởng trong nhà dư dả. Tài Bạch cần đọc cả khả năng làm ra lẫn khả năng giữ cho dòng tiền đừng đứt quãng.',
    'Trong một nhà có hai nguồn thu, người lĩnh lương đều thường muốn chốt khoản chi từ đầu tháng. Người làm theo mùa lại cần khoảng lùi vì chưa biết ngày khách trả. Cả hai đều có thể biết lo mà vẫn trách nhau, bởi mỗi người đang tính bằng một lịch khác.',
    'Nên lấy những khoản chắc ngày phải trả làm mốc, tách tiền người khác đang nợ khỏi tiền đang có. Khi bàn một khoản giúp họ hàng, nên nói trước đó là cho, cho mượn hay góp vốn. Ba chữ ấy đi kèm ba trách nhiệm rất khác nhau.',
  ],
  [
    'Dạy người sau tự đứng vững',
    'Tử Tức còn có thể đọc trong quan hệ với học trò hoặc người được mình dìu dắt. Chỗ khó nhất của người đi trước là đã thấy trước một sai sót, lại biết người sau chỉ thật sự học được khi có dịp tự làm và tự sửa.',
    'Một đứa trẻ làm quên một việc đã hẹn, người lớn có thể vội xin lỗi thay rồi tự tay làm nốt. Việc xong rất nhanh, nhưng đứa trẻ chưa có dịp học cách nhận lỗi, hẹn lại và giữ lời với người đang đợi.',
    'Ở những việc an toàn và có thể làm lại, nên thỏa thuận rõ lúc nào người lớn sẽ giúp. Khi việc liên quan đến an toàn, cần can thiệp kịp thời. Không dùng cung này để đoán số con, khả năng sinh nở hay áp đặt đường học của trẻ.',
  ],
  [
    'Tình duyên khi đã thành nếp sống',
    'Thuở mới thương nhau, một người nhớ được sở thích của người kia đã là điều đáng quý. Khi chung sống, điều được mong đợi có thể nhỏ hơn mà khó hơn nhiều. Đó là nhớ một việc cần làm trước khi người kia phải nhắc lần thứ ba.',
    'Một người về muộn muốn được yên một lát. Người chờ ở nhà đã giữ trong lòng bao chuyện từ sáng, chỉ mong có người nghe. Nếu lần nào cũng để người chờ tự đoán lúc nào có thể mở lời, sự im lặng rất dễ bị hiểu thành thờ ơ.',
    'Điều giữ duyên lâu dài là khả năng trở lại với nhau sau một lần lỡ hẹn. Người cần nghỉ nên chủ động hẹn giờ ngồi lại. Người muốn được nghe nên nói rõ mình cần một lời an ủi, một quyết định chung hay một phần việc được san sẻ.',
  ],
  [
    'Anh em khi mỗi người đã có một mái nhà',
    'Có khi anh em vẫn thương nhau như cũ mà khó đối đãi như xưa. Từ ngày mỗi người có thêm một gia đình phải lo, một lời hứa với anh chị em có thể là một khoản chi hoặc một buổi vắng mặt mà người ở nhà chưa hề biết.',
    'Người ở gần cha mẹ thường bỏ công thành nhiều lần nhỏ, người ở xa lại góp bằng một khoản tiền nhìn thấy ngay. Nếu chỉ nhớ những khoản có hóa đơn, phần công lặng lẽ sẽ bị bỏ quên. Nếu chỉ kể những ngày có mặt, người ở xa lại thấy mình bị gạt ra ngoài.',
    'Nên chia cả việc theo dõi sau mỗi lần thăm nom, gọi hỏi, đặt lịch, giữ giấy tờ và thay phiên khi người ở gần có việc riêng. Sự công bằng trong nhà còn nằm ở quyền được báo mệt mà không bị coi là kém tình.',
  ],
];
export function caseReading(c, p) {
  const [name, lead, scene, end] = cases[ids.indexOf(p.id)];
  const opposite = c.palaces[p.oppositeBranch];
  const stars = focus(c, p)
    .map((s) => names[s.ref])
    .join(' và ');
  const challenges = focus(c, p)
    .map((s) => principal[s.ref][1])
    .join(' hoặc ');
  return expand(
    name,
    lead,
    'Xét riêng ' +
      vn(p.id) +
      ', ' +
      stars +
      (p.stars.some((s) => s.type === 'major') ? ' tọa thủ' : ' chiếu từ ' + title(opposite)) +
      ' cho thấy chỗ dễ vấp là ' +
      challenges +
      '. Nhìn sang ' +
      vn(opposite.id) +
      ', cần xét thêm cách ' +
      action(c, opposite) +
      '.',
    scene,
    end,
  );
}
export function starNotes(charts, labels, id, seen = new Map()) {
  const groups = new Map();
  charts.forEach((c, i) => {
    const p = house(c, id);
    for (const s of p.stars) {
      if (!groups.has(s.ref)) groups.set(s.ref, []);
      groups.get(s.ref).push({ s, i, p });
    }
  });
  const lines = [];
  for (const label of [
    'Chính tinh',
    'Cát tinh',
    'Sát tinh · Hung tinh',
    'Phụ tinh khác',
    'Vòng Tràng Sinh',
  ]) {
    const entries = [];
    for (const [ref, members] of groups) {
      if (category(members[0].s) !== label) continue;
      const text = meaning(ref);
      if (!text) continue;
      const where = members
        .map(
          ({ s, i, p }) =>
            (charts.length > 1 ? labels[i] + ' · ' : '') +
            title(p) +
            ' · ' +
            starName(s) +
            (s.transformation ? ' hóa ' + vn(s.transformation) : ''),
        )
        .join(' / ');
      entries.push(where + '. ' + (seen.has(ref) ? 'Xem lời giải ở mục ' + seen.get(ref) + '.' : text));
      if (!seen.has(ref)) seen.set(ref, vn(id));
    }
    if (entries.length) lines.push(label + ' · ' + entries.length + ' sao\n' + entries.join('\n'));
  }
  return expand(...lines);
}
export function season(c, p, year) {
  if (!year || year < 1976 || year > 2050) return '';
  const months = Array.from({ length: year === 2050 ? 11 : 12 }, (_, n) => n + 1).filter(
    (month) => monthlyPosition(c, { year, month })?.p.branch === p.branch,
  );
  return months.length
    ? 'Nguyệt hạn thử · Tháng ' +
        months[0] +
        ' âm lịch năm ' +
        year +
        ' đi qua ' +
        vn(p.id) +
        '. Tháng nhuận nếu có xét cùng số tháng.'
    : '';
}
// The opposite house changes which relationship the advice applies to.
const contexts = [
  'Khi đứng trước một lời mời làm việc xa nhà',
  'Khi cha mẹ cần người chăm và mỗi người con còn có việc riêng',
  'Khi một khoản hứa giúp người thân khiến mình mất ngủ',
  'Khi sửa lại nhà để đón thêm một thành viên',
  'Trước khi nhận một chức vụ khiến giờ về nhà muộn hơn',
  'Khi người nhà cùng bạn bè góp sức làm ăn',
  'Khi đến một nơi chưa ai biết mình',
  'Khi cả nhà thay phiên nhau thức đêm trông người ốm',
  'Khi phải chọn giữa việc kiếm thêm và một buổi nghỉ',
  'Khi người trẻ muốn ra ở riêng',
  'Khi công việc của một người làm lỡ dự định chung',
  'Khi anh chị em phải nhờ người ngoài đứng ra thu xếp việc nhà',
];
export function sharedCase(charts, labels, id) {
  const [name, lead, scene, end] = cases[ids.indexOf(id)];
  const groups = new Map();
  for (const [i, c] of charts.entries()) {
    const p = house(c, id);
    const op = c.palaces[p.oppositeBranch];
    const way = focus(c, op)
      .map((s) => principal[s.ref][3])
      .join(', rồi ');
    const key =
      vn(op.id) +
      ' có ' +
      focus(c, op)
        .map((s) => names[s.ref])
        .join(' và ') +
      (op.stars.some((s) => s.type === 'major') ? ' tọa thủ' : ' chiếu về') +
      '. ' +
      contexts[ids.indexOf(id)] +
      ', nên ' +
      way +
      '.';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(labels[i]);
  }
  return expand(
    name,
    lead,
    scene,
    ...[...groups].map(([key, people]) => 'Đối chiếu ' + people.join(' và ') + ' · Đối cung ' + key),
    end,
  );
}
export function chronicle(c, p) {
  const [start, last] = p.decade;
  const rows = [];
  for (let age = start; age <= last; age++) {
    const a = period(c, age);
    const seat = c.palaces[a.minor];
    const f = overlay(c, a.stem);
    const hits = f.filter((x) => x.branch === a.minor);
    rows.push(
      a.year +
        ' · ' +
        age +
        ' tuổi mụ · ' +
        vn(seat.id) +
        ' · ' +
        (hits.length
          ? hits.map((x) => names[x.ref] + ' hóa ' + x.label + ' trùng tiểu hạn').join(', ')
          : 'Lộc tại ' + vn(c.palaces[f[0].branch].id) + ', Kỵ tại ' + vn(c.palaces[f[3].branch].id)),
    );
  }
  return rows.join('\n');
}
