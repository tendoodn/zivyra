// Original interpretive passages. Never move a star from its recorded house.
import { house, majors, proof, title, block, describe, marker, at } from './reading.mjs';
import { names } from '../src/vn-tables.mjs';
import { vn } from './labels.mjs';

const voices = [
  null,
  [
    'đứng ra thu xếp khi mọi người còn nhìn nhau',
    'quyết thay cả phần người khác rất muốn tự mình lựa chọn',
    'Còn điều gì mình chưa hỏi ý nhau?',
  ],
  [
    'giữ cho trọn điều đã hứa, dù chẳng còn ai nhắc',
    'nhớ rất lâu một lần thất hẹn mà chưa kịp hỏi người kia đã gặp chuyện gì',
    'Lần này lời hẹn khó giữ ở chỗ nào?',
  ],
  [
    'làm dịu câu chuyện để người đang giận còn muốn ngồi lại',
    'nói rằng mình đã nguôi khi trong lòng vẫn còn một điều tủi',
    'Mình còn lấn cấn chuyện hôm qua, mình nói tiếp được không?',
  ],
  [
    'đỡ cho người khác một phần gánh nặng bằng việc làm cụ thể',
    'vội tính xem cần bao nhiêu tiền, bao nhiêu ngày, trong lúc người kia còn chờ một lời hỏi han',
    'Lúc này cần một người nghe hay một người cùng tính cách làm?',
  ],
  [
    'đứng về phía người gặp khó, nhất là khi họ chưa biết cậy nhờ ai',
    'dành hết buổi sáng cho việc của người ngoài, đến tối mới nhớ có người trong nhà đã chờ từ sớm',
    'Việc nào hôm nay mình nhất định dành thời giờ cho nhau?',
  ],
  [
    'nhìn ra một đường vòng khi lối đi quen thuộc đã tắc',
    'đổi phương án trong đầu mấy lượt mà quên báo cho người đang làm theo cách cũ',
    'Mình đã đổi ý ở điểm nào, và còn giữ nguyên điều gì?',
  ],
  [
    'giữ một phần dư để khi có việc gấp cả nhà còn xoay xở',
    'chờ cho thật đủ mới dám dùng đến phần đã dành dụm từ lâu',
    'Khoản mình để dành vốn là để dùng vào dịp nào?',
  ],
  [
    'nhận ra một nỗi buồn qua những đổi khác rất nhỏ trong nếp thường ngày',
    'mong người bên cạnh cũng tinh ý như mình, rồi buồn vì họ chẳng nhận ra',
    'Có chuyện gì rất nhỏ mà dạo này mình hay để bụng?',
  ],
  [
    'kéo người còn ngần ngại vào một cuộc gặp có thể mở ra nhiều điều mới',
    'nhận thêm một lời mời khi thời giờ dành cho lời hẹn cũ đã vơi',
    'Nếu nhận lời lần này, mình sẽ phải dời việc gì?',
  ],
  [
    'hỏi đến tận chỗ đôi bên đang hiểu khác nhau',
    'hỏi dồn khiến người muốn giãi bày lại ngỡ mình đang bị xét lỗi',
    'Để mình kể lại điều vừa nghe, xem mình hiểu có đúng không nhé?',
  ],
  [
    'để ý cả phần thiệt của người ít tiếng nói nhất',
    'mải đứng giữa phân xử mà bỏ quên điều chính mình mong muốn',
    'Nếu không phải đứng ra dàn hòa, mình sẽ chọn thế nào?',
  ],
  [
    'đem chuyện từng trải của mình ra đỡ người đi sau',
    'kể bài học của mình quá sớm, khi câu chuyện của người kia còn chưa kịp kể hết',
    'Chuyện của mình khác chuyện ngày trước ở chỗ nào?',
  ],
  [
    'dám nhận phần khó và chịu trách nhiệm về lựa chọn của mình',
    'tự gánh đến lúc kiệt sức rồi mới để người thân biết mình cũng cần một bàn tay',
    'Phần nào mình có thể giao hẳn cho nhau từ hôm nay?',
  ],
  [
    'nhìn ra điều đã đến lúc phải làm lại, dù từng tốn nhiều công vun đắp',
    'vội bỏ cách cũ khi người cùng đi còn chưa biết ngày mai sẽ dựa vào đâu',
    'Trong lần đổi thay này, điều gì chúng mình muốn giữ nguyên?',
  ],
];
function lens(c, id) {
  const p = house(c, id);
  const seat = majors(p).length ? p : c.palaces[p.oppositeBranch];
  const stars = majors(seat);
  const lead = stars[0];
  return {
    p,
    seat,
    stars,
    lead,
    text:
      seat === p
        ? describe(p) + ' ở ' + vn(id)
        : vn(id) + ' vô chính diệu, xét ' + describe(seat) + ' từ ' + vn(seat.id) + ' chiếu về',
    basis: proof(p) + (seat === p ? '' : ' · Đối cung ' + proof(seat)),
    gift: stars.map((s) => voices[s.ref][0]).join(', lại biết '),
    cost: voices[(stars[1] || lead).ref][1],
    ask: voices[lead.ref][2],
  };
}
const join = (...lines) => lines.filter(Boolean).join('\n\n');
const cite = (x, op) => proof(x.p) + " · Đối cung " + proof(op.p);
// The same dilemma has a different meaning to a child, a working adult and an elder.
const threads = [
  null,
  ['đứng ra gánh vác','Lúc cả nhà còn phân vân, người lên tiếng trước thường được nhẹ lòng vì cuối cùng cũng có một quyết định. Về sau chính người ấy lại dễ thấy cô độc. Ai cũng đợi mình quyết, kể cả những hôm mình chỉ muốn được hỏi xem có mệt không.','trao lại cho người khác cả quyền chọn cách làm'],
  ['giữ lời','Người coi trọng một lời đã nói thường nhớ rất rõ lúc ai đó làm mình thất vọng. Có một nỗi buồn kín hơn, ấy là lần chính mình đã cố hết sức mà vẫn phải xin người ta cho khất.','xin được sửa một lời hứa khi hoàn cảnh đôi bên đã đổi'],
  ['giữ hòa khí','Có người nghe tiếng cười trở lại trong nhà mới ăn ngon được. Cũng vì quý bữa cơm yên ấm, họ dễ nuốt xuống một câu tủi thân. Qua nhiều năm, người bên cạnh có thể thật lòng tưởng rằng chuyện ấy chưa bao giờ làm họ đau.','kể điều mình đã buồn khi hai bên còn đủ gần để lắng nghe'],
  ['tự lo lấy','Đồng tiền đầu tiên tự kiếm được có khi đáng nhớ vì từ hôm ấy, muốn mua một món nhỏ cho mẹ, mình đã có thể tự đi mua. Cái vui được tự lo cũng dễ khiến người ta thấy ngượng khi đến lượt mình cần nhờ ai đó.','đón nhận một sự giúp đỡ mà không vội tính ngày trả'],
  ['làm chỗ dựa','Được ai đó tìm đến lúc họ cùng đường là một niềm tin lớn. Sau khi việc đã qua, điều có thể làm ta chạnh lòng là lâu lắm rồi chẳng ai ghé chơi chỉ để ngồi uống với mình chén nước.','giữ những tình thân còn có chuyện để kể cả khi chẳng ai cần nhờ vả'],
  ['liệu trước mọi đường','Nghĩ trước được vài bước giúp ta tránh cho người thân nhiều phen vất vả. Phần ít ai thấy là bao nhiêu đêm mình đã sống thử trong đầu những chuyện có thể chẳng bao giờ xảy đến.','cho phép mình chọn khi vẫn còn một điều chưa biết'],
  ['gìn giữ cơ nghiệp','Khi trong nhà từng có một thứ phải chắt chiu mới mua nổi, người giữ tiền nhớ cả những lần đã bớt đi một món mình thích. Ngày đủ đầy, đôi khi thói quen dành cho ngày mai vẫn còn nguyên, dù đứa trẻ mong một chuyến đi cùng mình đã sắp lớn.','dùng một phần của dành dụm khi người mình muốn chăm lo còn ở bên'],
  ['chăm chút cho người thân','Có người chỉ nhìn đôi dép để ngoài hiên đã biết hôm nay ai về muộn. Họ nhớ từng điều nhỏ của người khác, rồi có lúc tủi vì điều mình mong nhất lại phải tự nói ra mới có người hay.','nói thành lời một điều mình cũng muốn được người khác làm cho'],
  ['đi tìm những trải nghiệm mới','Bước vào một nơi lạ, ta được gặp cả một phần con người mình mà những người quen lâu năm chưa từng biết. Cái khó đến khi những buổi gặp đã thành quen, còn tay nghề thì cần nhiều năm lặng lẽ mới chín.','ở lại qua quãng ngày công việc đã quen mà tay nghề còn non'],
  ['hỏi cho ra lẽ','Nhiều khi ta nhớ từng chữ trong một cuộc tranh luận mà quên mất người kia đã ngừng nói từ lúc nào. Có điều cần phân cho rõ ngay, cũng có điều phải đợi người trong cuộc yên lòng mới kể được tận gốc.','nghe hết câu chuyện trước khi tìm ra chỗ chưa hợp lý'],
  ['giữ sự công bằng','Đứng giữa hai người mình quý, ta thường biết bên nào đang chịu thiệt. Khó hơn cả là nhận ra phần thiệt mà chính mình đã âm thầm nhận lấy cho hai bên được yên.','tính cả công sức của mình khi chia phần cho mọi người'],
  ['che chở người đi sau','Người từng đi qua một quãng đường khổ thường muốn chỉ cho con em lối dễ hơn. Nhưng có một niềm kiêu hãnh rất trẻ mà chính mình ngày xưa cũng từng có, ấy là được về nhà báo tin con đã tự làm được rồi.','đứng đủ gần để người sau có thể quay về hỏi khi cần'],
  ['tự quyết lúc khó khăn','Trong cơn gấp, người dám quyết thường gác nỗi sợ của mình lại sau cùng. Đến lúc mọi người đã yên, có khi họ mới thấy tay mình run. Nếu chỉ kể phần gan dạ, ta sẽ bỏ sót phần người ấy đã phải chịu một mình.','cho một người mình tin biết mình cũng có lúc sợ'],
  ['làm lại từ đầu','Khi nhận ra con đường đã đi không còn hợp, điều khó nói với người nhà có lẽ là “con muốn dừng”. Mình nhớ cả khoản tiền cha mẹ đã dành, cả người từng đứng ra xin cho mình một cơ hội. Càng biết ơn, ta càng dễ nấn ná thêm một năm.','phân biệt lòng biết ơn người đã giúp mình với bổn phận phải đi mãi con đường họ từng chọn'],
];
function firstPage(c) {
  const self=lens(c,'命宫'), work=lens(c,'官禄');
  const [trait,story,growth]=threads[self.lead.ref];
  const body=c.palaces.find(p=>p.isThan);
  return join(
    'Có những lần ta nhận lời khi còn rất trẻ. Lúc ấy mình chỉ mong người ngồi đối diện yên lòng. Mãi đến một ngày, khi phải chọn giữa điều đã hứa và cuộc sống mình muốn có, ta mới hiểu lời đáp năm xưa đã theo mình xa đến đâu.',
    'Từ '+self.text+', tôi muốn cùng bạn lần theo một nét tính tình trong suốt cuốn sách này, ấy là thói quen '+trait+'.',
    story,
    self.stars.length>1 ? 'Bên cạnh '+names[self.lead.ref]+' còn có '+names[self.stars[1].ref]+'. Người có cả hai nét ấy đôi khi muốn '+voices[self.lead.ref][0]+', mà trong lòng vẫn muốn '+voices[self.stars[1].ref][0]+'. Có những quyết định phải chờ đến lúc ta hiểu cả hai nỗi niềm ấy mới thấy vì sao mình đã đắn đo lâu đến thế.' : '',
    majors(self.p).some(s=>s.ref===14) && majors(work.p).some(s=>s.ref===9) && majors(house(c,'财帛')).some(s=>s.ref===13) ? join(
      'Ở lá số này, Phá Quân ở Mệnh, Tham Lang ở Quan Lộc và Thất Sát ở Tài Bạch cùng tạo thành bộ thường gọi là Sát Phá Tham. Tôi muốn kể về ba ngôi sao ấy qua một buổi chiều trước ngày thôi việc.',
      'Giả sử bạn vừa được rủ sang làm một nghề khác. Người rủ bạn rất có duyên, việc mới nghe cũng hợp với điều bạn ao ước từ lâu. Cái hứng thú muốn gặp người mới, thử sức ở một nơi rộng hơn là một nét của Tham Lang. Còn Phá Quân hiện ra lúc bạn bất chợt nhận thấy mình đã thôi muốn sống như những người giỏi nhất ở chỗ làm cũ. Hai ý nghĩ ấy dễ đến cùng lúc, nhưng hãy thử tách chúng ra. Nếu sáng mai lời mời kia được rút lại, bạn còn muốn rời đi không?',
      'Rồi tối ấy bạn ngồi tính tiền. Tiền trọ, tiền gửi về nhà, tiền học lại nghề. Đến đây mới thấy phần của Thất Sát. Khi đã quyết, bạn có thể chấp nhận một quãng chật vật để đổi lấy quyền tự chọn đường đi. Chỉ có một khoản dễ bị bỏ quên. Nếu tháng tới bạn chưa gửi được tiền về, ai sẽ phải đứng ra bù vào?',
      'Có người đợi để dành đủ tiền mới dám nói chuyện ấy với nhà. Đến khi nói ra mới hay điều mẹ sợ nhất là con gặp khó mà cứ một mình xoay xở. Cũng có nhà thực sự đang cần khoản tiền ấy từng tháng. Muốn biết mình có thể đi xa đến đâu, có lẽ phải bắt đầu ở chính cuộc nói chuyện ta vẫn ngại nhất.'
    ) :
    'Khi đi làm, người khác có thể quý bạn vì bạn biết '+work.gift+'. Còn người sống cùng bạn lại hiểu một điều khó nhận ra ở nơi làm việc. Có những ngày bạn đã dành hết sức cho điều mình làm giỏi nhất, đến lúc về nhà chỉ còn đủ sức im lặng.',
    'Trong cách đọc Tử Vi, cung Mệnh gợi tính nết, còn cung Thân gợi nơi những lựa chọn ấy dần thành nếp sống. Trên lá số này, Thân cư '+vn(body.id)+'. Ta sẽ trở lại chuyện '+tasks[body.id][0]+' ở phần mười hai cung.',
    'Có lẽ điều phải học lâu nhất là '+growth+'. Hãy đọc những câu chuyện dưới đây như những cảnh đời có thể gặp. Chuyện nào đúng với đời mình, chỉ bạn mới biết.'
  );
}
const scenes = {
  命宫: [
    'Lần đầu đứng tên mình',
    'Có lần người ta chịu làm một việc rất khó vì nghĩ lỡ có sai thì vẫn còn người đỡ. Đến lúc tự mình ký tên, cũng việc ấy bỗng nặng tay. Giữa hai lần ấy, điều đã đổi là phần trách nhiệm mình nhận lấy.',
    'Nếu làm lại, bạn sẽ xin thêm quyền quyết định hay xin thêm một người cùng chịu trách nhiệm?',
  ],
  父母: [
    'Khi cha mẹ bắt đầu hỏi ý con',
    'Một hôm, người vẫn quen dặn dò lại gọi sang hỏi con nên thu xếp một việc thế nào. Đứa con có thể vội vàng làm thay cho tiện. Người lớn tuổi có khi chỉ mong được nghe cho hết mối lo rồi tự chọn.',
    'Trước khi thu xếp hộ, thử hỏi người nhà muốn giữ lại phần nào để tự tay làm.',
  ],
  福德: [
    'Ngày thảnh thơi đầu tiên',
    'Vừa thu xếp xong một chuyện lớn, có người đã lật sổ tìm việc kế tiếp. Mấy ngày rỗi bỗng khó chịu hơn những hôm tất bật. Khi ấy mới biết trong lòng mình đã quen lấy sự bận bịu làm nơi nương tựa.',
    'Có việc gì bạn vẫn muốn làm cho dù chẳng cần kể với ai rằng mình đã làm xong?',
  ],
  田宅: [
    'Căn phòng để trống',
    'Trong nhà còn một khoảng trống, người muốn dành làm chỗ học, người tính kê thêm giường đón ông bà. Bàn chuyện kê đồ một hồi, mới hay điều khó nói nhất là ai sẽ chăm người thân và ai phải nhường giờ nghỉ.',
    'Thử hình dung một ngày bình thường sau khi dọn về. Ai được gần việc hơn, ai phải đi xa hơn?',
  ],
  官禄: [
    'Khi người ta giao thêm việc',
    'Một người làm nghề giỏi thường được mời trông coi cả nhóm. Ngày đầu nhận việc mới, họ vẫn đến sớm làm hộ từng phần khó. Vài tháng sau ai cũng quen chờ, còn nghề mình yêu lại chẳng mấy lúc được chạm tay.',
    'Bạn muốn giỏi nghề hơn hay muốn người khác có thể làm được điều mình từng phải tự gánh?',
  ],
  仆役: [
    'Người ở lại lúc phải sửa sai',
    'Khi việc xuôi, ai cũng nhớ người đem mối làm ăn tới. Đến lúc phải gọi lại xin lỗi khách, cái tên đáng nhớ đôi khi là người chịu ngồi bên mình dò từng chỗ sai. Hai thứ ân tình ấy giúp ta ở hai đoạn đường khác nhau.',
    'Trong lần hợp tác tới, nên bàn từ đầu xem ai sẽ nhận phần khó nói nếu việc không thành.',
  ],
  迁移: [
    'Ra khỏi chỗ quen',
    'Ở chỗ cũ, một câu nói tắt cũng có người hiểu. Sang chỗ mới, phải giải thích từ đầu điều mình từng cho là hiển nhiên. Cái bỡ ngỡ ấy hóa ra giúp ta nhận ra phần nào trong thành quả cũ là nhờ người chung quanh.',
    'Có thói quen nào từng giúp mình ở nơi cũ nhưng nay cần xin người mới góp ý?',
  ],
  疾厄: [
    'Một khoảng nghỉ bị lấy mất',
    'Đôi khi giờ ngủ chẳng đổi mà buổi tối không còn thảnh thơi. Bữa cơm vừa dọn xong đã phải trả lời tin nhắn, cuối tuần vẫn để tai nghe điện thoại. Muốn hiểu mình mệt ở đâu, hãy kể lại một ngày như thế cho thật đủ.',
    'Một khoảng nghỉ chỉ có thật khi đã có người nhận việc trong lúc mình vắng. Đây là lời bàn về nếp sống, không dùng để luận bệnh.',
  ],
  财帛: [
    'Phần tiền chưa cầm được',
    'Sổ ghi tháng này làm được nhiều hơn, vậy mà tới kỳ vẫn phải xoay. Có khi lời nằm ở món khách còn hẹn, trong khi tiền công và tiền nhà đã đến ngày trả. Chỗ khó của người có nghề đôi khi nằm ở lúc mở lời đòi phần mình đáng nhận.',
    'Nếu ngày thanh toán lùi một tháng, lời hứa nào trong nhà sẽ bị ảnh hưởng trước?',
  ],
  子女: [
    'Lần đầu người sau làm khác mình',
    'Người dạy nghề đứng bên nhìn học trò chọn một cách làm lâu hơn. Chỉ cần đưa tay là sửa được ngay. Nhưng nếu lần nào cũng sửa hộ, người học sẽ không có dịp tự nhận ra vì sao một đường đi lại dài.',
    'Hãy phân biệt một lỗi có thể cho phép làm lại với một việc buộc người lớn phải can thiệp để giữ an toàn.',
  ],
  夫妻: [
    'Một người về muộn',
    'Có khi đôi bên cãi nhau về một bữa cơm nguội. Người trở về nhớ mình đã cố xong việc để kịp về nhà. Người ở nhà lại nhớ cả một buổi cứ nghe tiếng xe là ngẩng lên. Hai người cùng mong buổi tối ấy, mỗi người nhớ một nỗi khác nhau.',
    'Nếu phải về muộn lần nữa, ngoài báo giờ, bạn có thể cho người đợi được tự do thu xếp buổi tối của họ bằng cách nào?',
  ],
  兄弟: [
    'Sau một bữa giỗ',
    'Khi khách đã về, người góp tiền có thể nghĩ việc nhà đã xong. Người đứng bếp còn một chậu bát, người đi xa còn chuyến xe đêm. Muốn tính cho công bằng, phải kể được cả những phần ít ai nhìn thấy ấy.',
    'Có việc nào năm nào cũng mặc nhiên giao cho một người chỉ vì từ trước đến giờ họ vẫn làm tốt?',
  ],
};
// Follow one household through the twelve houses. The scenes are illustrative.
function lifeScene(c, v) {
  const own = lens(c, '命宫'), work = lens(c, '官禄'), bond = lens(c, '夫妻');

  const [trait,,growth] = threads[v.lead.ref];
  const echo = work.seat === bond.seat;
  const story = {
    命宫: [
      'Thử hình dung bạn đang cầm bút trước một tờ giấy nhận việc. Có một người từng nâng đỡ bạn đứng đợi bên ngoài. Nếu đặt bút xuống, bạn sẽ nhẹ lòng vì từ nay có thể tự nuôi mình. Nếu xin thêm một ngày để nghĩ, có khi cả đêm ấy bạn chỉ lo người đứng ngoài tưởng mình phụ lòng họ.',
      'Tôi muốn dừng ở chuyện '+trait+'. Người khác thường biết bạn qua những lần bạn đã làm được một việc khó. Chỉ mình bạn nhớ trước khi nhận lời, mình đã sợ mất điều gì. Có khi chính nỗi sợ ấy, chứ đâu phải lòng ham thành đạt, đã khiến ta đi rất xa.',
      'Về sau, khi đã có thể tự lựa chọn, điều khó hơn cả ký tên lần đầu là '+growth+'.',
    ],
    父母: [
      'Nhớ lại người đứng đợi ngoài cửa. Giả sử đó là cha bạn. Hai mươi năm trước ông đưa con đi xin việc. Hai mươi năm sau, cũng hai cha con ngồi chờ tới lượt làm giấy tờ, lần này ông đưa kính cho con đọc hộ.',
      'Trong nhà, một cách để tỏ lòng thương là '+v.gift+'. Nhưng từ chỗ đọc hộ đến chỗ quyết hộ chỉ cách nhau một câu nói. “Cha cứ ký đi, con xem hết rồi” có thể giúp ông đỡ mỏi mắt, cũng có thể làm ông ngại hỏi điều mình còn băn khoăn.',
      'Có những lúc báo đáp được công cha mẹ chỉ là ngồi lâu hơn một chút, đọc lại điều vừa đọc, rồi chờ nghe một ý kiến khác hẳn ý mình.',
    ],
    福德: [
      'Cái bận cho ta một câu trả lời rất nhanh mỗi khi tự hỏi mình có ích gì. Đến ngày chẳng ai cần nhờ, câu hỏi vẫn còn đó. Có người vì vậy mà thấy một chiều chủ nhật dài hơn cả tuần làm việc.',
      'Ở bạn, thói quen '+trait+' có thể đã được người nhà quý từ lâu. Thử nhớ một người vẫn thích ngồi với bạn ngay cả những hôm bạn chẳng giúp họ được việc gì. Ở cạnh người ấy, mình được phép vụng về đến đâu?',
      'Đó cũng là một cách hiểu chữ phúc. Sau một lần làm hỏng việc, vẫn có nơi để trở về mà không phải kể ngay mình định sửa sai thế nào.',
    ],
    田宅: [
      'Nếu chỉ nhìn diện tích, khoảng trống ấy đủ đặt một chiếc giường. Người muốn kê bàn học lại nhớ hồi nhỏ mình phải ngồi viết bài bên mâm cơm, đến bữa ai cũng đợi mình dọn sách. Mỗi người đang thu xếp cho một người thân, đồng thời cũng đang sửa một điều từng thiếu trong căn nhà cũ.',
      'Khả năng '+v.gift+' sẽ có ích nếu bạn chịu nghe cả hai câu chuyện. Chỗ khó là khi mình đã nghĩ ra một cách rất chu đáo mà người được lo cho lại mong một điều giản dị hơn.',
      'Biết đâu ông bà chỉ muốn ở lại vài đêm mỗi tháng. Câu trả lời có thể thay đổi cả căn phòng, nếu người được hỏi còn thấy mình có quyền từ chối.',
    ],
    官禄: [
      'Có một ngày đáng nhớ trong đời người làm nghề. Một người trẻ đem đến cho bạn món hàng bị khách trả lại. Bạn nhìn qua đã biết sai ở đâu. Tự sửa mất mười phút. Để người ấy tìm ra lỗi có khi mất cả buổi. Chiều nay bạn lại đã hẹn về sớm.',
      'Trong công việc, bạn có thể được tin vì biết '+v.gift+'. Cái giá ít ai thấy là mỗi lần bạn làm thay cho kịp, lần sau người ta càng có lý do đợi bạn. Lâu dần, chính người làm giỏi nhất lại là người khó xin nghỉ nhất.',
      echo ? 'Cung nghề nghiệp và cung tình duyên ở đây cùng được đọc từ một phía. Bởi vậy, hãy nhìn cả người ở nhà. Bao nhiêu lần họ đã thu xếp lại buổi tối để bạn có thể giữ chữ tín với khách?' :
        'Ở nhà, cách bạn vun đắp tình cảm lại có phần riêng. Bạn biết '+bond.gift+'. Người thương có thể rất quý điều đó mà vẫn buồn vì đã lâu hai người chưa có một tối thảnh thơi.',
      'Trước khi nhận chức mới, thử hỏi người giao việc có dành cho bạn buổi chiều để dạy nghề hay chỉ tính số hàng làm xong. Câu trả lời ấy cho biết nhiều về những năm sắp tới của bạn ở đây.',
    ],
    仆役: [
      'Sau cuộc gọi xin lỗi khách, có người ở lại đến khuya để sửa hàng. Có người về đúng giờ, sáng hôm sau mang đến một cuốn sổ ghi những lần cả nhóm đã gặp lỗi ấy. Ta thường cảm động trước người ở lại. Phải qua vài tháng mới biết giá trị của cuốn sổ.',
      'Nếu quen '+trait+', có lẽ bạn có tiêu chuẩn riêng về thế nào là một người đáng tin. Tiêu chuẩn ấy đã từng giúp bạn chọn đúng người. Nó cũng có thể khiến bạn nhìn thiếu phần đóng góp của một người làm khác mình.',
      'Ngày chia tiền công là dịp thử lại tình bạn. Người tránh được cho cả nhóm mười lần thức khuya có được nhớ đến như người đã thức cùng mình một đêm?',
    ],
    迁移: [
      'Ngày đầu ở nơi lạ, có thể bạn nhớ nhất một chuyện rất nhỏ. Ở chỗ cũ, gặp một đơn hàng khó, bạn biết ngay nên kéo ghế ngồi cạnh ai. Sang đây, đến việc nhờ chỉ chỗ để đồ cũng phải ngập ngừng.',
      own.seat===v.seat ? 'Mệnh và Thiên Di cùng được soi từ một nhóm sao. Nét quen thuộc là '+trait+'. Khi những người vốn hiểu ý mình đều vắng mặt, ta mới thấy rõ nét ấy đã giúp mình tự đứng vững thế nào.' :
        'Trong lòng bạn vốn coi trọng chuyện '+threads[own.lead.ref][0]+'. Người mới gặp lại có thể nhớ bạn trước tiên vì bạn biết '+v.gift+'. Có khi mất nhiều năm ở bên nhau, họ mới hiểu phía sau điều họ trông thấy buổi đầu.',
      'Về sau, lúc thấy một người mới lúng túng ngoài cửa, bạn có thể kéo ghế mời họ ngồi. Một nơi xa lạ thành chỗ quen đôi khi bắt đầu từ cử chỉ nhỏ ấy.',
    ],
    疾厄: [
      'Một buổi tối đem việc về, mình còn nhớ đó là ngoại lệ. Đến khi trong nhà ai cũng tự động hạ nhỏ tiếng mỗi lần mình mở máy, cả nhà đã đổi nếp sống từ lúc nào.',
      'Người quen '+trait+' có thể thấy khó chịu khi để việc dang dở. Vậy mà có những việc càng mệt càng phải làm đi làm lại. Nhớ lại một ngày bạn còn đủ sức để ngồi nghe trọn câu chuyện của người thân. Hôm ấy có ai chia bớt việc, hay bạn đã tự cho phép mình dừng sớm?',
      'Phần này chỉ bàn về nếp sinh hoạt. Khi có dấu hiệu sức khỏe khiến bạn lo, hãy kể với người có chuyên môn những gì mình thực sự đang trải qua.',
    ],
    财帛: [
      'Còn nhớ món hàng bị trả lại ở phần nghề nghiệp? Giả sử khách đã nhận hàng sửa xong nhưng xin khất tiền. Người dạy bạn vào nghề cũng là người đặt đơn ấy. Bây giờ chỉ một cuộc gọi đòi tiền lại khó hơn cả buổi ngồi sửa hàng.',
      'Một bên là tình nghĩa, một bên là tiền công của người đã thức khuya cùng mình. Trong cách lo liệu tiền bạc, bạn có thể '+v.gift+'. Điều cần giữ chừng mực là đừng để người khác phải ứng tiền cho sự nể nang của mình.',
      'Đôi khi cách giữ được cả hai mối quan hệ là nói thật với khách rằng cuối tuần mình phải trả công, xin họ thanh toán trước đúng phần ấy. Người ta còn có thể giúp nhau khi biết rõ nhau đang khó ở đâu.',
    ],
    子女: [
      'Người học trò ngày trước giờ có thể chỉ ra một lỗi mà chính thầy đã bỏ sót. Có một thoáng rất ngắn trước khi người thầy cất tiếng. Trong thoáng ấy, ông có thể vừa hãnh diện vì đã dạy được người giỏi, vừa sợ từ nay người ta sẽ thôi cần mình.',
      'Nếu bạn thường được quý vì biết '+v.gift+', cảm giác mất đi chỗ đứng quen thuộc ấy càng đáng được nhìn nhận. Với con cái cũng vậy, những năm mình chăm chút nhất rốt cuộc lại đưa con đến ngày nó có thể đi xa.',
      'Được người sau tìm về chỉ để kể rằng hôm nay họ đã tự làm xong, đó cũng là một niềm vui phải học mới quen.',
    ],
    夫妻: [
      'Thử trở lại buổi chiều có món hàng bị trả. Người ở lại làm thêm có thể nghĩ “ráng xong đợt này, tháng tới hai đứa đỡ lo tiền”. Người ở nhà cũng đã tính đến tháng tới. Họ vừa định kể mình được nhận vào một lớp học buổi tối, và cần có người về sớm hai hôm mỗi tuần.',
      'Khi thương ai, bạn có thể muốn '+v.gift+'. Nhưng nếu cứ phải đoán lòng nhau, có lúc bạn sẽ '+v.cost+'. Người kia thôi nhắc đến lớp học, bạn tưởng chuyện đã qua. Nhiều năm sau, nhìn bạn cùng khóa của họ đổi nghề, cả hai mới hiểu buổi tối ấy đã quyết định điều gì.',
      echo ? 'Cũng một nét tính giúp bạn giữ được việc lại có thể khiến người thương đắn đo khi muốn nhờ bạn bớt việc. Họ biết quá rõ một lời hẹn với khách có nghĩa gì với bạn.' :
        'Ở chỗ làm, người ta cần bạn biết '+work.gift+'. Ở nhà hôm ấy, có lẽ người thương chỉ cần bạn lấy lịch ra xem cùng họ.',
      'Nếu được trở lại bữa cơm ấy, có một câu rất đáng nói. “Lớp học vào những tối nào để mình thu xếp về sớm?” Người nghe câu ấy có thể chưa biết mình sẽ học được bao lâu. Điều họ biết là tương lai của mình cũng có chỗ trong những dự định chung.',
    ],
    兄弟: [
      'Lúc dọn mâm, một người nhắc chuyện ngày xưa hai đứa thay nhau giữ chiếc chìa khóa nhà. Người kể nhớ mình hay phải chạy về mở cửa. Người nghe lại nhớ những buổi ngồi chờ ngoài hiên. Hai ký ức có thể cùng đúng.',
      'Từ nhỏ đến lớn, nếu vẫn quen '+trait+', ta dễ nghĩ anh chị em đương nhiên hiểu phần mình đã lo. Đôi khi chính vì quá thân, ta chưa từng kể với nhau một lần cho đủ.',
      'Đến đây ta lại gặp đứa trẻ ở đầu sách. Ngày ấy người lớn có thể đã hỏi ai làm mất tiền. Bây giờ, khi đã lớn, anh chị em còn có thể hỏi nhau một câu khác. “Hôm ấy, lúc em đi tìm, có ai đi cùng em không?”',
    ],
  }[v.p.id];
  return join(...story);
}
export function deepenLife(pages, c) {
  pages[0][2] = firstPage(c);
  const self=lens(c,'命宫'), elders=lens(c,'父母'), rest=lens(c,'福德');
  const [trait,,growth]=threads[self.lead.ref];
  pages[1][2]='Trước khi biết mình là người thế nào, một đứa trẻ đã biết chuyện gì có thể kể ngay khi về nhà, chuyện gì phải đợi đến lúc người lớn vui mới dám thưa.';
  const childhood=pages[1][1];
  childhood[0].text=join(
    'Hãy hình dung một đứa trẻ làm mất tiền mẹ đưa đi mua đồ. Trên đường về, nó đi thật chậm. Mất tiền là một chuyện. Chuyện còn lại là nó chưa biết khi bước qua cửa, liệu có ai chịu nghe nó kể từ đầu.',
    'Với '+elders.text+', cách người lớn bày tỏ tình thương có thể nằm ở việc họ biết '+elders.gift+'. Trong mắt đứa trẻ, tình thương ấy hiện ra rất cụ thể. Sau khi biết mình phạm lỗi, người lớn có còn ngồi xuống bên mình để cùng tìm cách sửa hay không?',
    'Nếu bạn còn nhớ một lần như thế, thử nhớ cả người đầu tiên đã tin lời mình. Cách người ấy đón một tin chẳng lành đôi khi đi theo ta đến tận ngày có người khác rụt rè đứng trước mặt ta.'
  );
  childhood[1].text=join(
    'Rồi cũng đứa trẻ ấy lớn thêm vài tuổi. Có việc nó tự lo được, người lớn khen đã biết nghĩ. Câu khen nghe ấm lòng đến mức lần sau, dù việc khó hơn nhiều, nó vẫn có thể giấu đi phần mình chưa biết.',
    'Đại hạn đầu là khoảng mười năm đầu tiên được ghi trên lá số, ở đây từ '+self.p.decade.join(' đến ')+' tuổi mụ. Cung Mệnh gợi lại chuyện '+trait+'. Nếu hồi nhỏ bạn thường được khen mỗi khi làm được điều ấy, có lẽ bạn hiểu niềm vui rất riêng của một đứa trẻ được người lớn tin cậy.',
    'Cũng từ đó mà có một điều khó phân biệt. Mình thích làm việc ấy đến đâu, và mình thích được nhìn bằng ánh mắt tự hào ấy đến đâu? Câu hỏi này có thể im đi suốt những năm đi học, rồi trở lại rất rõ vào ngày phải chọn nghề.'
  );
  childhood[2].text=join(
    'Có người đi xa rồi mới nhận ra mình vẫn dùng đúng câu cha từng dặn mỗi khi tiễn ai ra cửa. Có người phải đến lần đầu xin lỗi một đứa trẻ mới hiểu mình từng mong nghe câu ấy biết bao.',
    'Phúc Đức là phần sách dành cho những gì ta mang theo từ nếp nhà. '+rest.text+' gợi một điều có thể giữ lại, ấy là biết '+rest.gift+'. Còn với chuyện từng làm mình buồn, có khi ta chỉ sửa được một việc nhỏ. Đến lượt mình nghe tin mất tiền, mình hỏi trước “con đã đi tìm một mình bao lâu rồi?”.',
    'Tự lập cũng có phần âm thầm như thế. Ta bắt đầu chọn điều nào của gia đình sẽ đi tiếp cùng mình. Và có thể phải qua nhiều lần thương người theo cách cũ, ta mới học được cách '+growth+'.'
  );
  pages[2][2]='Từ chuyện một đứa trẻ trở về nhà, ta đi đến mười hai mặt của đời sống khi trưởng thành. Đọc đến công việc, xin nhớ cả người đợi mình về. Đọc đến tiền bạc, hãy nhớ đã có một thời điều mình muốn mua bằng tháng lương đầu tiên chỉ là một món quà cho người ấy.';
  const start=house(c,'命宫').branch;
  const roles=c.palaces.find(p=>p.isThan);
  pages[3][2]='Mỗi đại hạn là một chặng mười năm theo cách chia tuổi của lá số. Xin hình dung cùng một người, từ thuở còn là người học việc đến ngày có người tìm đến xin học nghề. Giữa hai lần ấy, điều gì trong cách mình đối đãi với người khác đã đổi? Những chặng rất xa chỉ dùng để đọc vòng cung, không dự báo tuổi thọ.';
  pages[4][2]='Ký ức về một năm thường đổi khi ta biết chuyện gì xảy ra sau đó. Thử trở về đúng lúc mình chưa biết kết quả. Với số tiền lúc ấy, với những người còn cần mình và những điều mình mới chỉ nghe kể, lựa chọn nào thật sự nằm trong tay mình?';
  pages[5][2]='Hãy nhớ lại người học việc năm xưa. Thuở ấy, ta có thể nhìn một chỗ làm qua số tiền được trả. Vài năm sau, cũng người ấy có khi xin nghỉ một việc lương cao để được ở gần nhà. Khi đọc từng năm, hãy để ý xem điều mình muốn giữ đã đổi từ bao giờ. Tiểu hạn là cung được dùng để gợi một mối quan tâm trong năm. Phần căn cứ bên dưới dành cho người muốn dò lại các sao.';
  pages[6][2]='Mười hai tháng là một năm để ngẫm lại những chuyện vừa đọc. Mỗi tháng chọn một kỷ niệm có thật để viết xuống. Đây là lịch đọc theo mười hai cung, chưa an vận hạn tháng.';

  pages[7][1].at(-1).text=join(
    'Còn nhớ đứa trẻ đi tìm số tiền đã đánh mất ở đầu sách chứ? Nhiều năm sau, có lẽ nó chẳng nhớ nổi số tiền ấy mua được gì. Nó vẫn có thể nhớ như in người đã đặt bát cơm xuống, xỏ dép và bảo “đi, mình tìm lại một lượt”.',
    'Nếu phải kể đời mình cho một người trẻ nghe, hẳn bạn có nhiều điều để kể về những năm đã cố gắng '+trait+'. Tôi mong bạn kể cả lần mình phải học cách '+growth+'. Bởi người đang nghe có thể cũng đang đi thật chậm trên một quãng đường về nhà.',
    'Một đời người có những việc phải mất rất lâu mới hiểu được mình đã làm nên điều gì. Có khi câu trả lời đến vào một buổi tối bình thường, khi người thân gặp chuyện khó và người đầu tiên họ muốn gọi là bạn.'
  );
  for (const p of c.palaces) {
    const i = (p.branch - start + 12) % 12;
    const [heading, example, close] = scenes[p.id];
    const v = lens(c, p.id);
    const chapter = pages[2][1][i];
    chapter.title += ' · ' + heading;
    chapter.text = join(
      example, lifeScene(c,v),
      p === roles ? 'Cung Thân cũng ở đây. Khi nhìn lại một bước ngoặt, thử nhớ lúc ấy bạn đã phải học cách '+threads[v.lead.ref][2]+'.' : '',
      close,
    );
    const month = pages[6][1][i];
    month.text = join(
      month.text,
      'Dành tuần đầu để ' + tasks[p.id][2] + '. Qua nửa tháng, thử hỏi ' + tasks[p.id][1] + '?',
    );
  }
  return pages;
}

