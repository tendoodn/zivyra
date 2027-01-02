import { contrasts, orderedExamples } from './household.mjs';
import { closing } from './care.mjs';
import { laterLife } from './later-life.mjs';
import { firstStep } from './growing-up.mjs';
import { monthStory } from './monthly-stories.mjs';
import {
  followThrough,
  afterYears,
  sharedYears,
  decisions,
  growing,
  workTrials,
  togetherScenes,
  monthPractice,
} from './decisions.mjs';
import { careers, income, love as needs, counsel } from './essays.mjs';
import { decadeExamples, returnVisit } from './decade-stories.mjs';
import { pairScenes } from './gate-pairs.mjs';
// The reader and the annotated edition use the same chart, dates, section order and links.
import { ids, focus, valid } from './essays.mjs';
import { house } from './reading.mjs';
import { cases } from './casebook.mjs';
import { portraits, scene } from './life-stages.mjs';
import { turns } from './turning-points.mjs';
import { scenes } from './month-stages.mjs';
import { monthsAt, monthlyPosition } from './period-reading.mjs';
import { annual, ageLine, readingPaths, costs } from './year-reading.mjs';
import { choices, describe, otherSide } from './plain-portrait.mjs';
import { overlay } from './method.mjs';
import { principal } from '../src/editorial.mjs';
import { BRANCH_VN as chi } from './labels.mjs';

