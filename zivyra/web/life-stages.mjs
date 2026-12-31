// Original examples for the nine displayed decades. These are editorial choices, never chart inputs.
import { ids, focus } from './essays.mjs';
import { house, majors } from './reading.mjs';
import { vn } from './labels.mjs';
import { names } from '../src/vn-tables.mjs';

// A recurring trait of Mệnh, first at home, then in work, intimacy and retirement.
const portraits = [
  null,
  [
    'thích chia việc cho cả nhóm',
    'trao cho người khác quyền quyết cả cách làm',
    'để người cùng sống được đổi cả một dự tính đã bàn',
    'nhìn học trò làm khác mình mà vẫn giữ được lòng tin',
  ],
  [
    'để ý ngay khi người lớn xử hai anh em khác nhau',
    'giữ nguyên tắc cả lúc người xin ngoại lệ là chỗ thân',
    'nói rõ điều mình thấy bất công trước khi thành lạnh nhạt',
    'để lại một nếp xử sự công bằng trong nhà',
  ],
  [
    'dễ hòa vào cuộc chơi của bạn',
    'giữ được lời hẹn cả khi công việc đã hết phần thú vị',
    'dám nói điều khó nghe khi cả hai còn vui vẻ',
    'giữ một thú vui có bạn cùng làm đều đặn',
  ],
  [
    'quý món đồ do chính tay mình làm ra',
    'tính đủ cả công của mình khi định giá một việc',
    'nhận ra công chăm nom vốn chẳng có dòng nào trong sổ chi tiêu',
    'trao lại cách tính toán trước khi giao tiền của',
  ],
  [
    'hay nhận phần khó để bạn cùng chơi được vui',
    'ghi nhận người đứng khuất sau thành quả chung',
    'để người thương được chăm mình cả khi mình còn khỏe',
    'vui khi người từng được mình nâng đỡ nay đã có thể giúp người khác',
  ],
  [
    'thích tháo ra xem từng bộ phận làm việc ra sao',
    'thử một phương án đến nơi trước khi đổi sang cách mới',
    'cho nhau biết điều mình đang cân nhắc ngay cả khi chưa có lời giải',
    'kể lại cả những lần mình tính sai để người sau biết đường sửa',
  ],
  [
    'hay để dành phần ngon đến cuối bữa',
    'phân biệt khoản cần giữ với khoản nên dùng để học nghề',
    'bàn cả cách dùng tiền cho niềm vui chung',
    'cho người nhà biết thứ gì cần gìn giữ và vì sao',
  ],
  [
    'nhớ rất lâu một lời trách vô tình',
    'để người giao việc thấy cả công sức chuẩn bị âm thầm',
    'nói ra một mong muốn nhỏ thay vì chờ người kia tự hiểu',
    'giữ một góc riêng quen thuộc giữa những đổi thay của nhà cửa',
  ],
  [
    'muốn thử nhiều trò và nhanh quen bạn mới',
    'theo một mối nghề qua cả lúc ít khách',
    'dành cho người thân một khoảng thời gian riêng giữa nhiều cuộc hẹn',
    'đem những mối quen biết cũ nối người mới học với người còn say nghề',
  ],
  [
    'thường đòi nghe lý do trước khi chịu làm',
    'biết dừng tranh luận khi hai bên đã có đủ căn cứ để làm thử',
    'nghe hết nỗi buồn của người kia trước khi phân tích đúng sai',
    'kể chuyện cũ mà chừa chỗ cho con cháu có cách hiểu riêng',
  ],
  [
    'hay đứng ra giảng hòa cho bạn',
    'phân rõ trách nhiệm khi phải đứng giữa hai bên',
    'nói lên ý riêng ngay cả khi đã hiểu cả hai phía',
    'giữ tình thân mà không phải đứng ra phân xử từng việc nhỏ',
  ],
  [
    'dễ động lòng khi bạn yếu hơn bị thiệt',
    'giúp người mới tự làm lại phần sai',
    'hỏi ý người thân trước khi đứng ra lo liệu hộ',
    'để người trẻ tìm đến xin lời bàn khi họ thật sự cần',
  ],
  [
    'muốn tự thử trước khi nhờ người lớn giúp',
    'báo trước rủi ro cho những người cùng chịu trách nhiệm',
    'chậm lại một nhịp để hai người kịp cùng chọn',
    'tự chọn việc muốn làm và biết nhận người hỗ trợ',
  ],
  [
    'hay nghĩ ra luật chơi mới giữa cuộc',
    'giữ lại phần đang chạy tốt trong lúc thử cách khác',
    'bàn trước những thay đổi có thể khiến người khác phải bắt đầu lại',
    'trao cho người sau quyền sửa cả những điều mình đã mất công gây dựng',
  ],
];
const learning = [
  'tự chọn một môn muốn theo đến cùng',
  'trình bày với cha mẹ lý do chọn trường',
  'tìm lại hứng thú sau một lần thi chưa như ý',
  'tự sắp giờ học khi nhà đông người',
  'thử một ngày làm việc thật bên người trong nghề',
  'chọn bạn học biết góp ý thẳng',
  'tập đi lại và thu xếp khi học xa',
  'để dành giờ nghỉ trong mùa thi',
  'tự lo một khoản chi có giới hạn',
  'hướng dẫn bạn làm lại một bài khó',
  'giữ lời với người thân khi bắt đầu có những mối quan hệ riêng',
  'chia đều việc nhà trong thời gian ôn thi',
];
const later = [
  'tự định đoạt nhịp sống của mình',
  'giữ lại những chuyện về cha mẹ mà lớp sau chưa được nghe',
  'duy trì một cuộc gặp khiến lòng mình thanh thản',
  'sửa chỗ ở cho thuận bước chân và thói quen hằng ngày',
  'chọn phần kinh nghiệm đáng truyền nghề',
  'giữ liên lạc với bạn cũ cả khi không còn việc chung',
  'chọn chuyến đi có đủ thời gian nghỉ',
  'nhờ người thay phiên trước khi quá sức',
  'dành riêng khoản sinh hoạt của mình trước khi giúp con cháu',
  'để người trẻ tự quyết sau khi đã nghe lời bàn',
  'dành thời giờ trò chuyện bên nhau ngoài những lúc phải chăm nom',
  'giữ tình anh em khi không còn người lớn đứng ra họp mặt',
];
const moments = [
  'Một đứa trẻ có thể nghe lời vì sợ bị mắng. Đến khi không có ai đứng cạnh, cách trẻ tự sửa một việc làm hỏng mới cho thấy bài học nào đã ở lại.',
  'Khi còn đi học, một lần đổi ý có thể chỉ tốn một buổi. Đến buổi đầu tự lập, đổi ý còn liên quan tới học phí, công sức của cha mẹ và thời gian của chính mình.',
  'Ngày mới vào nghề, người ta quý người giao cho mình cơ hội. Vài năm sau mới thấm giá trị của người chịu ngồi lại chỉ cho mình thấy một chỗ làm chưa tới.',
  'Một lời nhận việc ở ngoài đôi khi có nghĩa là một người ở nhà phải đổi cả giờ giấc. Chuyện gần gũi hay xa cách nhiều khi bắt đầu từ những lần thu xếp nhỏ như thế.',
  'Việc mình làm giỏi nhất thường cũng là việc mọi người mặc nhiên để phần mình. Đến lúc ấy, chỉ có thêm người biết làm mới thật sự san được gánh.',
  'Khi người khác có thể thay mình một ngày mà công việc vẫn trôi chảy, đó cũng là thành quả của bao năm gây dựng.',
  'Thôi giữ một chức việc có thể khiến người ta hụt hẫng nhất vào đúng giờ từng bận rộn mỗi sáng. Một cuộc hẹn đều đặn do mình chọn có thể trả lại niềm mong đợi ấy.',
  'Sống gần con cháu mà vẫn có vài việc do chính mình thu xếp là một niềm vui riêng. Người trong nhà nên để ý điều ấy trước khi làm thay vì thương.',
  'Trong những chuyện người già kể lại, điều đáng nghe đôi khi là một lần đổi ý. Nhờ biết vì sao ông bà đã chọn như vậy, người sau mới hiểu điều gì đáng giữ khi hoàn cảnh đã khác.',
];
export function thread(c, i) {
  const m = house(c, '命宫');
  const stars = focus(c, m);
  const source = majors(m).length ? 'tại Mệnh' : 'từ Thiên Di chiếu về Mệnh';
  const trait = (j) => stars.map((s) => portraits[s.ref][j]).join(' và ');
  const anchor = stars.map((s) => names[s.ref]).join(' và ') + ' ' + source;
  return [
    anchor + ' thường bộc lộ từ lúc nhỏ qua nét ' + trait(0) + '.',
    'Nét ' +
      trait(0) +
      ' từng nói ở phần tuổi nhỏ giờ gặp một thử thách khác. Người trẻ phải tự chịu phần hệ quả của lựa chọn đầu tiên.',
    'Với ' + anchor + ', bước tiến trong nghề nằm ở chỗ biết ' + trait(1) + '.',
    'Trong tình cảm, bài học riêng của người có ' + anchor + ' là ' + trait(2) + '.',
    'Điều từng giúp mình vào nghề là biết ' +
      trait(1) +
      '. Bây giờ khó hơn một bậc, phải chỉ cho người khác làm được điều đó mà vẫn có cách riêng.',
    'Từ chuyện làm ăn trở về nhà, điều đáng giữ vẫn là khả năng ' + trait(2) + '.',
    'Lúc này, ' + anchor + ' có thể tìm thấy niềm vui ở việc ' + trait(3) + '.',
    'Thuở nhỏ từng có nét ' +
      trait(0) +
      '. Về già, người nhà dễ hiểu lòng nhau hơn nếu còn nhớ cả sở thích ấy.',
    'Nhìn lại từ ' + anchor + ', phần đáng gìn giữ sau những năm bận rộn là biết ' + trait(3) + '.',
  ][i];
}
export const scene = (i) => moments[i];
export const task = (p, i, adult) =>
  (i === 1 ? learning : i >= 5 ? later : null)?.[ids.indexOf(p.id)] ?? adult;