const tasks = {
  命宫: [
    'tự mình đứng tên một việc',
    'ai được quyền đổi ý và ai sẽ nói lời cuối',
    'viết ra điều mình thật sự muốn trước khi hỏi ý mọi người',
  ],
  父母: [
    'thưa một việc khó với người nhà',
    'điều nào cần hỏi kinh nghiệm của người đi trước, điều nào nên tự quyết',
    'hẹn một buổi chỉ để nghe người lớn nói hết điều họ còn e ngại',
  ],
  福德: [
    'giữ một khoảng yên giữa những ngày bận rộn',
    'ai có thể thay mình trông nom việc thường nhật trong một buổi',
    'để trống một buổi tối và xem điều gì cứ khiến mình phải đứng lên',
  ],
  田宅: [
    'thu xếp lại chỗ ở',
    'ai sẽ mất thêm thời gian đi lại khi đổi chỗ',
    'thử sống một ngày theo thời gian biểu mới trước khi nhận lời',
  ],
  官禄: [
    'nhận một trách nhiệm mới',
    'quyền hạn và thời giờ có đủ để làm điều người ta trông đợi hay không',
    'hỏi xem công việc cũ nào được phép bàn giao',
  ],
  仆役: [
    'hùn sức với người quen',
    'công của người đến sau được ghi nhận thế nào',
    'bắt đầu bằng một phần việc nhỏ có ngày giao nhận rõ ràng',
  ],
  迁移: [
    'bước vào một môi trường mới',
    'mình có thể tìm ai khi những quy tắc quen thuộc không còn đúng',
    'tìm hiểu một ngày làm việc thực tế của người đã ở đó lâu năm',
  ],
  疾厄: [
    'lấy lại sức sau một quãng bận rộn',
    'việc nào có thể để chậm một ngày mà không ai chịu thiệt',
    'đánh dấu những buổi đáng lẽ được nghỉ nhưng lại phải giải quyết việc phát sinh',
  ],
  财帛: [
    'định giá công sức của mình',
    'khi nào mới nhận đủ phần đã thỏa thuận',
    'tách khoản đã nhận, khoản còn chờ và khoản đã hứa chi cho người khác',
  ],
  子女: [
    'trao việc cho người ít kinh nghiệm',
    'đến đâu nên để họ thử và từ đâu cần có người ở bên',
    'cho người học tự kể lại cách họ sẽ làm trước khi góp ý',
  ],
  夫妻: [
    'giữ một lời hẹn khi công việc kéo dài',
    'người phải chờ sẽ xoay xở ra sao',
    'báo sớm ngay lúc thấy khó giữ hẹn, để người kia còn có quyền thu xếp',
  ],
  兄弟: [
    'chia nhau một việc chung giữa những người thân',
    'ai có mặt thường xuyên và ai có thể góp phần từ xa',
    'kể đủ phần đi lại, liên lạc và chờ đợi trước khi chia tiền',
  ],
};
function conversation(c, id, who, index) {
  const view = lens(c, id);
  return block(
    who + ' · ' + title(view.p),
    join(
      'Đọc ' +
        view.text +
        ', ta thử hình dung một cách thương người, ấy là ' +
        view.gift +
        '. Chính lúc có thiện ý nhất, ' +
        who +
        ' cũng có thể ' +
        view.cost +
        '.',
      ['Nếu nhận ra mình trong đó, hãy thử hỏi. “','Ở phía người nghe, có thể bắt đầu bằng một lời thăm dò. “','Khi câu chuyện đã lắng xuống, thử hỏi thêm. “','Có một điều đáng hỏi trước khi nhận lời. “','Để khép lại, xin dành chỗ cho câu hỏi này. “'][index] + view.ask + '”',
    ),
    view.basis,
  );
}
function weave(charts, labels, id) {
  const views = charts.map((c) => lens(c, id));
  const shared = views[0].stars.filter((s) =>
    views.slice(1).every((v) => v.stars.some((x) => x.ref === s.ref)),
  );
  const intro = shared.length
    ? 'Có một nét chung dễ bị bỏ qua. Khi đọc cung ' +
      vn(id) +
      ', các lá số cùng gợi đến ' +
      shared.map((s) => names[s.ref]).join(' và ') +
      '. Người giống nhau ở chỗ cùng biết ' +
      voices[shared[0].ref][0] +
      ' đôi khi lại đợi nhau làm cùng một việc. Khi ấy, thử hỏi ai sẽ nhận phần còn bỏ trống.'
    : {
        夫妻: 'Khi một cuộc hẹn lỡ dở, mỗi người sẽ muốn bù đắp bằng cách nào?',
        官禄: 'Nếu cùng ngồi xuống tính chuyện đi xa, ai sẽ nghĩ tới điều gì trước?',
        财帛: 'Hãy thử đọc từng phần dưới đây như lời đề nghị của một người được giao giữ tiền chung.',
        父母: 'Trong chuyện báo hiếu, ai cũng có một sở trường từng được người lớn trong nhà trông cậy.',
        福德: 'Có thể nhìn vào những gì mỗi người thường làm để lòng mình yên trở lại.',
        田宅: 'Thử hình dung căn nhà ấy được thu xếp theo ý riêng của từng người.',
        子女: 'Lúc một đứa trẻ đem chuyện khó ra kể, nó có thể nhận được những cách giúp rất khác nhau.',
        兄弟: 'Khi chia nhau việc nhà, thử để mỗi người nhận phần mình làm thuận tay nhất.',
      }[id];
  const line = views.map((v,i) => v.seat === v.p
    ? labels[i] + ' có thể ' + v.gift + '.'
    : labels[i] + ' có thể mở lời thế này. “' + v.ask + '”'
  ).join(' ');
  return { text: intro + ' ' + line, basis: views.map((v, i) => labels[i] + ' · ' + v.basis).join(' / ') };
}
const couple = [
  [
    '夫妻',
    'Chuyện còn lại sau một lần lỡ hẹn',
    'Hai người đã hẹn đi ăn. Một người phải ở lại làm cho xong việc, người kia nhắn vỏn vẹn “Ừ, cứ làm đi”. Đến lúc gặp nhau, người về muộn chìa ra món quà vừa mua vội. Người kia bảo thôi, muộn rồi. Nếu chỉ xét ai có lý, cuộc nói chuyện có lẽ sẽ dừng ở đó.',
    'Người nhận lời xin lỗi có khi vẫn cần được kể nốt buổi tối của mình. Đã thay quần áo, đã dời một cuộc hẹn khác, đã đợi thêm nửa giờ vì sợ vừa đi thì người kia về. Kể được những điều ấy, hai người mới hiểu vì sao một cuộc điện thoại sớm hơn có thể quý hơn món quà.',
    '“Tối nay em đã thu xếp những gì để mình được gặp nhau?” Hãy thử nghe cho đến khi biết câu trả lời. Lần sau, người bận báo ngay lúc biết mình có thể trễ. Người chờ được quyền đi trước, khỏi phải ngồi canh điện thoại.',
  ],
  [
    '官禄',
    'Một cơ hội nghề nghiệp, hai cuộc đời đổi nhịp',
    'Giả sử có lời mời đi làm xa sáu tháng. Người nhận tin vui chạy về kể ngay. Người nghe chỉ hỏi “Thế những ngày cuối tuần thì sao?”. Câu hỏi ấy dễ bị nghe thành một lời can ngăn, dù người hỏi có thể đã nghĩ đến sáu tháng một mình lo cả những việc vốn có hai người.',
    'Quan Lộc và Phu Thê ở hai đầu một trục. Muốn biết một bước tiến trong nghề đòi hỏi gì ở tình thân, hãy thử kể lại ngày thứ Hai đầu tiên sau khi một người đi xa. Một bên thức dậy ở nơi mới. Bên kia có thể phải đổi giờ làm, đổi cả người vẫn đưa cha mẹ đi thăm khám.',
    'Hãy đặt một ngày hẹn để xem lại quyết định. Trước ngày ấy, mỗi người giữ lấy một điều quan trọng cho mình. Nếu chỉ một bên được theo đuổi điều họ yêu, sự đồng ý lúc ban đầu có thể thành món nợ khó nói.',
  ],
  [
    '财帛',
    'Hai người mang theo hai nếp tiêu tiền',
    'Trước khi biết nhau, mỗi người đã học chữ “đủ” ở một mái nhà khác. Có nhà hễ có tiền là sửa ngay mái dột. Có nhà quen để dành, qua thêm một mùa mưa mới dám mua ngói. Về chung một nhà, hai người có thể tranh nhau từng khoản nhỏ vì vẫn đang giữ hai ký ức khác nhau về những ngày thiếu thốn.',
    'Hãy lấy một khoản vừa gây bất đồng. Một người nói mình muốn mua gì, người kia nói mình sợ mất gì nếu tiêu khoản đó. Tiền dành cho một chuyến về quê có thể là cách giữ tình với cha mẹ. Tiền nằm yên trong tài khoản có thể là vài đêm người kia ngủ được.',
    'Thử chia một khoản chung cho chi tiêu đã hẹn, một phần dự phòng có điều kiện sử dụng rõ ràng và một khoảng riêng mà mỗi người tự định đoạt. Sau một tháng, điều đáng hỏi là ai đã phải xin phép quá nhiều lần cho những nhu cầu bình thường của mình.',
  ],
  [
    '父母',
    'Giữ lễ với hai nhà mà vẫn có chỗ cho nhau',
    'Trước một kỳ nghỉ, hai bên gia đình cùng mong con về. Người nhanh miệng nhận lời trước, đến lúc quay sang mới nhớ người bên cạnh cũng đã lâu chưa được gặp cha mẹ. Một câu “bên nào cũng là nhà” nghe thật phải, nhưng đường xa và ngày nghỉ có hạn.',
    'Đọc Phụ Mẫu của mỗi bên để nhớ rằng có những lời hứa đã hình thành từ trước cuộc gặp gỡ này. Lòng hiếu thuận rất dễ trở thành gánh nặng khi một người nhận lời, còn người kia mặc nhiên phải lo vé xe, quà cáp và cả việc xin nghỉ.',
    'Hai người có thể thống nhất một câu trả lời dùng chung mỗi khi được mời. “Để chúng con xem lại lịch của cả hai rồi tối nay thưa lại.” Chỉ chừng ấy thời giờ cũng đủ trả lại cho người vắng mặt một phần tiếng nói.',
  ],
  [
    '福德',
    'Khi một người muốn nói, một người cần yên',
    'Sau một cuộc cãi vã, có người càng để qua đêm càng thao thức. Người kia biết nếu cố nói thêm lúc này, mình sẽ buông một câu làm người thân nhớ mãi. Một người đi theo đến tận cửa. Một người khép cửa lại. Cả hai có thể cùng muốn cứu lấy cuộc trò chuyện.',
    'Phúc Đức cho ta một lối đọc về cách tìm lại sự bình tâm. Xin một khoảng lặng cần kèm một lời hẹn trở lại. Người chờ cũng cần biết có thể tiếp tục việc của mình, thay vì lắng từng bước chân ngoài cửa.',
    'Khi quay lại, mỗi người thử nói một câu về phần mình đã hiểu sai. Nếu có ép buộc, đe dọa hoặc khiến nhau sợ hãi, hãy ưu tiên an toàn và tìm người hỗ trợ. Không có cách cục nào buộc ai phải chịu đựng tổn thương.',
  ],
  [
    '田宅',
    'Một mái nhà có chỗ cho hai nếp sống',
    'Lúc đi xem nhà, người ta thường đếm số phòng và đo quãng đường đến chỗ làm. Ít ai hỏi khi một người thức khuya, người kia sẽ ngủ ở đâu cho yên. Đến khi sống cùng, chính những tiếng động nhỏ ấy mới lặp lại hàng trăm lần.',
    'Có khi sự dịu dàng nằm ở một cái đèn bàn quay vào tường, một chiếc chìa khóa đặt đúng chỗ, hay một buổi sáng người kia được ngủ thêm vì mình đã nhớ mua đồ ăn. Những việc ấy đáng quý nhất khi không cần một người phải nhắc mãi.',
    'Thử nhận trọn một việc từ lúc nhận ra nó cần làm cho đến lúc thu dọn xong. Sau một tuần, hỏi người kia xem họ đã thôi phải nhớ hộ mình điều gì. Câu trả lời ấy đáng để đem theo khi bàn chuyện đường dài.',
  ],
];
const household = [
  [
    '福德',
    'Bữa cơm và người vắng mặt',
    'Nồi canh đã hâm lần thứ hai. Một người bảo cứ ăn trước, người kia vẫn để riêng một bát. Đứa trẻ nhìn cả hai rồi hỏi hôm nay có chuyện gì không. Nhiều nếp nhà được truyền đi trong những phút như thế, trước khi người lớn kịp gọi tên chúng.',
    'Khi một người về muộn, mỗi người còn lại có thể đang đợi một điều khác. Có người đợi tin bình an. Có người đợi người thay ca chăm con. Có người chỉ mong bữa cơm được đông đủ như trước. Một câu trách chung dễ che mất ba nỗi mong rất riêng.',
    'Trong bữa cơm tới, thử để người thường ít nói nhất kể trước một việc trong ngày. Người lớn khoan giảng giải. Có chuyện trẻ chỉ chịu kể tiếp khi biết một lỗi nhỏ sẽ không lập tức biến thành bài học cho cả nhà.',
  ],
  [
    '父母',
    'Khi người từng che chở cũng cần được hỏi ý',
    'Có nhà vừa nghe tin cha mẹ muốn sửa lại căn bếp là các con đã chia nhau đặt đồ. Đến ngày thợ tới, người đứng bếp bao năm lại lặng lẽ xin giữ cái kệ cũ. Cái kệ ấy vừa tầm tay, trong khi tủ mới đẹp hơn lại phải với.',
    'Lòng hiếu thảo đôi khi đi nhanh hơn câu hỏi người được chăm sóc thật sự cần gì. Đọc Phụ Mẫu ở đây cũng là xem lại vai của người làm con khi mình đã đủ sức quyết một việc lớn.',
    'Để người trực tiếp dùng căn bếp thử trước. Với những chuyện lớn hơn, cũng nên giữ thứ tự ấy. Người chịu ảnh hưởng kể nhu cầu, người có điều kiện đề xuất cách giúp, rồi cả nhà mới tính chuyện góp công.',
  ],
  [
    '子女',
    'Một lần con giấu điểm kém',
    'Có đứa trẻ giấu bài kiểm tra dưới đáy cặp. Khi tìm thấy, người lớn băn khoăn nên hỏi về điểm số hay về lời nói dối. Còn đứa trẻ có thể chỉ đang nhớ lần trước cả nhà im bặt sau khi xem bài.',
    'Tử Tức trên lá số mỗi người được đọc từ phía người trao truyền. Với người còn nhỏ, có thể nghĩ đến cách chia sẻ điều vừa học với em hoặc bạn. Không lấy cung này của trẻ để suy đoán cha mẹ đang đối xử với trẻ ra sao.',
    'Một người ngồi cùng con tìm đúng dòng bắt đầu làm sai. Người khác có thể giúp thu xếp một buổi học ngắn. Hẹn ngày xem lại, rồi để con tự cất bài. Việc đáng mừng đầu tiên có thể là lần sau con chịu đưa bài ra trước khi bị hỏi.',
  ],
  [
    '财帛',
    'Khoản đóng góp không ghi trên sổ',
    'Cuối tháng cộng lại, người gửi tiền đều nhất hiện ra rất rõ. Người xin nghỉ nửa ngày để đưa người nhà đi viện, người xếp hàng lấy thuốc và người bỏ một ca làm lại chẳng có dòng nào trong sổ.',
    'Nếu chỉ chia đều số tiền, người có ít thời giờ nhất đôi khi còn phải chịu thêm phần việc nhiều nhất. Hãy thử tính một lần xem nếu người đang làm việc ấy phải đi xa một tuần, cả nhà cần thu xếp những gì.',
    'Những khoản phải đóng thuộc về người lớn có trách nhiệm. Trẻ có thể góp ý về điều con cần và tham gia việc vừa sức. Đừng để con phải chọn giữa nhu cầu học tập của mình và nỗi lo tiền bạc của cha mẹ.',
  ],
  [
    '兄弟',
    'Giữa người ở gần và người ở xa',
    'Người ở xa thường nhớ ngày giỗ, ngày sinh. Người ở gần lại nhớ bình gas sắp hết, bóng đèn cầu thang chập chờn. Cả hai đều thương nhà. Đến khi có một việc gấp, mỗi bên dễ thấy phần mình đã làm mà chẳng biết bên kia vừa bỏ dở chuyện gì.',
    'Đọc Huynh Đệ là xét tình người ngang hàng. Nếu trong nhà chỉ có một con, lời bàn vẫn có thể soi vào cách người lớn trong gia đình chia việc với anh chị em của chính họ.',
    'Một người ở xa vẫn có thể nhận hẳn phần tìm thông tin, đặt hẹn và gọi xác nhận. Để người ở gần được chọn ngày họ thật sự có thể đi. Đừng đợi đến khi họ cáu gắt mới hỏi có cần đổi ca không.',
  ],
  [
    '田宅',
    'Để nhà vẫn là nơi người ta muốn về',
    'Một chiếc bàn vừa là nơi con học, vừa là chỗ người lớn làm việc tối. Ai ngồi trước thì người kia phải chờ. Lâu dần chuyện tranh nhau cái bàn thành chuyện người này có tôn trọng việc của người kia hay không.',
    'Nhiều cuộc bất hòa trong nhà có một phần rất cụ thể, đo được bằng diện tích, tiếng ồn và số giờ ngủ bị mất. Trước khi trách tính nhau, hãy thử đổi lại chỗ ngồi và giờ dùng chung.',
    'Sau một tuần, hỏi từng người xem lúc nào họ thấy dễ chịu nhất trong nhà. Nếu câu trả lời của một người luôn là lúc mọi người đi vắng, hãy dành thêm thời giờ nghe họ nói.',
  ],
];