const home = [
  'Khi một người muốn chuyển việc, hãy để người đó nói hết lý do trước khi cả nhà bàn tiền. Một người đang kiệt sức rất dễ nghe lời khuyên cố thêm vài tháng thành lời trách mình yếu đuối.',
  'Có thể một người muốn đón cha mẹ về ở cùng, người khác muốn thuê người đến giúp. Trước khi tính tiền hãy nghe người lớn kể một ngày họ muốn sống ra sao, từ giờ thức dậy đến buổi gặp hàng xóm.',
  'Bữa cơm đông đủ đôi khi lại là lúc người nấu mệt nhất. Thử để người ấy được ngồi ăn từ đầu bữa và có người khác dọn sau cùng. Một thói quen mới như thế có thể làm dịu điều đã tủi thân từ lâu.',
  'Trong nhà nhiều thế hệ, chỗ cần yên tĩnh để học cũng có thể là nơi người lớn thích ngồi xem tin tối. Một chiếc tai nghe hoặc đổi góc đặt bàn đôi khi có ích hơn việc bắt một bên nhường mãi.',
  'Một người được thăng chức có thể khiến cả nhà phải đổi giờ đón trẻ. Lợi ích đến với một người trước, còn công phụ thêm lại thường rơi vào người khác. Nên tính luôn khoản đi lại và công đón thay khi bàn mức lương mới.',
  'Khi nhờ họ hàng giới thiệu việc, người nhận lời giúp có thể lo mất uy tín nếu công việc không thành. Hãy để người xin việc tự liên lạc và tự chịu trách nhiệm sau lần giới thiệu đầu.',
  'Người đi xa thường nhớ ngày giỗ, còn người ở nhà dễ nhớ những hôm phải đưa cha mẹ đi khám một mình. Một ngày về thay phiên giữa tuần cũng đáng quý như có mặt đủ vào mọi dịp lễ.',
  'Khi có người phải thức đêm trông nom, hãy xếp một người thay vào buổi sáng. Người chăm cũng cần được ngủ trọn giấc mà khỏi chờ tiếng gọi ngoài cửa.',
  'Có nhà chia tiền phụng dưỡng đều cho các con nhưng quên tính một người đang nuôi con nhỏ. Một mức góp vừa sức, hẹn cùng xem lại sau sáu tháng, dễ giữ tình thân lâu hơn một con số chia đều.',
  'Trẻ dễ lúng túng nếu ông bà cho phép một việc mà cha mẹ vừa cấm. Người lớn nên bàn riêng một điều cần giữ thống nhất và những điều có thể linh động khi trẻ ở với ông bà.',
  'Khi hai người trong nhà bất hòa, nhờ một đứa trẻ chuyển lời sẽ khiến em sợ rằng nói sai một chữ cũng làm cha mẹ buồn thêm. Hãy hẹn nhau nói trực tiếp lúc đã bình tĩnh.',
  'Chia vật kỷ niệm khó ở chỗ thứ ít tiền nhất đôi khi là thứ hai người đều quý. Hãy để mỗi người kể một kỷ niệm trước khi quyết định ai giữ bản gốc, ai nhận bản sao.',
];
const love = [
  'Quyền tự quyết của mỗi người dễ bị hiểu thành sự xa cách khi một người biết tin sau cùng. Hãy nói rõ phần mình đã quyết và phần mình thật sự còn muốn cùng bàn.',
  'Hai bên gia đình có thể cùng mong con về đúng đêm giao thừa. Hãy để mỗi người tự giải thích với cha mẹ mình về lịch đã bàn, tránh đẩy người yêu vào thế mang tiếng ngăn cản.',
  'Sau một ngày căng thẳng, người cần yên lặng dễ bị hiểu là giận. Câu “Em cần ngồi một mình một lát, ăn xong em kể anh nghe” giúp khoảng lặng có một điểm hẹn.',
  'Trước ngày ở chung, hãy thử kể cho nhau nghe một buổi sáng lý tưởng. Khác biệt nhỏ như giờ mở nhạc hay lúc đón bạn đến nhà thường chỉ lộ ra khi cả hai đã dọn vào.',
  'Nếu hai người cùng có dịp đổi nghề, cần nói rõ ai hoãn trước, đến tháng nào sẽ đến lượt người kia. Người chịu lùi một bước cần thấy cơ hội của mình vẫn còn trong dự tính chung.',
  'Đi họp mặt với nhóm bạn lâu năm, đừng để người yêu ngồi ngoài cả tối vì những chuyện chỉ người cũ hiểu. Một lời kể ngắn về lần đầu cả nhóm quen nhau cũng đủ mở lối vào câu chuyện.',
  'Yêu xa mệt nhất vào những hôm đã dành cả tối để chờ mà cuộc gọi cứ lùi dần. Khi phải đổi lịch, người báo bận nên chủ động hẹn lại một giờ mình giữ được.',
  'Khi một người mệt, lời động viên thường dễ nghe hơn nếu bữa tối đã có người lo. Hãy nhận trọn một việc, kể cả phần nghĩ hôm nay ăn gì.',
  'Khoản nào hai người cùng góp thì cả hai cùng có tiếng nói. Một khoản nhỏ mỗi người được tự tiêu sẽ giúp cả hai bớt phải giải thích từng món quà muốn mua cho cha mẹ mình.',
  'Trước khi tính chuyện có con, hãy nói cả điều mỗi người sợ phải từ bỏ. Nếu chưa cùng mong muốn, nên dành thời gian để hiểu nhau trước khi hứa với gia đình hai bên.',
  'Sau một lần cãi vã, nói được mình đã làm người kia tổn thương ở đâu thường có ích hơn kể lại ai cao giọng trước. Một lời xin lỗi dễ tin hơn khi lần sau hai người có thể dừng đúng lúc.',
  'Giúp anh chị em lúc khó là điều đáng quý. Nếu phải dùng tiền chung, nên thống nhất trước khoản có thể cho hẳn để sau này việc đòi nợ khỏi biến thành nỗi khó xử của hai người.',
];