export function transition(prev, p, i) {
  const name = vn(p.id);
  if (!prev) return 'Đại vận đầu khởi tại ' + name + '.';
  const old = vn(prev.id);
  return (
    'Từ ' +
    old +
    ' sang ' +
    name +
    ', trọng tâm chuyển từ ' +
    task(prev, i - 1, i === 1 ? 'việc hình thành tính nết' : topic(prev)) +
    ' sang ' +
    task(p, i, topic(p)) +
    '.'
  );
}
const topic = (p) =>
  [
    'việc tự quyết',
    'sự nâng đỡ của cha mẹ',
    'nếp sống tinh thần',
    'chỗ ở',
    'đường nghề',
    'người cùng làm',
    'cuộc sống bên ngoài',
    'việc dưỡng sức',
    'nguồn thu',
    'việc dìu dắt lớp sau',
    'tình cảm đôi lứa',
    'tình anh em',
  ][ids.indexOf(p.id)];

const childhood = [
  'tự chọn một việc nhỏ và làm cho đến nơi',
  'thưa với cha mẹ điều mình cần trước khi tủi thân',
  'giữ một khoảng yên tĩnh sau buổi học',
  'tự thu xếp góc học tập và đồ dùng',
  'tập làm một bài khó theo từng bước',
  'biết chia lượt và giữ lời với bạn',
  'làm quen với lớp mới mà vẫn dám nhờ người lớn giúp',
  'nhận ra khi nào cần nghỉ và báo cho người chăm sóc',
  'để dành tiền tiêu vặt cho món đồ mình muốn mua',
  'kiên nhẫn chỉ lại một trò chơi cho em nhỏ',
  'tôn trọng ý bạn kể cả khi hai bên bất đồng',
  'tự chia phần công bằng với anh chị em',
];

// These ages only select examples for a single year/month, never a boundary of a vận.
export function byAge(p, age, adult) {
  if (age < 16) return childhood[ids.indexOf(p.id)];
  return task(p, age < 21 ? 1 : age >= 60 ? 6 : 3, adult);
}