const yearStories = [
  [
    'Một lời hẹn từ đầu năm',
    'Khi ai cũng còn nhiều dự tính, điều dễ hứa nhất là thời giờ của mình. Đến lúc lịch kín, lời hẹn với người gần thường bị dời đầu tiên.',
  ],
  [
    'Một khoản chi ngoài dự tính',
    'Giả sử trong nhà có món đồ cần thay gấp. Chỉ một buổi đi xem giá cũng đủ làm lộ ra đôi bên đang nghĩ rất khác về chữ cần.',
  ],
  [
    'Khi có người nhờ cậy',
    'Nhận lời giúp một người thân đôi khi đồng nghĩa với việc nhờ người khác làm hộ phần của mình. Người thứ hai thường chỉ được biết khi mọi chuyện đã định.',
  ],
  [
    'Một chuyến đi dài ngày',
    'Hãy thử hình dung một người cần đi xa một thời gian. Ngoài ngày đi và ngày về, còn những việc lặp đi lặp lại mà trước giờ chẳng ai để ý vì vẫn có người làm.',
  ],
  [
    'Học lại một điều từ đầu',
    'Một khóa học buổi tối có thể mở đường cho ngày sau. Nó cũng lấy đi mấy bữa cơm chung mỗi tuần. Muốn giữ sự hào hứng ban đầu, cần bàn trước cả những hôm người ở nhà mệt.',
  ],
  [
    'Chỗ dành cho một ý muốn riêng',
    'Có những điều ấp ủ suốt mấy năm mà cứ nói ra là thấy ngại, vì nghĩ trong nhà còn quá nhiều việc. Đôi khi người thân chỉ biết mình đã nhường khi mình đã hết muốn làm.',
  ],
  [
    'Một dịp sum họp',
    'Một cuộc gặp đông đủ chỉ kéo dài vài giờ, nhưng có người đã lo trước cả tháng. Lần này, thử để người thường lo toan được chọn điều họ muốn giản lược.',
  ],
  [
    'Đổi vai trong một việc quen',
    'Người giữ sổ thử để người khác thu xếp một kỳ. Người vẫn đứng ngoài thử nhận phần liên lạc. Đổi vai một lần thường giúp hiểu nhau hơn nhiều lần nhắc công.',
  ],
  [
    'Điều đã từng muốn bỏ dở',
    'Có việc từng phải gác lại vì thiếu tiền, thiếu thời giờ hoặc chưa tìm được người đồng hành. Khi nhắc lại, nên hỏi điều kiện nào nay đã khác, điều nào vẫn còn nguyên.',
  ],
  [
    'Phần để lại cho người sau',
    'Có thứ cần trao từ khi mình còn đủ sức chỉ dẫn. Một quyển sổ, một địa chỉ quen, một cách thu xếp ngày khó đều có thể giúp người thân tự xoay xở khi cần.',
  ],
  [
    'Lúc người có kinh nghiệm muốn nghỉ',
    'Người đã quen quyết mọi việc có thể vừa mong được nhẹ gánh vừa sợ mình trở nên thừa. Hãy để họ tự chọn điều còn muốn giữ.',
  ],
  [
    'Một vòng trở về',
    'Thử đọc lại lời đã cùng nhau hứa ở năm đầu. Có lời đã giữ, có lời nên được trả lại vì cả người lẫn cảnh đều đã đổi.',
  ],
];
import { period } from '../src/interpretation.mjs';
import { overlay } from './method.mjs';
import { BRANCH_VN, STEM_VN } from './labels.mjs';
// A separate question for children keeps adult obligations out of their reading.
const childQuestions = {
  命宫: 'Lần gần nhất con tự chọn một việc, điều gì khiến con thấy tự hào dù việc ấy còn chưa xong?',
  父母: 'Có chuyện gì con muốn kể mà vẫn sợ người lớn giận? Hãy để con chọn lúc thuận tiện để nói.',
  福德: 'Một buổi rảnh rỗi con thích được ở một mình hay có ai làm gì cùng con?',
  田宅: 'Ở nhà, con có góc nào được để nguyên một món đồ mình đang làm dở không?',
  官禄: 'Trong một bài làm chung, con đã nhận phần nào và phần nào con còn muốn thử?',
  仆役: 'Khi có bạn mới vào nhóm, ai là người giúp bạn ấy biết phải bắt đầu từ đâu?',
  迁移: 'Đến một nơi lạ, con muốn được dẫn đi cùng lần đầu hay muốn tự mình khám phá?',
  疾厄: 'Buổi nào trong tuần con thấy mệt nhất? Hãy xem lại lịch học và thời gian ngủ trước khi thêm một lớp mới.',
  财帛: 'Nếu được dành dụm cho một món đồ nhỏ, con sẽ chọn gì và vì sao?',
  子女: 'Gần đây con đã chỉ cho bạn nào một điều vừa học được? Con đã làm thế nào khi bạn chưa hiểu?',
  夫妻: 'Khi chơi cùng một bạn thân, hai đứa chia lượt thế nào để cả hai đều vui? Với trẻ chỉ bàn việc giữ lời và tôn trọng nhau.',
  兄弟: 'Khi được nhờ nhường phần cho em hoặc bạn, có lúc nào con muốn người lớn hỏi ý mình trước?',
};
// One scene per unordered pair in a household of at most five.
// The topic is an editorial choice, never a computed kinship or prediction.
export const familyScenes = [
  ['福德','Nồi cơm đã bật mà hai người đều chưa về. Một người nhắn “Cứ ăn trước”, người kia lại nghe ra một lời trách.','Tối nay mình muốn được đợi hay muốn về mà khỏi áy náy?'],
  ['田宅','Chiếc bàn cạnh cửa sổ được dọn rất gọn. Người dùng nó mỗi tối lại tìm mãi chẳng thấy tờ giấy có mấy dòng viết dở.','Trong nhà mình, góc nào cần hỏi trước khi dọn hộ?'],
  ['迁移','Lần đầu đi một quãng đường lạ, một người muốn được đưa tới tận cửa. Lần sau vẫn có người đi theo, họ bỗng thấy mình còn bé quá.','Lần tới mình đi cùng đến đoạn nào thì vừa?'],
  ['兄弟','Hai người cùng được nhờ một việc. Người làm nhanh quen tay nhận luôn phần khó. Ít lâu sau, cả nhà ngạc nhiên sao người kia chẳng biết làm.','Có phần nào mình muốn tự thử, dù lần đầu hơi lâu?'],
  ['财帛','Một người bỏ tiền mua chiếc quạt mới. Một người lặng lẽ đọc hướng dẫn, lắp chân đế rồi mang quạt cũ đi sửa. Đến lúc kể lại, cả nhà chỉ nhớ tên người mua.','Có phần đóng góp nào chưa từng được nhắc tới?'],
  ['父母','Trong bữa cơm, một lời dặn của người lớn được nhắc lại. Người nhớ từng chữ và người nhớ vẻ mặt hôm ấy kể thành hai chuyện khác nhau.','Điều gì trong lời dặn ấy mình còn muốn giữ?'],
  ['仆役','Có người đem chuyện trong nhà kể với bạn thân để tìm cách giúp. Người được giúp chỉ biết chuyện khi có người lạ gọi đến hỏi thăm.','Chuyện nào mình được nhờ người khác, chuyện nào xin giữ giữa hai người?'],
  ['命宫','Trong tấm ảnh chụp cả nhà, ai cũng cười. Đằng sau tấm ảnh là một cuộc tranh luận xem ai phải mặc chiếc áo mình không thích.','Lần tới có điều gì nhỏ thôi mà mình được tự chọn?'],
  ['官禄','Một người ghi tên cả hai vào danh sách phụ việc ngày giỗ. Người kia vốn định đến sớm, vậy mà thấy tên mình trên giấy lại chạnh lòng.','Mình đã hỏi nhau trước khi nhận lời thay chưa?'],
  ['疾厄','Một người thức khuya chờ người kia về, sáng hôm sau mệt đến mức chẳng muốn trò chuyện. Ý tốt tối qua hóa thành một bữa sáng lặng im.','Có cách báo tin nào để người ở nhà yên tâm đi ngủ?'],
];