const topics = [
  [
    'Khi tự quyết một việc lớn',
    'Có những việc mình tự làm được, nhưng người khác cũng phải sống với kết quả. Hãy kể cho họ nghe dự tính khi vẫn còn kịp đổi ý.',
    'Nếu muốn nghỉ việc, trước hết hãy nói về điều khiến mình muốn đi. Người thân nghe được nỗi mệt của bạn thường dễ cùng bạn tính đường hơn khi chỉ nhận được tin bạn đã nghỉ.',
  ],
  [
    'Cha mẹ và con đã lớn',
    'Người thân có thể cần được nghe dự định từ sớm hơn là được nhận một món quà sau khi mọi việc đã xong.',
    'Thay vì nhận lời về mỗi cuối tuần rồi thường xuyên lỡ hẹn, hãy chọn một buổi có thể giữ đều. Một cuộc điện thoại báo trước cũng giúp cha mẹ khỏi sửa soạn cả bữa cơm rồi ngồi đợi.',
  ],
  [
    'Những lúc lòng không yên',
    'Khi cứ nghĩ mãi về cùng một chuyện, điều làm mình mệt thường là cảm giác còn mắc nợ ai đó.',
    'Nếu đã xin lỗi và sửa phần mình làm sai, hãy để người kia có thời gian nguôi. Việc nhắc lại mỗi tối đôi khi khiến cả hai phải sống lại điều đã qua.',
  ],
  [
    'Chỗ ở và tiền dành cho nhà cửa',
    'Một căn nhà vừa túi tiền vẫn có thể khiến cả nhà kiệt sức nếu mỗi ngày phải đi xa thêm hai tiếng.',
    'Trước khi đặt cọc, hãy tính cả tiền sửa, đường đi học và buổi tối ai có thể về sớm. Thử đi tuyến đường ấy một hôm trời mưa sẽ cho một câu trả lời rất thật.',
  ],
  [
    'Công việc và đường tiến thân',
    'Được giao nhiều việc dễ khiến mình tưởng đã được tin cậy hơn. Điều đáng nhìn kỹ là mình có được tự quyết và được ghi nhận phần đã làm hay chưa.',
    'Khi được nhờ phụ trách một nhóm, hãy bàn cả việc cũ sẽ giao cho ai. Nếu tối nào cũng phải về làm nốt phần cũ, chức danh mới rất dễ lấy mất thời gian cần để học nghề.',
  ],
  [
    'Bạn bè và người cùng làm',
    'Càng thân càng dễ bỏ qua chuyện chia công, đến lúc một người bận thì phần việc của họ âm thầm chuyển sang người kia.',
    'Ví dụ, một người tìm khách còn người kia sửa hàng trả lại. Hãy tính cả những giờ sửa ấy vào công chung, kể cả khi khách đã trả đủ tiền từ lâu.',
  ],
  [
    'Đổi môi trường, đi xa',
    'Một nơi mới đáng thử khi ở đó có người cho mình học việc thật và có đường lui nếu thấy không hợp.',
    'Trước lúc dọn đi, hãy thử làm cùng nhóm mới một việc có hạn giao. Cách họ xử lý lúc trễ hẹn thường nói rõ về nơi mình sắp đến hơn buổi gặp đầu.',
  ],
  [
    'Sức khỏe và nhịp sinh hoạt',
    'Lúc công việc dồn lại, bữa ăn và giấc ngủ thường là hai thứ bị cắt bớt đầu tiên. Đó cũng là chỗ dễ nhận ra mình đang quá sức.',
    'Hãy nhìn lại những hôm ngủ muộn vì phải chờ việc người khác gửi sang. Có khi đổi giờ bàn giao giúp được nhiều hơn cố dậy sớm. Nếu thấy bất thường về sức khỏe, nên đi khám.',
  ],
  [
    'Tiền kiếm được và tiền giữ lại',
    'Có tháng kiếm khá mà vẫn thiếu trước hụt sau vì tiền đã hứa chi đến hạn trước tiền được trả.',
    'Khi làm thêm một đơn hàng, thử ghi ngày phải mua vật liệu bên cạnh ngày khách thanh toán. Khoảng cách giữa hai ngày ấy mới là số ngày mình phải tự lo vốn.',
  ],
  [
    'Con cái và người mình dìu dắt',
    'Làm giúp một lần có thể cứu được buổi nộp bài. Làm giúp mỗi lần lại khiến đứa trẻ ngại bắt đầu khi thiếu người ngồi cạnh.',
    'Có thể cùng đọc đề, để trẻ tự chọn câu làm trước rồi quay lại khi trẻ đã thử. Lần sau hãy ghi nhận chỗ em tự nhận ra lỗi, dù điểm chưa cao.',
  ],
  [
    'Tình yêu và đời sống chung',
    'Lúc một người vừa kể chuyện buồn, người kia đã vội tìm cách giải quyết. Cả hai đều quan tâm nhưng người kể vẫn thấy mình phải chịu một mình.',
    'Một câu như “Anh muốn nghe em kể hết rồi mình cùng tính” cho người kia thời gian nói điều còn ngại. Khi đã hiểu nhau, hãy nhận giúp một việc cụ thể trong ngày.',
  ],
  [
    'Anh chị em và việc nhà',
    'Người ở gần thường làm nhiều việc vụn đến mức người ở xa khó thấy hết. Tiền gửi về chưa chắc bù được những buổi phải xin nghỉ.',
    'Người ở xa vẫn có thể gọi đặt lịch, lo giấy tờ và dành một cuối tuần về thay. Người ở gần nhờ vậy có một ngày nghỉ mà khỏi phải đứng ra thu xếp cho chính mình.',
  ],
];
// Continue the same story with everyday examples. The annotated text stays intact.
const stories = cases.map((x) => x.slice(1));
stories[2][0] =
  'Có nhà giữ đủ ngày giỗ, ngày lễ mà con cháu về đến cửa đã ngại. Có nhà mỗi người sống một nơi, hễ ai lỡ bước đều biết mình có chỗ để quay về. Sự yên lòng ấy đến từ những lần người trong nhà chịu ngồi nghe nhau khi có chuyện khó nói.';