export function pairEssay(a, b, left, right, id, ab, ba, family, topic) {
  const x = lens(a, id),
    y = lens(b, id);
  const same = x.stars.some((s) => y.stars.some((t) => t.ref === s.ref));
  if (family) {
    const [, moment, question] = topic;
    return join('Thử hình dung một cảnh nhỏ. ' + moment,
      'Thử đọc chuyện ấy qua cung ' + vn(id) + ' của từng người. Với ' + left + ', ' + x.text +
      ' gợi khả năng ' + x.gift + '. Với ' + right + ', ' + y.text + ' gợi cách ' + y.gift + '.',
      same ? 'Hai phía có nét tương đồng. Nếu cả hai cùng ' + x.cost + ', ai sẽ nhận ra trước để dừng lại?'
        : 'Điều ' + left + ' cần để ý là lúc vô tình ' + x.cost + '. Về phía ' + right + ', chỗ dễ vấp lại là ' + y.cost + '.',
      '“' + question + '”');
  }
  return join(
    'Đọc từ phía ' +
      left +
      ', ' +
      x.text +
      ' gợi khả năng ' +
      x.gift +
      '. Nhìn từ phía ' +
      right +
      ', ' +
      y.text +
      ' lại gợi chuyện ' +
      y.gift +
      '.',
    same
      ? 'Hai bên cùng có một nét quen thuộc. Càng dễ đoán ý nhau ở những chuyện nhỏ, càng nên hỏi lại khi việc có thể đổi nếp sống của cả hai. Điều từng đúng năm trước chưa hẳn còn đúng hôm nay.'
      : 'Chỗ dễ hiểu lầm nằm ngay trong thiện ý. Có lúc ' +
          left +
          ' dễ ' +
          x.cost +
          '. Còn ' +
          right +
          ' có thể ' +
          y.cost +
          '. Nếu cả hai cùng cho rằng mình đã nhường đủ, hãy thử nghe lại xem người bên cạnh đang đợi điều gì.',
    'Điều ấy thấy rõ nhất vào những hôm cả hai cùng mệt. Người im lặng mong được ngồi cạnh, người kia lại nghĩ nên để họ một mình. Muốn hiểu đoạn này của lá số, có lẽ phải hỏi nhau về một buổi tối như thế.',
    'Một người có thể mở lời “' + x.ask + '” Rồi để người kia chọn điều họ muốn kể trước.',
  );
}
const yearEnd = [
  'Thử mở lịch và đánh dấu một buổi mà ai cũng muốn có mặt. Khi một việc khác chen vào, người nhận lời có thể nói ngay rằng buổi ấy mình đã có hẹn.',
  'Giá món đồ chỉ là con số đầu tiên. Hãy tính thêm người sẽ sử dụng, người đứng ra bảo quản và cả khoản phải hoãn nếu mua ngay.',
  'Trước khi trả lời người đang nhờ, hãy nói với người sẽ chịu ảnh hưởng trước tiên. Có khi họ sẵn lòng giúp, chỉ buồn vì mình là người cuối cùng được biết.',
  'Thử để người sắp đi viết lại những việc họ vẫn âm thầm làm. Người ở lại được quyền chọn việc nào nhận, việc nào cần tìm thêm người.',
  'Chọn một buổi nghỉ giữa tuần trước khi chọn ngày khai giảng. Một dự định có chỗ cho lúc mỏi mệt thường dễ theo đến cùng.',
  'Hãy dành một tối để ai cũng có lượt kể điều mình còn muốn học hoặc muốn làm. Người nghe chỉ cần nhớ một điều, rồi hỏi lại sau một tháng.',
  'Có thể giản lược một mâm cỗ mà vẫn giữ được một cuộc gặp. Hãy hỏi người đứng bếp muốn dành thời giờ vừa tiết kiệm được cho ai.',
  'Hết kỳ đổi vai, mỗi người thử gọi tên một phần việc trước đây mình tưởng chỉ mất vài phút. Đó là chỗ nên chia lại cho vừa sức.',
  'Nếu vẫn muốn làm, hãy thử lại ở quy mô nhỏ trong một tháng. Lần này, nên hẹn sẵn lúc cùng xem kết quả để không ai phải đoán ý nhau.',
  'Hãy để người nhận tự làm một lượt khi người trao còn ngồi bên. Chỗ họ dừng lại lâu nhất chính là chỗ cần kể kỹ thêm.',
  'Giữ cho người trao lại việc một chỗ ngồi trong những dịp họ muốn có mặt, kể cả khi chẳng còn việc nào cần họ đứng ra lo.',
  'Nhắc lại một lời hẹn cũ vẫn còn ý nghĩa, rồi chọn ngày thực hiện. Những việc còn lại có thể cùng nhau cho phép khép lại.',
];
// A returning house can invite a follow-up without assuming an earlier event occurred.
const returnVisits = {
  命宫: ['Có lựa chọn nào mình đã gật đầu vì ngại làm người khác thất vọng?', 'Thử nói riêng điều mình muốn giữ, rồi mới đem hai lời đáp đặt cạnh nhau.', 'Cho nhau một đêm để nghĩ lại trước khi báo tin ra ngoài.'],
  父母: ['Trong lời căn dặn của người lớn, điều gì đến từ một lần họ từng chịu thiệt?', 'Nếu còn ngần ngại, hãy kể với người nhà cả đường lui mình đã tính.', 'Đôi khi người nhà chỉ muốn biết sau lần dọn đi, bữa cơm nào vẫn còn đông đủ.'],
  福德: ['Được nghỉ một buổi rồi, lòng còn vướng việc gì?', 'Thử giao cả việc nhớ giờ và nhắc hẹn cho người nhận thay.', 'Một buổi thảnh thơi có thể bắt đầu từ quyền được tắt chuông điện thoại.'],
  田宅: ['Nếu về muộn giữa trời mưa, đường từ chỗ làm đến nhà sẽ ra sao?', 'Thử trở lại căn nhà vào giờ người trong ngõ bắt đầu đi làm.', 'Khi chưa thể dọn đi, một góc riêng trong nhà có thể giúp ai dễ thở hơn?'],
  官禄: ['Nếu nhận thêm việc, buổi tối nào của hai người sẽ ngắn đi?', 'Khi phải ở lại làm nốt, hãy báo cả việc ở nhà cần người đỡ tay.', 'Đến cuối tháng, nhìn lại xem việc tạm nhận thay có thành bổn phận thường ngày.'],
  仆役: ['Nếu một người muốn rút lui, ai còn giữ được lời đã hứa với khách?', 'Thử để người ít lên tiếng nhất kể công việc theo thứ tự họ đã làm.', 'Hãy hẹn trước ngày cả nhóm có thể bàn lại phần đóng góp.'],
  迁移: ['Ở chỗ mới, có ai mình dám hỏi cả những điều tưởng chừng rất nhỏ?', 'Hãy thử tự đi đường về vào đúng giờ tan ca.', 'Một địa chỉ quen ở nơi xa đôi khi quý hơn cả một danh sách dài những nơi nên đến.'],
  疾厄: ['Khi ai cũng mỏi, việc nào có thể thôi làm hẳn?', 'Thử dành một khoảng nghỉ ngay sau chuyến đi, trước cuộc hẹn kế tiếp.', 'Nếu vẫn phải thức khuya để lo việc chung, hãy bàn lại từ giờ bắt đầu.'],
  财帛: ['Nếu tiền về chậm một tháng, ai sẽ phải ứng trước?', 'Hai người thử chọn một khoản mà mỗi bên được tự quyết, dù nhỏ.', 'Nhìn lại lần gần nhất một người phải ngại ngần khi hỏi đến tiền chung.'],
  子女: ['Nếu để người mới tự thử, sai sót nào còn sửa được?', 'Hỏi người học muốn được chỉ ngay hay chờ đến khi làm xong.', 'Thử lùi lại một bước ở đúng chỗ lần trước mình định làm thay.'],
  夫妻: ['Nếu cuộc hẹn phải dời, người chờ muốn được lựa chọn điều gì?', 'Lời nhắn “cứ ăn trước đi” có thể đến khi cơm đã nguội. Lần tới, thử hẹn một giờ mà qua đó ai cũng được tự do đổi kế hoạch.', 'Có khi điều đáng tiếc nhất là một buổi tối đã để trống. Người lỡ hẹn có thể tự thu xếp buổi gặp sau, từ lúc chọn ngày đến lúc lên đường.'],
  兄弟: ['Nếu một người ở xa, việc gì họ vẫn có thể lo trọn từ đầu đến cuối?', 'Thử tính cả buổi phải xin nghỉ để đưa người nhà đi làm giấy tờ.', 'Người vẫn quen đứng ra gọi điện cho cả nhà cũng có lúc muốn được nghe một câu “để lần này tôi lo”.'],
};
function sharedYears(charts, labels, family, start) {
  const asked = new Set(), visits = new Map();
  function practice(key) {
    const n = visits.get(key) || 0;
    visits.set(key,n+1);
    return [capitalize(tasks[key][2])+'.', ...returnVisits[key].slice(1)][n] || '';
  }
  const list = [];
  for (const [i, [heading, scene]] of yearStories.slice(0, family ? 12 : 10).entries()) {
    const year = start + i;
    const notes = [];
    const concerns = new Map();
    const readings = charts.map((c, j) => {
      const age = year - c.normalized.effective.year + 1;
      if (age < 1 || age > 120) return null;
      const a = period(c, age),
        p = c.palaces[a.minor],
        d = c.palaces[a.decade];
      const h = overlay(c, a.stem);
      const local = h.filter((x) => x.branch === a.minor);
      notes.push(
        labels[j] +
          ' · ' +
          age +
          ' tuổi mụ · tiểu hạn ' +
          proof(p) +
          (d ? ' · đại hạn ' + title(d) : '') +
          ' · ' +
          (local.length ? local : [h[3]]).map((x) => x.text).join(', '),
      );
      const focus = tasks[p.id];
      const theme = local.length ? 'Cùng về cung này có ' + local.map((x) => x.text).join(', ') + '. ' : '';
      if (!local.length && age >= 16) {
        const key = c.palaces[h[3].branch].id;
        if (!concerns.has(key)) concerns.set(key, []);
        concerns.get(key).push(labels[j]);
      }
      const changed = d && age === d.decade[0];
      const horizon =
        d && (i === 0 || changed)
          ? (changed ? 'Bước sang' : 'Đang trong') +
            ' đại hạn ' +
            d.decade.join('–') +
            ' tuổi ở ' +
            vn(d.id) +
            ', ' +
            labels[j] +
            ' có thể lưu tâm đến chuyện ' +
            tasks[d.id][0] +
            '. '
          : '';
      const question = asked.has(p.id) ? returnVisits[p.id][0] : capitalize(focus[1]) + '?';
      if (age >= 16) asked.add(p.id);
      const words =
        age < 16
          ? childQuestions[p.id]
          : horizon +
            theme +
            (d === p ? 'Tiểu hạn đi vào chính cung đại hạn. ' : '') +
            question + ' ' +
            (local.length ? practice(p.id) : h[3].text + '.');
      return { key: p.id, age, text: labels[j] + ' · Tiểu hạn ở ' + title(p) + '. ' + words };
    });
    if (readings.some((r) => !r)) continue;
    const common = readings.find((r, i) => readings.some((s, j) => j < i && s.key === r.key));
    const close = common
      ? readings
          .map((r, j) => (r.key === common.key ? labels[j] : null))
          .filter(Boolean)
          .join(' và ') +
        ' cùng gặp tiểu hạn ở ' +
        vn(common.key) +
        '. ' + yearEnd[i]
      : yearEnd[i];
    list.push(
      block(
        year + ' · ' + STEM_VN[(year - 4) % 10] + ' ' + BRANCH_VN[(year - 4) % 12] + ' · ' + heading,
        join(scene, ...readings.map((r) => r.text),
          ...Array.from(concerns, ([key, who]) => who.join(' và ') + ' · ' + vn(key) + ' có lưu Kỵ. ' + practice(key)), close),
        notes.join(' / '),
      ),
    );
  }
  return list;
}
// Echo an earlier scene with a different decision in each chapter.
const endings = [
  ['Sau tin nhắn “Ừ”', 'Thử đọc lại tin nhắn ấy với một chi tiết mới. Người chờ đã mặc áo khoác, đi được nửa đường và đang đứng dưới mái hiên một quán đóng cửa. Biết thêm chừng ấy, có lẽ câu đầu tiên ta muốn hỏi khi gọi lại sẽ khác.'],
  ['Sáu tháng xa nhà', 'Hôm lỡ hẹn, chỉ một người biết mình đã đứng đợi ở đâu. Lần này, trước khi nhận việc xa, hai người thử cùng đi hết một ngày thứ Bảy sắp tới trong trí tưởng tượng. Đến đoạn nào có người phải bỏ một việc mình quý, hãy dừng ở đó.'],
  ['Giá của một lần về thăm', 'Trong khoản lương tăng thêm của sáu tháng xa nhà, hãy thử dành ra tiền vé về thăm nhau. Nếu vừa nhìn thấy con số ấy đã có người bảo “thôi, để dành”, xin hỏi thêm một câu. Nếu được chọn mà chẳng phải áy náy chuyện tiền, mình muốn gặp nhau bao lâu một lần?'],
  ['Hai tấm vé', 'Có khi vé đã mua mà người được về thăm cha mẹ vẫn buồn. Điều họ mong là có người cùng ngồi xuống ăn bữa cơm bên nhà mình. Một chuyến đi riêng và một lần cùng về có thể tốn bằng ấy ngày phép, song tình ý gửi trong đó khác nhau.'],
  ['Khi cửa mở lại', 'Người đi theo có thể ngồi xuống. Người khép cửa có thể nói vọng ra “Đợi mình rửa mặt rồi mình kể tiếp”. Với một người từng đứng chờ dưới mái hiên, điều quý trong câu ấy là biết cuộc hẹn còn đó.'],
  ['Ánh đèn phía bên kia', 'Một buổi tối rất lâu sau lần lỡ hẹn đầu tiên, người về muộn thấy đèn bếp còn sáng. Trên bàn có mảnh giấy “Phần của mình trong nồi. Mai kể tiếp nhé”. Có những lời hẹn giữ được chỉ vì người ta đã học cách để nhau ngủ yên.'],
  ['Bát canh để phần', 'Đến khi người về muộn ngồi xuống, có khi cả nhà đã dọn xong. Một người kéo ghế ngồi lại, nhặt mấy cọng rau còn sót trên bàn. Chỉ lúc ấy mới nghe được câu “Hôm nay con suýt xin nghỉ việc”. Ai trong nhà thường có mặt vào những phút sau bữa ăn?'],
  ['Chiếc kệ ngang tầm tay', 'Đứng đúng chỗ người vẫn hâm canh mỗi tối, thử với lấy chiếc bát ở kệ mới. Bỗng ta hiểu vì sao bà muốn giữ chiếc kệ cũ. Cũng có khi bà đã muốn thôi đứng bếp từ lâu, chỉ chưa ai hỏi bà muốn dành buổi chiều của mình vào việc gì.'],
  ['Một chỗ bên bàn', 'Kéo ghế lại gần con như đã từng ngồi với người về muộn. Nếu con chỉ vào một dòng trong bài và bảo “Từ đây con không hiểu”, xin khoan giở sang trang có điểm. Con vừa chỉ cho mình đúng chỗ để cùng bắt đầu lại.'],
  ['Nửa ngày công', 'Người đưa mẹ đi khám về còn ghé đón con. Tối ấy, lúc ngồi xuống bên bài kiểm tra, người ấy đã hết kiên nhẫn. Hỏi xem ai có thể đón con vào lần khám tới cũng là một cách chăm cho việc học của đứa trẻ.'],
  ['Một cuộc gọi từ xa', 'Người ở gần bảo “Để tôi lo” vì nếu phải kể từ đầu hồ sơ để ở đâu, giờ nào phải đi, họ còn mất thêm một buổi. Lần đầu người ở xa có thể chỉ ngồi nghe và ghi. Đến lần thứ hai, chính họ gọi báo đã hẹn được giờ.'],
  ['Sau khi dọn bàn', 'Đêm ấy, sách vở được xếp sang một bên, chiếc bàn lại thành bàn ăn. Còn một bát canh để phần. Nếu mai người vẫn ngồi đợi có việc đi xa, ai sẽ biết lấy chiếc bát nào, và ai sẽ nhớ hỏi hôm nay người ấy có gì muốn kể?'],
];

function portrait(x, op, who, index) {
  const topic = tasks[op.p.id][0];
  const origin = x.seat !== x.p
    ? x.text + '. Vì mượn sao từ phía đối diện, xin xét thêm lúc phải ' + topic + '.'
    : op.seat !== op.p
      ? x.text + '. Phía đối diện, ' + vn(op.p.id) + ' vô chính diệu. Hãy thử nhớ một lần phải ' + topic + '.'
      : x.text + '. Nhìn sang ' + op.text + ', câu chuyện còn liên quan đến việc ' + topic + '.';
  const reading = [
    'Điều ' + who + ' dễ bỏ qua là lúc mình ' + x.cost + '. Có khi chỉ cần ngồi lại đủ lâu để nghe trọn câu trả lời.',
    'Thử đứng về phía ' + who + '. Biết ' + x.gift + ' cũng có cái khó riêng, nhất là những hôm đã mệt mà vẫn dễ ' + x.cost + '.',
    'Có một khoảnh khắc đáng nhớ lại. Trước khi ' + who + ' kịp ' + x.gift + ', đã có ai hỏi xem lúc ấy chính người trong cuộc cần gì chưa? Thiếu lời hỏi ấy, ta dễ ' + x.cost + '.',
    'Khi được tự chọn phần việc của mình, ' + who + ' có dịp ' + x.gift + '. Khi bị giục, thử để ý xem mình có vô tình ' + x.cost + ' hay không.',
    'Người khác thường nhận ra cái tài ' + x.gift + ' trước khi hiểu vì sao ' + who + ' đôi lúc lại ' + x.cost + '.',
    'Nếu đã có lần ' + who + ' thấy mình ' + x.cost + ', hãy nhớ thêm một lần mọi việc diễn ra êm thấm. Hôm ấy ai đã giúp mình ' + x.gift + '?',
  ][index % 6];
  return join(origin, reading);
}