stories[3][0] =
  'Căn nhà có thể đáng giá mà ở bất tiện, cũng có thể vừa vặn với nếp sống nhưng khó bán khi cần chuyển đi. Lúc tính chuyện ở lâu, hãy dành một buổi xem cả những việc rất nhỏ, như chỗ phơi đồ mùa mưa và đường lên xuống của người lớn tuổi.';
stories[6][0] =
  'Có người ở nhà ít nói vì ai cũng đã biết ý, đến chỗ mới lại được tin nhờ biết giải thích cặn kẽ. Có người quen được nâng đỡ, khi đi xa mới nhận ra mình còn thiếu một nghề để có thể tự tìm việc ở bất cứ đâu.';
stories[7][2] =
  'Nếu đã chia lại việc, có đủ giờ nghỉ mà vẫn thấy mệt kéo dài, nên đi khám. Ngày giờ sinh không cho biết một người mắc bệnh gì.';
stories[8][0] =
  'Một cửa hàng đông khách có khi vẫn thiếu tiền trả lương cuối tháng. Hàng đã giao mà tiền chưa về, vốn lại nằm trong đợt hàng mới. Trong trường hợp ấy, bán thêm một đơn trả chậm có thể khiến chủ nhà phải đi vay thêm.';
stories[9][0] =
  'Với con cái, học trò hay người mới vào nghề, chỗ khó nhất của người đi trước là đã thấy trước một sai sót, lại biết người sau chỉ thật sự học được khi có dịp tự làm và tự sửa.';
const join = (...p) => p.filter(Boolean).join('\n\n');
const born = (c) => c.normalized.effective.year;
const trait = (c, i) =>
  focus(c, house(c, ids[0]))
    .map((s) => portraits[s.ref][i])
    .join(' và ');
const row = (title, ...text) => ({ title, text: join(...text) });
const sample = (p, a) => scenes[p.id][a < 18 ? 0 : a < 35 ? 1 : a < 60 ? 2 : 3];
const span = (c, p) =>
  p.decade.map((a) => born(c) + a - 1).join('–') + ' (' + p.decade.join('–') + ' tuổi mụ)';
export function everyday(pages, charts, labels, family, year, dates, order, colors) {
  const group = charts.length > 1;
  const each = (fn, label = (_, j) => labels[j], clauses = false) => {
    const unique = new Map();
    charts.forEach((c, j) => {
      const t = fn(c, j).trim();
      if (!t) return;
      for (const line of clauses && group ? t.split(/(?<=\.) /) : [t]) {
        if (!unique.has(line)) unique.set(line, []);
        unique.get(line).push(label(c, j));
      }
    });
    return join(
      ...Array.from(
        unique,
        ([t, names]) =>
          (group
            ? (names.length > 2
                ? names.slice(0, -1).join(', ') + ' và ' + names.at(-1)
                : names.join(' và ')) + ' · '
            : '') + t,
      ),
    );
  };
  const months = monthsAt(year, dates);
  const decades = charts.map((c) => [...c.palaces].sort((a, b) => a.decade[0] - b.decade[0]));
  const leads = [
    (family
      ? 'Một việc trong nhà thường có nhiều người lo theo những cách khác nhau.'
      : group
        ? 'Khi hai người cùng lo cho nhau, người tính trước hàng tháng có thể thấy người kia quá thản nhiên. Người còn lại có khi chỉ đang đợi một lời nhờ cụ thể.'
        : 'Có khi chính điều giúp bạn tiến xa trong công việc lại làm bạn mệt nhất khi về nhà.') +
      ' Mười đoạn đầu tóm những điều đáng lưu ý. Mỗi đoạn dẫn tới một câu chuyện cụ thể ở phần hai.',
    'Đây là những tình huống để hiểu cách một người học tự lập, từ chuyện nhỏ trong nhà đến lần đầu muốn đi theo ý mình. Ký ức thật của mỗi người vẫn là điều đáng tin hơn cả.',
    'Mỗi “cung” là một mặt đời sống. Chẳng hạn, khi đổi nghề, cả thu nhập, giờ về nhà lẫn thời gian dành cho người thân đều có thể thay đổi. Đọc các mặt ấy cùng nhau sẽ thấy cái giá của từng lựa chọn.',
    'Mỗi đại vận là một chặng mười năm. Tuổi mụ tính năm sinh là một tuổi, sang Tết âm lịch thêm một tuổi.' +
      (group
        ? ' Các năm cùng liên quan đến một việc được đặt cạnh nhau để dễ so sánh giữa các thành viên. Hãy xem năm và tuổi ngay sau từng tên.'
        : ''),
    'Có những quyết định chỉ sau vài năm mới thấy được điều mình đã đánh đổi. Các ví dụ dưới đây giúp nhìn lại từng năm, không khẳng định chuyện gì đã xảy ra.',
    'Mỗi năm có một việc đáng ưu tiên, một cơ hội và một chỗ cần thận trọng. Những ví dụ này là cách diễn giải theo quan niệm dân gian. Hãy dựa vào hoàn cảnh thật khi quyết định.',
    'Phần này theo tháng âm lịch. Việc của cả năm được chia nhỏ để có thể bắt đầu ngay trong tháng. Tháng nhuận là dịp nhìn lại việc của tháng cùng số.',
    'Về sau, điều người thân nhớ lâu thường là cách mình đối xử với họ trong một ngày rất bình thường.',
  ];
  const yearPhrases = new Map();
  const used = new Set();
  function illustration(text) {
    if (used.has(text)) return '';
    used.add(text);
    return text;
  }
  function profession(k) {
    if (![4, 8, 10].includes(k)) return '';
    return each((c) => {
      const refs = focus(c, house(c, ids[k])).map((s) => s.ref - 1);
      if (k === 4)
        return join(
          'Những việc đáng thử gồm ' + refs.map((r) => careers[r]).join(' và ') + '.',
          ...refs.map((r) => workTrials[r]),
        );
      if (k === 8) return 'Cách tạo thu nhập đáng chú ý là ' + refs.map((r) => income[r]).join(' và ') + '.';
      return 'Khi gắn bó lâu dài, bạn thường mong ' + refs.map((r) => needs[r]).join(' và ') + '.';
    });
  }
  const parts = pages.slice(0, 8).map(([, rows], i) =>
    rows.map((raw, n) => {
      if (i === 0 || i === 2) {
        const k = i === 0 ? order[n] : n,
          [name, main, example] = topics[k],
          id = ids[k];
        const reading = each((c) => {
          const p = house(c, id);
          if (i === 0)
            return (
              [
                'Khi phải chọn, bạn thường biết ',
                'Trong nhà, bạn có thể ',
                'Điều giúp bạn nhẹ lòng là ',
                'Khi lo chỗ ở, bạn có thể ',
                'Trong công việc, bạn có sở trường ',
                'Khi cùng làm, bạn thường biết ',
                'Ở nơi mới, bạn có thể ',
                'Để bớt quá sức, bạn nên ',
                'Trong chi tiêu, bạn thường ',
                'Khi chỉ dẫn người khác, bạn có thể ',
                'Cách bạn vun đắp tình cảm là ',
                'Trong chuyện anh em, bạn có thể ',
              ][k] +
              choices(c, p)[0] +
              '.'
            );
          const pair =
            pairScenes[
              p.stars
                .filter((s) => s.type === 'major')
                .map((s) => s.ref)
                .sort((a, b) => a - b)
                .join(',')
            ];
          const extra = pair && (p.tuan || p.triet) ? pair[p.tuan && p.triet ? 2 : p.triet ? 1 : 0] : '';
          const caution = group ? '' : 'Điều cần tránh là ' + costs[k] + '.';
          return [describe(c, p), caution, extra].filter(Boolean).join(' ');
        }, undefined, i === 2);
        const ties = [];
        if (group && i === 2)
          for (let a = 0; a < charts.length; a++)
            for (let b = a + 1; b < charts.length; b++) {
              if (k !== (family ? 11 : 10)) continue;
              const x = choices(charts[a], house(charts[a], id))[0],
                z = choices(charts[b], house(charts[b], id))[0];
              ties.push(
                labels[a] +
                  ' và ' +
                  labels[b] +
                  '. ' +
                  (x === z
                    ? 'Cả hai cùng thiên về việc ' +
                      x +
                      '. Hai người có thể cùng bắt tay vào một phần mà bỏ quên phần còn lại. Hãy giao cho một người làm trước, người kia xem lại chỗ còn thiếu.'
                    : labels[a] +
                      ' có xu hướng ' +
                      x +
                      ', còn ' +
                      labels[b] +
                      ' lại thiên về việc ' +
                      z +
                      '. ' +
                      (illustration(
                        'Khi bàn việc chung, mỗi người nên kể điều mình sợ sẽ bị bỏ sót trước khi chọn cách làm.',
                      ) || '')),
              );
            }
        return i === 0
          ? row(name, main, reading)
          : row(
              name,
              group ? (family ? home : love)[k] : example,
              reading,
              group && 'Điều cần tránh là ' + costs[k] + '.',
              contrasts[k],
              profession(k),
              otherSide(k),
              each((c) => {
                const p = house(c, ids[(k + 6) % 12]);
                return (
                  [
                    'Ở nơi chưa có ai quen biết, bạn có thể ',
                    'Để còn sức chăm lo lâu dài, bạn nên ',
                    'Khi thu xếp chi tiêu, bạn có thể ',
                    'Lúc hướng dẫn người nhỏ tuổi, bạn nên ',
                    'Để giữ sự gần gũi, bạn có thể ',
                    'Khi bàn với anh chị em, bạn nên ',
                    'Lúc tự cân nhắc đường đi, bạn có thể ',
                    'Trong chuyện với cha mẹ, bạn có thể ',
                    'Để lòng được nhẹ hơn, bạn có thể ',
                    'Khi thu xếp chỗ ở, bạn nên ',
                    'Về phía công việc, bạn có thể ',
                    'Khi cần hợp sức, bạn có thể ',
                  ][k] +
                  choices(c, p)[0] +
                  '.'
                );
              }),
              ...ties,
              ...stories[k],
              decisions[k],
              (!group || family) && followThrough[k],
              group && togetherScenes[k],
              counsel(house(charts[0], id)),
            );
      }
      if (i === 1)
        return row(
          ['Tự làm một việc nhỏ', 'Khi bị hiểu lầm', 'Lần đầu chọn đường riêng'][n],
          [
            'Có đứa trẻ thích phụ người lớn nhưng hễ bị giành làm thay thì bỏ đi. Điều em muốn thử là cảm giác tự mình làm được từ đầu đến cuối. Một chiếc áo gấp chưa thẳng vẫn có thể để em tự cất.',
            'Một lần bị trách oan trước mặt bạn bè có thể khiến trẻ thôi kể chuyện ở lớp. Nếu đã lỡ trách nhầm, lời xin lỗi nên được nói ngay trước những người từng nghe lời trách. Trẻ nhờ vậy biết mình có thể nói thật mà vẫn được bênh vực.',
            'Khi con muốn bỏ một lớp học, người lớn thường tiếc học phí. Có khi điều con ngại là phải trở lại sau một lần làm bài kém. Hãy để con thử thêm một buổi có người hướng dẫn rồi mới bàn chuyện nghỉ hẳn.',
          ][n],
          each(
            (c) =>
              [
                'Từ nhỏ có thể đã ' + trait(c, 0) + '.',
                'Lúc bất đồng trong nhà, bài học đầu tiên là ' +
                  ageLine(c, house(c, ids[1]), 10) +
                  '. Lớn lên, điều ấy còn cần trong tình cảm, nhất là khi phải ' +
                  trait(c, 2) +
                  '.',
                'Đến tuổi tự lập, bạn có thể ' +
                  ageLine(c, house(c, ids[4]), 19) +
                  '. Sau này khi đã vững nghề, điều khó hơn là ' +
                  trait(c, 1) +
                  '.',
              ][n],
          ),
          n === 0 &&
            'Người lớn có thể cho trẻ tự chọn một việc nhỏ rồi đợi em làm trọn, kể cả khi tự tay làm thay sẽ nhanh hơn.',
          growing[n],
        );
      if (i === 3)
        return row(
          [
            'Tập tự lập',
            'Chọn nghề và bạn đồng hành',
            'Gây dựng cuộc sống riêng',
            'Khi nhiều người cùng cần mình',
            'Chọn việc đáng giữ',
            'Chia lại trách nhiệm',
            'Sống theo nhịp của mình',
            'Giữ gần người thân',
            'Điều để lại',
          ][n],
          scene(n),
          each(
            (c, j) => {
              const p = decades[j][n],
                a = p.decade[0],
                prev = decades[j][n - 1];
              return (
                (group ? '' : span(c, p) + '. ') +
                (prev
                  ? 'Ở chặng trước, bạn đã có dịp ' +
                    ageLine(c, prev, a - 1) +
                    '. Sang tuổi ' +
                    a +
                    ', bạn nên '
                  : 'Điều đáng tập ở chặng đầu là ') +
                ageLine(c, p, a + 4) +
                '.'
              );
            },
            (c, j) => labels[j] + ' ' + span(c, decades[j][n]),
          ),
          ...charts.map((c, j) => {
            const p = decades[j][n];
            const tip = illustration(sample(p, p.decade[0] + 4));
            return tip && (group ? labels[j] + ' · ' : '') + tip;
          }),
          ...(n ? turns[n - 1] : []),
          each((c, j) => returnVisit(c, decades[j][n].decade[0])),
          ...decadeExamples(charts, labels, decades, n, yearPhrases),
        );
      if (i === 4 || i === 5) {
        const y = year + n - (i === 4 ? 3 : 0);
        const past = year && i === 4 && group
          ? orderedExamples(labels, j => annual(charts[j], y, year, illustration))
          : null;
        return year
          ? row(
              String(y),
              each((c, j) => past ? past[j] : annual(c, y, year, illustration)),
              group &&
                charts.some((c) => valid(y - born(c) + 1) && y - born(c) + 1 >= 21) &&
                sharedYears[i === 4 ? n : n + 3],
            )
          : raw;
      }
      if (i === 6) {
        const d = months[n];
        if (!d) return raw;
        return row(
          'Tháng ' + d.month + (d.leapMonth ? ' nhuận' : '') + ' âm lịch năm ' + d.year,
          each((c) => {
            const r = monthlyPosition(c, d);
            if (!r) return 'Tháng này ngoài khoảng tuổi có thể đọc.';
            const { a, p } = r;
            if (a.age < 6) {
              const k = ids.indexOf(p.id);
              return d.leapMonth
                ? 'Tháng nhuận, hãy để ý phản ứng của em khi người nhà ' + firstStep(k) + '.'
                : 'Người chăm em có thể ' + firstStep(k) + '.';
            }
            const opening = n === 0 || months[n - 1].year !== d.year;
            return [
              monthStory(c, r, d, opening, ageLine(c, p, a.age), illustration),
              !d.leapMonth && illustration(sample(p, a.age)),
            ]
              .filter(Boolean)
              .join(' ');
          }),
          ...charts.map((c, j) => {
            const r = monthlyPosition(c, d);
            if (!r || r.a.age < 18) return '';
            const exercise = illustration(monthPractice[ids.indexOf(r.p.id)]);
            return exercise && (group ? labels[j] + ' · ' : '') + exercise;
          }),
        );
      }
      return row(
        ['Điều nên làm và điều dễ quá tay', 'Màu sắc, hướng và tuổi theo dân gian', 'Những năm về sau'][n],
        each((c) => {
          const m = house(c, ids[0]),
            r = principal[focus(c, m)[0].ref],
            b = c.yearBranch;
          return [
            'Bạn có sở trường ' +
              r[0] +
              '. Lúc bận, dễ ' +
              r[1] +
              '. Hãy tập ' +
              r[3] +
              '.',
            'Tuổi ' +
              chi[b] +
              '. Màu và hướng thường được nhắc đến là ' +
              colors[c.natalElement] +
              '. Dân gian xem các tuổi ' +
              chi[(b + 4) % 12] +
              ', ' +
              chi[(b + 8) % 12] +
              ' và ' +
              chi[(13 - b) % 12] +
              ' là dễ hòa hợp, tuổi ' +
              chi[(b + 6) % 12] +
              ' là dễ bất đồng.',
            'Thuở nhỏ, bạn có thể đã ' +
              trait(c, 0) +
              '. Đến khi tóc bạc, niềm vui lại nằm ở chỗ biết ' +
              trait(c, 3) +
              '.',
          ][n];
        }),
        n === 0 && each((c) => closing[ids.indexOf(c.palaces[overlay(c, c.yearStem)[3].branch].id)]),
        n === 2 && each((c) => laterLife(focus(c, house(c, ids[2]))[0].ref)),
        n === 1
          ? 'Đây là phong tục để tham khảo. Chọn nhà còn cần xem đường đi, ánh sáng và khả năng chi trả. Chọn người đồng hành thì hãy nhìn cách họ giữ lời lúc khó khăn.'
          : n === 2
            ? 'Khi về già, có những việc bạn muốn tự làm dù người khác làm nhanh hơn. Nếu sống một mình, bạn có thể hẹn một người tin cậy gọi vào giờ thuận tiện và bàn trước cách liên lạc khi lỡ hẹn. Nếu ở cùng người thân, hãy nói rõ lúc nào bạn muốn có người bên cạnh, lúc nào muốn được yên tĩnh. Được nhờ cậy mà vẫn tự quyết nhịp sống của mình cũng là một cách giữ lòng thanh thản.'
            : '',
      );
    }),
  );
  const end = parts[7][2];
  const last = end.text.split('\n\n');
  last.splice(
    -1,
    0,
    ...afterYears,
    'Nếu sống một mình, hãy chọn một người bạn thấy thoải mái khi nhờ vả, dù đó là bạn cũ hay người hàng xóm mới quen. Hai người có thể hẹn nhau một việc nhỏ, như thay nhau tưới cây mỗi lần đi vắng. Tình thân đôi khi được nuôi bằng những lần qua lại giản dị ấy, từ lâu trước khi ai cần một bàn tay đỡ.',
    'Nếu ở chung nhiều thế hệ, hãy dành một buổi thư thả để nghe người lớn tuổi nói rõ việc họ muốn tự lo và lúc nào cần người khác giúp. Có người cần một chuyến xe tới chợ nhưng vẫn muốn tự chọn mớ rau và trả tiền. Tôn trọng phần họ muốn giữ sẽ giúp lời đề nghị chăm sóc dễ được đón nhận hơn.',
    'Cũng có lúc người từng ngồi bên mình qua bao bữa cơm đã đi xa. Những ngày nhớ nhất chưa hẳn là ngày giỗ. Có khi chỉ là buổi sáng nhìn thấy món họ thích ngoài chợ. Nếu muốn, bạn cứ nấu món ấy, mời một người thân quen và kể một chuyện vui. Nếu hôm đó chỉ muốn ngồi yên, bạn cũng không cần cố vui cho người khác yên lòng.',
  );
  end.text = join(...last);
  // Do not print a long example twice when members share a pattern.
  const seenExamples = new Set();
  for (const rows of parts)
    for (const part of rows) {
      const paragraphs = part.text.split('\n\n');
      part.text = paragraphs
        .filter((line, j) => {
          if (j === 0 || line.length < 90) return true;
          if (seenExamples.has(line)) return false;
          seenExamples.add(line);
          return true;
        })
        .join('\n\n');
    }
  readingPaths(parts, charts, labels, year, decades);
  // Link by lunar year, including the extra month and the turn at Tết.
  for (const [n, item] of parts[6].entries()) {
    const date = months[n];
    if (!date || !year || !charts.some((c) => monthlyPosition(c, date))) continue;
    const ch = date.year < year ? 4 : 5;
    const index = date.year - year + (ch === 4 ? 3 : 0);
    const target = parts[ch][index];
    if (target && target.title === String(date.year)) item.paths = [{ ch, n: index, names: [] }];
  }
  Object.defineProperty(pages, 'plain', { value: { parts, leads } });
  return pages;
}