export function sharedBook(charts, labels, family, pairs, changes, start) {
  const chapters = family ? household : couple;
  const opening = family
    ? 'Nhà mình có một thứ lịch ít ai ghi ra giấy. Ai nhớ ngày hẹn của ông bà, ai biết lúc nào con sắp thi, ai nghe tiếng mở cửa đã đoán được người về có chuyện buồn. Muốn hiểu những người cùng sống dưới một mái nhà, xin thử đọc từ những việc được nhớ hộ nhau như thế.'
    : 'Có người nhớ rất rõ lần đầu gặp nhau, lại chẳng nhớ từ bao giờ mình bắt đầu tính cả phần của người kia trong một việc nhỏ. Mua thêm một chiếc bánh, đi chậm lại một quãng, để dành một câu chuyện đến tối mới kể. Duyên đi vào đời sống từ những điều lặng lẽ như thế.';
  const pages = [
    [family ? 'Những người cùng một mái nhà' : 'Hai lá số gặp nhau', pairs, family ? join(opening, 'Chuyện kể dưới đây là ví dụ để cả nhà cùng bàn. Các chủ đề được chia theo thứ tự tên gọi đã sắp xếp để một cặp vẫn gặp chuyện cũ khi đổi chỗ nhập. Đổi tên hay thêm người có thể đổi ví dụ. Phần căn cứ ghi riêng vị trí sao trên từng lá số.') : opening],
    [
      'Khi mỗi người thương một cách',
      charts.map((c, i) => conversation(c, '命宫', labels[i], i)),
      family
        ? 'Có người lo cho nhà bằng cách bước ra ngoài nhận việc. Có người giữ cho trong nhà có một nơi để trở về. Cùng đọc cung Mệnh của từng người, ta sẽ thử gọi tên cả điều họ muốn trao lẫn điều có thể khiến họ mỏi mệt.'
        : 'Ở buổi đầu, ta hay yêu cái cách người kia đối đãi với cả thế giới. Về sau, cũng tính ấy đi vào từng việc riêng của hai người. Điều làm ta xiêu lòng hôm trước đôi khi lại là điều khiến ta khó mở lời hôm sau.',
    ],
  ];
  for (const [k, [id, heading, scene, reflection, practice]] of chapters.entries()) {
    const [echo, ending] = endings[k + (family ? 6 : 0)];
    const v = weave(charts, labels, id);
    const voices = charts.map((c, i) => {
      const x = lens(c, id),
        op = lens(c, c.palaces[x.p.oppositeBranch].id);
      return block(
        labels[i] + ' · ' + title(x.p),
        portrait(x, op, labels[i], k + i),
        cite(x, op),
      );
    });
    pages.push([
      heading,
      [
        block('Đặt các lá số cạnh nhau', join(reflection, v.text), v.basis),
        ...voices,
        block(echo, join(ending, practice)),
      ],
      scene,
    ]);
  }
  const cross = [];
  charts.forEach((c, i) => {
    const j = (i + 1) % charts.length;
    const rows = [94, 95].map((id) => {
      const [p, s] = marker(c, id),
        q = charts[j].palaces[p.branch];
      const prompt = tasks[q.id];
      return block(
        labels[i] + ' · ' + (id === 94 ? 'Điều muốn trao' : 'Điều dễ vướng lòng') + ' · ' + labels[j],
        join(
          at(p, s) +
            '. Cũng ở địa chi ' +
            BRANCH_VN[p.branch] +
            ', trên lá số của ' +
            labels[j] +
            ' là ' +
            title(q) +
            '.',
          id === 94
            ? 'Thử nghĩ đến một dịp ' +
                labels[i] +
                ' muốn giúp trong việc ' +
                tasks[p.id][0] +
                '. Đứng từ phía ' +
                labels[j] +
                ', sự giúp đỡ có lẽ sẽ dễ đón nhận hơn nếu trước đó đã nói rõ ' +
                prompt[1] +
                '.'
            : 'Khi bận lòng chuyện ' +
                tasks[p.id][0] +
                ', ' +
                labels[i] +
                ' có thể nhắc đi nhắc lại một điều. Nếu ' +
                labels[j] +
                ' nghe thành lời trách, đôi bên thử dừng lại để ' +
                prompt[2] +
                '.',
        ),
        labels[i] +
          ' · ' +
          proof(p) +
          ' / ' +
          labels[j] +
          ' · ' +
          proof(q) +
          ' · Đối chiếu địa chi, không chuyển sao giữa hai lá số.',
      );
    });
    cross.push(...rows);
  });
  pages.push([
    'Điều muốn trao và điều còn vướng',
    changes,
    'Có một câu hỏi nên đặt trước khi đọc đến Hóa Lộc và Hóa Kỵ. Trong những điều mình lo cho người thân, điều nào họ thật sự nhờ và điều nào mình tự thấy phải lo?',
  ]);
  pages.push([
    family ? 'Một vòng chăm nom trong nhà' : 'Khi lòng tốt đi qua hai lá số',
    cross,
    family
      ? 'Lần theo một vòng từ người này sang người kế tiếp trong danh sách, rồi về người đầu. Đây là một cách đọc lần lượt, không xếp thứ bậc thân sơ.'
      : 'Đọc cả hai chiều. Điều người này sẵn lòng trao có thể đến đúng nơi người kia đang cần, cũng có khi họ phải nói cho nhau biết nên trao bằng cách nào.',
  ]);
  if (Number.isInteger(start)) {
    const years = sharedYears(charts, labels, family, start);
    if (years.length)
      pages.push([
        years.length !== (family ? 12 : 10)
          ? 'Những năm cùng đọc được'
          : family
            ? 'Mười hai năm cùng một mái nhà'
            : 'Mười năm nhìn về một hướng',
        years,
        'Mỗi năm mở bằng một tình huống giả định để cùng bàn trước. Phần tiểu hạn bên dưới lấy riêng theo tuổi mụ của từng người. Chỉ ghi những năm tất cả cùng nằm trong phạm vi 1–120 tuổi mụ. Không dùng những câu chuyện này để đoán sự việc chắc chắn xảy ra.',
      ]);
  }
  const closing = charts.map((chart,i)=>{
    const v = lens(chart, family ? '福德' : '夫妻');
    return labels[i] + ' · “' + v.ask + '”';
  });
  pages.push([
    family ? 'Khi bữa cơm đã dọn xong' : 'Sau cùng, vẫn là một lời hẹn',
    [
      block('Một vòng lắng nghe', join(
        family ? 'Hãy chọn một bữa cơm bình thường. Mỗi người đọc câu của mình, rồi mời một người khác kể lại điều vừa nghe bằng lời của họ. Ai cũng có quyền xin để câu trả lời sang hôm sau.' : 'Nếu hai người cùng có một tối rảnh, thử đổi vai. Đọc câu của người kia, đoán điều họ muốn nói, rồi dừng lại để chính họ sửa những chỗ mình đã hiểu nhầm.',
        ...new Set(closing),
        'Hãy ghi lại đúng một điều khiến mình ngạc nhiên. Ít lâu nữa, khi mở lại trang này, thử xem điều vừa biết đã thay đổi cách mình đối đãi với người ấy ra sao.'),
        charts.map((c,i)=>labels[i]+' · '+lens(c,family?'福德':'夫妻').basis).join(' / ')),
      block(
        family ? 'Phần việc không cần ai nhắc' : 'Một câu trả lời muộn',
        family
          ? join(
              'Trở lại với bát canh để riêng ở đầu sách. Đêm ấy, người về muộn có thể ăn một mình, rửa bát rồi đi ngủ. Cũng có thể sáng hôm sau người ấy dậy sớm, lo bữa sáng để người đợi tối qua được ngủ thêm. Bữa cơm không đông đủ hơn, nhưng việc thương nhau đã có người đáp lại.',
              'Khi gấp sách, hãy gọi tên một việc trong nhà mà lâu nay chỉ một người nhớ. Tuần này, ai có thể học cách làm để người ấy được quên đi một bữa?',
            )
          : join(
              'Còn nhớ người đã nhắn “Ừ, cứ làm đi” ở đầu câu chuyện chăng? Có lẽ lời đáp họ chờ là “Tối nay mình lỡ hẹn, sáng mai mình đến đón nhé?”. Phải có một người nhớ lời ấy vào sáng hôm sau. Chỉ khi đó, câu xin lỗi mới có thêm một phần đời sống ở trong.',
              'Nếu muốn giữ lại một trang, hãy giữ trang có câu khiến mình chợt nhớ một chuyện chưa từng hỏi người bên cạnh. Đem câu ấy ra nói khi cả hai còn bình tâm. Phần tiếp theo của cuốn sách sẽ do người kia trả lời.',
            ),
      ),
    ],
  ]);
  return pages;
}

const ageStories = [
  null,
  'Lần đầu được tự chọn một con đường, ta lại chỉ mong được nghe người nhà hỏi vì sao mình thích nó. Đến khi kể lại, có thể ta nhớ câu hỏi ấy lâu hơn cả kết quả kỳ thi.',
  'Ngày mới đi làm, được gọi tên mỗi khi có việc khó là một niềm vui. Vài năm sau, hãy nhìn lại xem có ai đã chịu ngồi xuống chỉ mình cách làm, hay mình vẫn phải thức khuya để giấu điều chưa biết.',
  'Một buổi chiều, cuộc hẹn do chính mình thu xếp lại là cuộc hẹn mình muốn hủy nhất. Những năm này, thử giữ một khoảng trống trên lịch trước khi người khác kịp nhờ. Điều gì bạn sẽ làm với buổi chiều ấy?',
  'Hãy thử kể lại một quyết định lớn cho người mới vào nghề. Chỗ đáng kể nhất có khi là đoạn bạn suýt nhận lời, rồi trở về sau bữa cơm và xin nghĩ thêm một đêm.',
  'Có việc ta giao đi rồi vẫn đứng ở cửa nhìn người khác làm. Nếu họ chọn một cách lạ mà vẫn giữ được lời hẹn với mọi người, liệu mình có thể yên lòng ra về sớm một hôm?',
  'Sau nhiều năm người khác quen hỏi ý, có khi khó nhất là được ngồi nghe một câu chuyện đến cuối. Thử một lần chờ người kể hỏi rồi mới góp lời. Biết đâu họ đã có cách của mình.',
  'Trong ngăn kéo có thể còn một cuốn sổ ghi những việc từng phải nhớ cho cả nhà. Nếu được giữ lại một trang để kể cho người sau, bạn sẽ chọn trang nào, vì sao?',
  'Một người trẻ ghé chơi, muốn học một việc tay mình từng làm rất thạo. Dạy chậm lại một chút, ta có dịp kể tên người đã dạy mình. Thế là trong căn phòng nhỏ có mặt tới ba thế hệ.',
  'Giả sử hôm nay được cùng người thân đi lại con đường cũ. Muốn dừng ở đâu lâu nhất? Một hàng cây, một bậc cửa hay căn nhà có người từng cho mình trú mưa?',
  'Có những món quà đến rất muộn. Một người quay lại nói rằng nhờ câu mình từng dặn, họ đã dám bắt đầu. Có ai bạn cũng muốn gửi một lời như vậy?',
  null,
];
const capitalize = (s) => s[0].toUpperCase() + s.slice(1);
const passages = [
  'Học cách trở về sau một lần làm sai',
  'Con đường mình chọn, niềm mong đợi của người nhà',
  'Từ người học việc đến người có nghề',
  'Cái giá của những lần được tín nhiệm',
  'Bữa cơm của những người cùng gánh vác',
  'Khi người khác làm theo cách của họ',
  'Ngày thôi được gọi bằng chức danh',
  'Tập nhờ cậy mà vẫn được tự quyết',
  'Những chuyện nên kể khi còn người nhớ',
  'Một việc đôi tay còn muốn làm',
  'Điều người đi sau giữ lại',
  'Trở lại lời hứa đầu đời',
];
// One illustrative family, followed across time. The two directions meet different houses.
function memory(i,forward){
  const scenes=[
    'Trở lại với đứa trẻ đi tìm tiền. Giả sử hôm ấy hai mẹ con đi hết con đường mà chẳng tìm thấy gì. Về đến cửa, mẹ đưa cho nó một chiếc túi có khóa, dặn mai nhớ mang theo. Điều có thể khiến đứa trẻ ngạc nhiên nhất là ngày mai mẹ vẫn để mình đi mua đồ. Có lẽ lòng tin được gây dựng từ những lần được giao lại chính việc mình vừa làm hỏng.',
    forward
      ? 'Giả như người nhà đã để dành tiền cho bạn học một nghề họ tin là chắc ăn. Gần đến ngày nhập học, bạn mới dám thú thật mình muốn đi con đường khác. Mẹ nhắc nhà mình chỉ đủ tiền cho một lần học. Nghe kỹ câu ấy, có lẽ bạn sẽ hiểu vì sao hai mẹ con thương nhau mà ngồi mãi vẫn chưa nói được với nhau điều cần nói.'
      : 'Giả như người bạn ngồi cùng bàn năm trước đã có tháng lương đầu tiên. Về đến nhà, bạn nghe kể bạn ấy vừa mua tặng mẹ một chiếc áo. Người kể chỉ khen chiếc áo đẹp. Riêng bạn, đang học dở một nghề và còn phải xin tiền nhà, lại nghe thành một lời so sánh. Có khi từ tối ấy, mình bắt đầu nghĩ đến chuyện bỏ học đi làm.',
    forward
      ? 'Trong đám bạn cùng học nghề, có người sớm mở được cửa hàng. Mình vẫn đứng sau quầy của người khác, nhưng mỗi khi khách đem món hàng hỏng trở lại, chính mình được gọi ra tìm nguyên do. Có một thứ vốn chỉ những người từng sửa đi sửa lại một lỗi mới tích cóp được. Họ biết chỗ nào dễ hỏng trước cả khi bắt tay vào làm.'
      : 'Giả như bạn nhận được lời mời đi làm xa đúng lúc người thương vừa tìm được một chỗ làm gần nhà. Cả hai đều mừng cho nhau, rồi suốt bữa cơm chỉ nói chuyện giá vé. Người muốn đi sợ mở miệng thành ích kỷ. Người muốn ở sợ nói thật lòng lại thành kẻ cản đường. Đôi khi phải nói được câu “em sợ một mình” rồi mới bàn được chuyện bao lâu về một lần.',
    forward
      ? 'Khi mới đi làm, người ta ao ước có một nơi để trở về. Đến khi đủ sức lo chỗ ở, ta lại có thể nhận thêm việc buổi tối để trả tiền căn nhà. Chiếc bàn ăn mua đủ ghế, vậy mà bao nhiêu bữa chỉ có một người ngồi. Câu chuyện về nhà cửa lúc này có lẽ nên bắt đầu bằng việc ngồi xuống ăn với nhau một bữa.'
      : 'Giả như hôm ấy một đứa trẻ đã nhờ bạn đến xem nó biểu diễn. Đến khi bạn về, nó kể hết cả buổi trong ba phút rồi chạy đi chơi. Bạn mở đoạn phim người nhà gửi, thấy nó bước ra sân khấu, đưa mắt tìm ai đó dưới hàng ghế một lúc rồi mới hát. Có những điều trẻ con thôi nhắc rất nhanh mà người lớn lại nhớ rất lâu.',
    forward
      ? 'Một chỗ làm mới hứa trả cao hơn. Người đầu tiên bạn muốn báo tin có lẽ cũng là người sẽ phải về sớm hơn mỗi ngày để lo bữa tối. Phần thu nhập tăng thêm có tên trong hợp đồng. Phần việc người ở nhà nhận thêm thì chẳng có tờ giấy nào ghi lại.'
      : 'Đến lúc cộng sổ, ta thường tính được ai đã góp bao nhiêu tiền vào nhà. Khó tính hơn là những năm một người nhận việc gần nhà cho người kia yên lòng đi xa. Sau này khi người ở lại muốn học tiếp, cả nhà có sẵn lòng đổi lịch sống thêm một lần, lần này vì họ?',
    forward
      ? 'Người làm cùng mình từ thuở cửa hàng còn nhỏ nay xin ra riêng. Thương thì có thương, lòng vẫn nhói khi nghĩ đến những người khách rồi sẽ đi theo họ. Buổi tiễn nhau có lẽ dễ hơn nếu ta nhớ ngày xưa cũng đã có người chịu dạy mình, dù biết sớm muộn gì mình cũng muốn tự đứng tên.'
      : 'Người đã quen trông nom cả nhà thường nhận ra mình xuống sức rất muộn. Một hôm đã định nghỉ, nghe ngoài bếp có tiếng bát đĩa lại đứng lên. Lần đầu cứ ngồi yên để người khác dọn, có khi phải cố lắm mới không gọi với vào dặn từng thứ để đâu.',
    'Một hôm đi ngang chỗ làm cũ, qua cửa kính thấy một người khác đang ngồi ở chiếc bàn quen. Chạnh lòng một chút cũng là chuyện thường. Mình đã gửi vào nơi ấy biết bao buổi sáng khỏe khoắn nhất đời. Bây giờ, một buổi sáng trọn vẹn lại thuộc về mình. Có người phải mất cả một mùa mới biết mình muốn dùng nó vào việc gì.',
    'Có thể bắt đầu từ một việc nhỏ như đi chợ. Người nhà thương nên đặt mua mọi thứ mang về. Chỉ đến khi được hỏi, người lớn tuổi mới kể ở chợ còn có bà bạn bán rau, tuần nào cũng để dành cho nhau một câu chuyện. Bớt được một chuyến đi, có khi mất luôn một dịp gặp người quen.',
    'Trong những câu chuyện nên kể, có cả lần mình đã xin lỗi quá muộn. Đến đoạn ấy, người nghe có thể nhận ra vì sao trong nhà cứ mỗi lần ai giận bỏ đi, bạn lại để phần cơm riêng. Những thói quen tưởng rất bình thường đôi khi là cách một người sửa mãi một chuyện cũ.',
    'Chẳng hạn, chỉ cách khâu lại chiếc khóa túi. Mũi chỉ ở góc phải may hai lượt vì chỗ ấy dễ bục. Người trẻ có thể quên ngay đường kim, nhưng còn nhớ bàn tay đã xoay chiếc túi về phía mình để mình nhìn cho rõ.',
    'Một ngày nào đó, đến lượt người ấy đưa cho con một chiếc túi có khóa. Có lẽ họ cũng chẳng nhớ mình học cách ấy từ ai. Trong gia đình, có những điều tốt lành được truyền đi lặng lẽ đến mức tên người khởi đầu đã khuất sau bao lần người sau làm theo.',
    'Đứa trẻ ở đầu sách có thể chẳng bao giờ tìm lại được món tiền đã mất. Nhưng nếu sau này, trước lỗi lầm của một người khác, nó còn nhớ cho người ấy cơ hội làm lại, thì buổi chiều hai mẹ con đi tìm hôm ấy đã để lại một điều rất quý.'
  ];
  return scenes[i];
}
export function decadeStory(c,p,i) {
  const v=lens(c,p.id);
  const [trait,,growth]=threads[v.lead.ref];
  const forward=house(c,'父母').decade[0]<house(c,'兄弟').decade[0];
  const frame=[
    'Thói quen '+trait+' khiến tôi nghĩ đến những lần đứa trẻ tự nhủ ngày mai mình sẽ làm tốt hơn. Muốn làm được điều đó, trước hết nó cần có một ngày mai để thử.',
    'Ở tuổi này, người quen '+trait+' có thể gật đầu trước khi kịp hiểu mình đang muốn gì. Sẽ có ích nếu mình được thử một ngày theo người đang làm nghề ấy, xem cả việc họ phải làm đi làm lại mỗi chiều khi khách đã về.',
    (forward ? 'Trong những năm học nghề, khả năng ' : 'Lời mời đi xa có sức nặng cũng bởi nó đem đến một dịp thử sức. Trong nghề, khả năng ')+v.gift+' có thể đem lại một cơ hội. Người đáng để theo học lâu dài là người chịu chỉ cho bạn thấy vì sao hôm ấy bạn làm đúng. Nhờ thế đến nơi khác, thiếu họ bên cạnh, bạn vẫn biết cách làm.',
    'Một người biết '+v.gift+' thường được nhờ thêm. Lúc nhận việc, mình chỉ tính số giờ phải làm. Người ở nhà lại tính cả số buổi đã chờ, những lần phải thay mình đưa đón và những chuyện buồn định kể rồi thôi.',
    'Đến khi đã từng lo cho nhiều người, có lẽ ta hiểu vì sao một người biết '+v.gift+' vẫn có thể làm người bên cạnh thấy tủi. Có những hôm điều họ mong chỉ là được ngồi ăn với mình ngay khi thức ăn còn nóng.',
    'Nhiều năm quen '+trait+', ta dễ thấy sốt ruột khi nhìn một người trẻ làm chậm. Giá trị của những năm mình đi trước nằm cả ở chỗ biết lúc nào nên để người ấy làm đến cùng, kể cả khi mình đã nhìn thấy một cách nhanh hơn.',
    'Nếu một ngày thôi đảm đương việc cũ, khả năng '+v.gift+' vẫn còn nguyên. Có lẽ lúc ấy ta mới có dịp lựa xem mình muốn dành nó cho ai, vào những ngày nào, và bao giờ thì muốn nghỉ.',
    'Với người từng quen '+trait+', để người khác lo cho mình đôi khi là một thay đổi khó khăn. Có việc muốn nhờ con cháu làm hộ, cũng có món đồ muốn tự tay chọn, dù phải đi chậm hơn một chút.',
    'Trong chuyện kể về người từng biết '+v.gift+', đừng quên kể cả lần người ấy cần được giúp. Con cháu nghe chuyện có thể thôi xấu hổ về một quãng đời chật vật của chính mình.',
    'Nếu được chọn một việc để chỉ lại cho người khác, có lẽ bạn sẽ nhận ra thói quen '+trait+' đã theo mình qua nhiều nơi, kể cả khi công việc cũ chẳng còn.',
    'Giả như người tìm về thăm đã học được ở bạn cách '+v.gift+', điều đáng mừng nhất có lẽ là hôm nay họ đã đem điều ấy giúp một người bạn chưa từng gặp.',
    'Đi đến cuối vòng cung, tôi muốn trở lại một điều khó học trên lá số này, ấy là '+threads[lens(c,'命宫').lead.ref][2]+'. Những mốc cuối chỉ là cách chia thời gian trong sách, không cho biết một người sẽ sống đến bao giờ.',
  ][i];
  const reflection=[
    '', 'Nếu có lúc bạn thấy mình dễ '+v.cost+', hãy thử tự hỏi mình còn muốn đi con đường ấy hay không nếu chẳng có ai cùng tuổi để so bì.',
    'Lúc ấy, điều khó học hơn cả một ngón nghề có lẽ là '+growth+'.',
    'Bạn có thể rất giỏi xoay xở mà vẫn có lúc '+v.cost+'. Điều khó là nhận ra điều ấy khi người bên cạnh còn muốn kể cho mình nghe.',
    'Để cùng nhau đi tiếp, đến lượt mình phải học cách '+growth+'.',
    'Từng ấy năm làm lụng đã dạy mình nhiều điều. Riêng chuyện '+growth+' có lẽ phải học ngay từ người sắp thay mình.',
  ];
  return {heading:passages[i],text:join(ageStories[i], memory(i,forward),frame,reflection[i])};
}
const moments={
  命宫:['Một quyết định mang tên mình','Có những quyết định ta đem hỏi rất nhiều người, trong lòng lại chỉ chờ một người nói đúng điều mình muốn nghe. Nếu gấp tờ giấy ghi ý kiến của họ lại, còn lý do nào khiến bạn muốn đi tiếp?','Điều đáng nhớ sau một lần tự quyết là mình đã đối đãi ra sao với người từng khuyên mình chọn khác. Họ có thể đã nhìn thấy một cái giá mà lúc ấy ta chưa tính đến.'],
  父母:['Khi nhà mình chưa yên lòng','Trong lời ngăn một đứa con đi xa, có thể có cả ký ức về lần người lớn từng đi mà chẳng có ai đón. Kể cho nhau nghe nỗi lo ấy có khi hữu ích hơn tranh luận nơi nào tốt hơn.','Có ngày chính người từng ngăn bạn đi lại giục bạn lên đường. Biết đâu điều đã đổi là họ được nghe đủ về cuộc sống bạn đang tự lo lấy.'],
  福德:['Một buổi tối không ai gọi','Đã bao giờ được nghỉ mà mình vẫn cứ mở điện thoại ra xem có ai cần đến mình chưa? Có khi ta nhớ cảm giác được cần đến hơn cả công việc đang làm.','Khi lòng đã yên hơn, hãy nhớ xem điều gì giúp mình ngủ ngon trở lại. Những ngày bận sau này, đó có thể là điều đầu tiên mình cần giữ.'],
  田宅:['Đường về nhà','Một căn phòng rẻ hơn có thể lấy mất hai giờ đi đường mỗi ngày. Hãy thử nghĩ xem hai giờ ấy trước đây mình dành cho ai, rồi mới tính khoản tiết kiệm ấy đáng bao nhiêu.','Một nơi ở thành nhà từ những thói quen rất nhỏ. Hôm đi xa, mình nhớ tiếng ai mở cửa, hay nhớ một góc chỉ ở đó mình mới được ngồi yên?'],
  官禄:['Việc mình sẽ còn muốn làm','Lúc chọn việc, ta dễ hình dung buổi đầu được chào đón. Khó hình dung hơn là một sáng thứ hai bình thường, sau khi đã thạo việc và chẳng còn ai khen. Phần nào của ngày ấy vẫn khiến mình muốn dậy sớm?','Đôi khi ta tiếc một chức vụ vì nhớ những người từng làm cùng. Trước khi quay lại việc cũ, có lẽ nên gặp họ một lần, xem điều mình muốn tìm lại là nghề hay tình bạn.'],
  仆役:['Một lần cùng đứng tên','Hai người làm chung có thể nhớ rất khác nhau về ngày đầu. Một người nhớ số tiền đã bỏ ra, người kia nhớ những tháng mình làm mà chưa nhận lương. Cả hai đều có lý do để thấy phần mình chưa được hiểu.','Có người từng làm chung rồi thôi mà đến lúc cần vẫn gọi nhau được. Thử nhớ buổi chia tay ấy, điều gì đã giúp cả hai giữ được tình bạn?'],
  迁移:['Đến một nơi chưa ai biết mình','Ở nơi cũ, chỉ cần nói nửa câu đã có người hiểu. Đến nơi mới, việc phải kể lại mình biết làm gì đôi khi khiến ta ngỡ bao năm cố gắng đều mất cả. Tay nghề vẫn còn đó, chỉ có lòng tin của người khác là cần thời gian gây dựng.','Khi đã quen đường, hãy nhớ buổi đầu mình từng đứng ngập ngừng ở cửa. Có ai mới đến đang cần một lời giới thiệu như mình từng cần không?'],
  疾厄:['Một ngày được phép chậm lại','Có người chỉ chịu nghỉ khi mọi việc đã xong. Vậy mà trong nhà, hết bữa cơm này đã đến bữa cơm khác. Một ngày nghỉ thật sự đôi khi bắt đầu từ việc có người khác tự nhớ hôm nay cần làm gì.','Nếu đã từng được ai đỡ cho một quãng mệt, chắc ta nhớ nhất lúc họ tự tay thu xếp mọi việc rồi mới bảo mình cứ yên tâm nghỉ.'],
  财帛:['Giá của một giờ làm thêm','Nhận được tiền công đầu tiên, ta thường nhớ mình đã mua gì. Đi làm lâu hơn, có một phép tính khác. Sau khi trừ tiền đi lại, những bữa ăn vội và phần phải thuê người làm thay, mình còn giữ được bao nhiêu của một giờ làm thêm?','Có khoản dành dụm quý nhất ở chỗ nó cho mình thì giờ tìm việc khác. Nhìn lại lần từng cần tiền gấp, bạn muốn để sẵn cho mình bao lâu để khỏi phải nhận lời ngay?'],
  子女:['Để người sau tự thử','Có lúc vừa thấy một người trẻ sắp làm sai, ta đã đưa tay cầm lấy. Đỡ được một lần hỏng, nhưng cũng có thể mất dịp biết họ đã hiểu đến đâu. Với việc còn sửa được, cứ thử chờ nghe họ giải thích trước.','Lúc người từng cần mình chỉ từng bước bắt đầu có ý riêng, niềm vui có khi đi cùng chút hụt hẫng. Biết đâu hôm ấy mới là ngày công dạy dỗ có kết quả.'],
  夫妻:['Chuyện chưa kịp kể','Một người về muộn, người kia nói đã ăn rồi. Câu ấy có thể rất thật mà vẫn còn thiếu. Điều họ chờ suốt buổi tối có khi là được kể một chuyện vui ngay lúc niềm vui ấy còn nguyên.','Có khi hai người nhớ rất rõ lý do lần ấy về muộn, lại không nhớ sau đó đã dành cho nhau buổi tối nào. Một cuộc hẹn mới cần có cả ngày giờ và người chịu thu xếp.'],
  兄弟:['Người ở gần, người ở xa','Khi nhà có việc, người ở xa nhớ khoản tiền mình gửi. Người ở gần nhớ những buổi xin nghỉ, ngồi chờ và chạy đi chạy lại. Nếu hai bên chỉ kể phần dễ đếm nhất, một người sẽ thấy công mình cứ thế biến đi.','Sau những lần gọi nhau chỉ để bàn việc nhà, một cuộc gọi hỏi thăm riêng cuộc sống của nhau có khi lại là điều anh chị em nhớ lâu nhất.']
};
export function yearEssay(c,a,age,revisit){
  const p=c.palaces[a.minor],v=lens(c,p.id);
  const [heading,first,later]=moments[p.id];
  const changes=overlay(c,a.stem);
  const local=changes.find(x=>x.branch===p.branch);
  const angle=local ? [
    'Điều thuận có thể đến từ một mối quen từng được mình chăm chút từ trước.',
    'Hãy để ý xem người đứng ra chịu trách nhiệm có được tự chọn cách làm hay không.',
    'Có một việc đáng kể lại cho người khác nghe, kể cả phần mình đã phải học lại.',
    'Chỗ khiến mình ngại nhắc đến thường là chỗ cần được nói cho rõ nhất.'
  ][changes.findIndex(x=>x.ref===local.ref)] : '';
  return {heading:age<16?'Câu chuyện của người lớn với trẻ':heading,text:age<16?childQuestions[p.id]:join(
    revisit?later:first,
    revisit?'Lần này, nếu vẫn thấy mình dễ '+v.cost+', thử nhớ lại lần trước mình đã cần ai ở bên.':
      'Ở '+vn(p.id)+', điều bạn có thể làm tốt là '+v.gift+'. Khó hơn là nhận ra lúc mình bắt đầu '+v.cost+'.',
    angle
  )};
}
