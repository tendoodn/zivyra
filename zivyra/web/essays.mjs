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
function firstPage(c) {
  const self = lens(c, '命宫'),
    road = lens(c, '迁移'),
    work = lens(c, '官禄'),
    money = lens(c, '财帛');
  const body = c.palaces.find((p) => p.isThan);
  return join(
    'Một lần nhận lời có thể theo người ta rất lâu. Hôm đầu chỉ là giúp ai đó làm nốt một việc. Đến khi việc ấy thành nghề, thành kế sinh nhai, có khi thành cả chỗ dựa của người thân, ta mới giật mình tự hỏi mình đã chọn con đường này từ bao giờ.',
    'Muốn lần lại đầu mối ấy, trên lá số này hãy đọc từ ' +
      self.text +
      '. Điều đáng quý ở đây là khả năng ' +
      self.gift +
      '. Nhưng cái giỏi cũng có cái giá của nó. Khi đã quen được trông cậy, người ta dễ ' +
      self.cost +
      '.',
    self.p === self.seat
      ? 'Ra ngoài, câu chuyện lại đổi khác. ' +
          road.text +
          ' gợi một cách ứng xử nữa, ấy là ' +
          road.gift +
          '. Hãy nhớ đến lần mình phải làm việc giữa những người chưa biết mình là ai. Khi ấy, điều gì đã khiến họ chịu giao việc cho mình?'
      : 'Bởi chính tinh được xét từ Thiên Di, hãy nhớ đến một lần đổi môi trường. Cũng một sở trường ấy, ở nơi quen có thể ít ai nhận ra, sang nơi khác lại thành điều người ta tìm đến nhờ mình. Đó là lý do khi đọc Mệnh ở đây phải kể cả hoàn cảnh.',
    'Đi hết cuốn sách, xin trở về với lần nhận lời ấy. Đọc đến Quan Lộc, thử xét xem ' +
      names[work.lead.ref] +
      ' gợi điều gì về cách làm nghề. Đến Tài Bạch, hãy xem ' +
      names[money.lead.ref] +
      ' đặt ra câu hỏi nào về cái giá của công sức.' +
      (body ? ' Riêng nơi Thân cư ' + vn(body.id) + ', hãy dừng lâu hơn một chút.' : ''),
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
export function deepenLife(pages, c) {
  pages[0][2] = firstPage(c);
  pages[1][2] =
    'Suốt những năm còn nhỏ, ta mượn cách người trong nhà cư xử để dò xem thế nào là đúng. Lớn lên, có điều ta giữ y nguyên, có điều phải mất bao năm mới dám làm khác. Ba đoạn dưới đây xin đọc như những câu hỏi đặt vào ký ức của chính mình.';
  pages[2][2] =
    'Qua những năm đầu đời, một nếp tính dần đi vào từng việc. Cùng một người có thể rất quyết đoán khi đi làm, lại đắn đo mãi trước một lời thưa với cha mẹ. Mười hai cung cho phép giữ lại cả hai nét ấy.';
  const start = house(c, '命宫').branch;
  const roles = c.palaces.find((p) => p.isThan);
  pages[3][2] =
    'Nếu mười hai cung cho ta nhìn quanh một lượt những việc của đời người, thì đại hạn làm ta dừng ở một nơi lâu hơn. Mười năm là khoảng đủ dài để điều từng giúp mình lúc đầu trở thành điều cần học cách buông ở cuối chặng. Những đoạn nói về nghề, nhà và tình thân dưới đây là hình ảnh minh họa cho từng cung, cần đặt lại cho đúng lứa tuổi.';
  pages[4][2] =
    'Trước khi đọc lại từng năm, hãy tự nhớ một việc mình đã chọn và một việc ngoài ý muốn. Đọc đến đoạn nào thấy không hợp, xin cứ giữ lấy ký ức thật. Không cần sửa chuyện đã qua cho vừa lời sách.';
  pages[5][2] =
    'Ở mỗi năm, hãy bắt đầu từ việc đang dở trong đời mình. Trước hết nhìn tiểu hạn, rồi tìm xem sao nào mang Lộc, Quyền, Khoa hoặc Kỵ đi vào việc ấy. Khi nhiều dấu hiệu cùng trở về một cung, hãy dành thêm thời giờ suy xét, đừng vội đếm thành nhiều lần may rủi.';
  pages[6][2] =
    'Mười hai tháng dưới đây là lịch để đọc lại chính mình. Mỗi tháng thử một việc, rồi ghi điều thật sự diễn ra. Tháng Giêng bắt đầu ở Mệnh. Đến tháng Chạp, câu chuyện đã đi một vòng qua những người gần gũi nhất. Chưa dùng phép an lưu nguyệt để đoán việc từng tháng.';
  const work = lens(c, '官禄'), money = lens(c, '财帛'), self = lens(c, '命宫');
  pages[2][2] = join(pages[2][2],
    'Trở lại lần nhận lời ở đầu sách. ' + self.text + ' gợi cái duyên ban đầu, khi ta có dịp ' + self.gift +
    '. Đến lúc người ta trả công đều đặn cho việc ấy, câu hỏi đã khác. Nếu ngày mai được trả gấp đôi, bạn muốn làm thêm hay muốn có người cùng gánh?');
  pages[3][2] = join(pages[3][2],
    'Hãy đặt hai đoạn vừa đọc cạnh nhau. ' + work.text + ' gợi cách bạn làm nghề, còn ' + money.text +
    ' nhắc đến phần thu về. Có năm tay nghề tiến rất xa mà tiền dành dụm vẫn thế. Thử nhớ xem công sức năm ấy đã đi đâu. Có người nhận dạy một người mới, có người học lại từ đầu một nghề mình từng nghĩ đã thạo.',
    'Ở Quan Lộc, chỗ đáng giữ là khả năng ' + work.gift + '. Nhưng khi tính phần mình, hãy coi chừng lúc vô tình ' + money.cost +
    '. Thử chọn một việc từng làm không lấy tiền rồi tự hỏi, nếu người học việc của mình cũng nhận lời như vậy, mình sẽ khuyên họ điều gì?');
  pages[5][2] = join(pages[5][2],
    'Còn nhớ người học việc ở chương đại hạn chứ? Khi đọc đến một năm đã qua, hãy thử kể cho người ấy nghe một quyết định mình từng đổi ý. Nhớ cả điều mình chưa biết lúc đó. Như thế ta dễ công bằng hơn với người đã phải chọn ngày ấy, là chính mình.');
  pages[7][1].at(-1).text +=
    '\n\nCòn lần nhận lời ở đầu sách, bây giờ nhìn lại, có việc nào bạn vẫn muốn nhận thêm lần nữa? Nếu có, hãy nhớ cả những bàn tay từng đỡ mình khi mới học việc. Biết đâu lúc này, điều nên làm nhất là để một người khác có được lần đầu tiên như mình ngày trước.';
  for (const p of c.palaces) {
    const i = (p.branch - start + 12) % 12;
    const [heading, example, close] = scenes[p.id];
    const v = lens(c, p.id),
      other = lens(c, c.palaces[p.oppositeBranch].id);
    const chapter = pages[2][1][i];
    chapter.text += join(
      '\n\n' + example,
      (p === roles ? 'Thân cũng cư tại đây, nên chuyện này đáng được xét kỹ hơn. ' : '') +
        (v.seat === p
          ? 'Ở thế ' +
            v.text +
            ', có thể trông vào khả năng ' +
            v.gift +
            '. Khi quá tay, cũng dễ ' +
            v.cost +
            '.'
          : 'Vì ' +
            v.text +
            ', chuyện vừa kể cần được nhìn từ cả phía ' +
            vn(other.p.id) +
            '. Điều có thể học từ phía ấy là ' +
            v.gift +
            '.'),
      close,
    );
    const month = pages[6][1][i];
    month.text = join(
      heading + '. ' + month.text,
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
export function turn(c, p, other, age) {
  const [matter, condition] = tasks[p.id];
  if (age < 16) return 'Gợi ý để người lớn trò chuyện với trẻ. ' + childQuestions[p.id];
  return (
    'Giả như trong năm phải ' +
    matter +
    ', câu hỏi đầu tiên là ' +
    condition +
    '. ' +
    (p === other
      ? 'Hai phép an cùng trở về một cung nên có thể xét cho đến nơi một việc ấy.'
      : 'Nhìn từ ' + vn(other.id) + ', còn một việc có thể làm trước, ấy là ' + tasks[other.id][2] + '.')
  );
}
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
  const line = views.map((v, i) => labels[i] + ' có thể ' + v.gift).join('. ') + '.';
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

const lessons = {
  命宫: 'Có khi lời khen “chỉ có bạn làm được” khiến ta khó lùi hơn một lời ép buộc. Đáng nhận nhất là việc cho phép mình trưởng thành sau khi làm xong, kể cả lúc người khác chẳng biết mình đã gắng sức đến đâu.',
  父母: 'Muốn biết một nếp cũ còn hợp hay không, thử nhìn xem người trong nhà có dám báo tin xấu cho nhau sớm không. Nếu mỗi lần gặp khó ai cũng giấu cho đến phút cuối, có lẽ điều nên đổi trước là cách đón nhận lời thú thật.',
  福德: 'Phúc trong đời thường có khi là biết mình có thể gõ cửa nhà ai khi gặp chuyện. Những ngày bình an, hãy nhớ đến người mình vẫn tìm khi có việc và ghé thăm họ một lần khi chưa cần nhờ vả.',
  田宅: 'Một chỗ ở có thể tăng giá mà người ở trong lại mất dần buổi tối dành cho nhau. Khi cân nhắc đổi nhà, nên thử đi hết quãng đường từ nơi làm việc trở về vào đúng giờ tan tầm.',
  官禄: 'Một dấu hiệu của việc đã chín nghề là có thể nói rõ mình không nhận làm điều gì. Để đi tới đó, nên giữ lại một việc làm chưa vừa ý, xem kỹ vì sao lần ấy mình đã nhận quá khả năng.',
  仆役: 'Một mối giao tình bền thường chịu được một lần từ chối. Trước khi hứa giúp, hãy thử nói rõ phần mình chưa lo được và xem đôi bên có còn đủ tin cậy để tìm thêm người khác không.',
  迁移: 'Đi xa có thể làm sáng lên một tài vốn không được dùng ở nơi quen. Cũng cần thử xem khi hết sự mới lạ, ta còn thích công việc thật sự ở nơi ấy đến đâu.',
  疾厄: 'Có một thứ thời gian thường bị bỏ sót khi tính công, ấy là thời giờ để hồi sức. Muốn giữ một nhịp làm việc lâu dài, hãy để ý cả ngày hôm sau mỗi đợt gắng sức.',
  财帛: 'Khi một nguồn thu bắt đầu đều, người ta dễ lấy tháng khá nhất làm mức chi thường ngày. Hãy nhìn cả những tháng vắng việc để biết khoản nào mình có thể nhận trách nhiệm lâu dài.',
  子女: 'Điều được trao lại bền nhất nhiều khi là cách tự sửa một sai sót. Hãy kể cho người học một lần chính mình đã làm hỏng việc, nhất là đoạn mình đã phải đi tìm ai để học lại.',
  夫妻: 'Có những lần người thân cần nghe mình nói rõ sẽ về lúc nào hơn là nghe lời hứa sau này sẽ bù đắp. Nhìn lại những lời hẹn nhỏ được giữ qua nhiều tháng sẽ thấy tình nghĩa có chỗ nương tựa ở đâu.',
  兄弟: 'Trẻ thì ở gần, lớn lên mỗi người có một nếp sống và sức cáng đáng riêng. Một việc từng chia đều cách đây mười năm nay có khi phải bàn lại từ đầu. Bàn sớm thì dễ còn giữ được tình.',
};
const ageStories = [
  'Có đứa trẻ chỉ dám thử khi biết người lớn sẽ chờ mình làm chậm. Hãy nhớ một lần buộc mãi chưa xong dây giày. Khi ấy, ai cúi xuống làm hộ, ai đứng bên kiên nhẫn chỉ từng nút thắt?',
  'Có lần đầu tự chọn một con đường, ta lại chỉ mong được nghe người nhà hỏi vì sao mình thích nó. Đến khi kể lại, có thể ta nhớ câu hỏi ấy lâu hơn cả kết quả kỳ thi.',
  'Ngày mới đi làm, được gọi tên mỗi khi có việc khó là một niềm vui. Vài năm sau, hãy nhìn lại xem có ai đã chịu ngồi xuống chỉ mình cách làm, hay mình vẫn phải thức khuya để giấu điều chưa biết.',
  'Một buổi chiều, cuộc hẹn do chính mình thu xếp lại là cuộc hẹn mình muốn hủy nhất. Những năm này, thử giữ một khoảng trống trên lịch trước khi người khác kịp nhờ. Điều gì bạn sẽ làm với buổi chiều ấy?',
  'Hãy thử kể lại một quyết định lớn cho người mới vào nghề. Chỗ đáng kể nhất có khi là đoạn bạn suýt nhận lời, rồi trở về sau bữa cơm và xin nghĩ thêm một đêm.',
  'Có việc ta giao đi rồi vẫn đứng ở cửa nhìn người khác làm. Nếu họ chọn một cách lạ mà vẫn giữ được lời hẹn với mọi người, liệu mình có thể yên lòng ra về sớm một hôm?',
  'Sau nhiều năm người khác quen hỏi ý, có khi khó nhất là được ngồi nghe một câu chuyện đến cuối. Thử một lần chờ người kể hỏi rồi mới góp lời. Biết đâu họ đã có cách của mình.',
  'Trong ngăn kéo có thể còn một cuốn sổ ghi những việc từng phải nhớ cho cả nhà. Nếu được giữ lại một trang để kể cho người sau, bạn sẽ chọn trang nào, vì sao?',
  'Một người trẻ ghé chơi, muốn học một việc tay mình từng làm rất thạo. Dạy chậm lại một chút, ta có dịp kể tên người đã dạy mình. Thế là trong căn phòng nhỏ có mặt tới ba thế hệ.',
  'Giả sử hôm nay được cùng người thân đi lại con đường cũ. Muốn dừng ở đâu lâu nhất? Một hàng cây, một bậc cửa hay căn nhà có người từng cho mình trú mưa?',
  'Có những món quà đến rất muộn. Một người quay lại nói rằng nhờ câu mình từng dặn, họ đã dám bắt đầu. Có ai bạn cũng muốn gửi một lời như vậy?',
  'Khép vòng đại hạn, xin đọc lại chuyện nhận lời ở đầu sách. Trong bao lần đưa tay giúp người, lần nào cũng là lúc chính mình được nâng đỡ?',
];
export function decadeStory(c, p) {
  const opposite = c.palaces[p.oppositeBranch];
  const [a, b] = p.trine.map((i) => c.palaces[i]);
  return join(
    lessons[p.id],
    ageStories[Math.floor(p.decade[0]/10)],
    lens(c,p.id).text + ' gợi khả năng ' + lens(c,p.id).gift +
      '. Khi việc ấy đi quá xa, ta dễ ' + lens(c,p.id).cost + '.',
    'Trong tam hợp, ' +
      vn(a.id) +
      ' gợi chuyện ' +
      tasks[a.id][0] +
      ', còn ' +
      vn(b.id) +
      ' đưa ta tới việc ' +
      tasks[b.id][0] +
      '. Nếu cả hai cùng cần đến mình, câu hỏi từ phía ' +
      vn(opposite.id) +
      ' sẽ giúp cân nhắc thứ tự. ' +
      capitalize(tasks[opposite.id][1]) +
      '?',
  );
}
const capitalize = (s) => s[0].toUpperCase() + s.slice(1);
export function yearEssay(c, a, age, decade) {
  const [loc, quyen, khoa, ky] = overlay(c, a.stem);
  const domain = (x) => c.palaces[x.branch].id;
  const moves = [loc, quyen, khoa, ky].map((x) => tasks[domain(x)]);
  const p = c.palaces[a.minor];
  const star = [loc, quyen, khoa, ky].find((x) => x.branch === p.branch);
  const lines = [
    'Lộc gợi một chỗ có thể nhờ cậy. Khi cần ' +
      moves[0][0] +
      ', hãy nhớ tới điều mình đã gây dựng trước đó và người từng sẵn lòng cùng làm.',
    'Quyền đưa câu hỏi về người đứng ra quyết định. Trong việc ' +
      moves[1][0] +
      ', điều nên bàn cho rõ là ' +
      moves[1][1] +
      '.',
    'Khoa gợi phần công sức cần được người khác hiểu đúng. Trước khi ' +
      moves[2][0] +
      ', có thể ' +
      moves[2][2] +
      '.',
    'Kỵ là chỗ dễ nghĩ mãi chưa yên. Với chuyện ' +
      moves[3][0] +
      ', thử đặt lại câu hỏi cho gọn. ' +
      capitalize(moves[3][1]) +
      '?',
  ];
  const focus =
    star ||
    [loc, quyen, khoa, ky].find((x) => x.branch === p.oppositeBranch) ||
    [loc, quyen, khoa, ky].find((x) => p.trine.includes(x.branch)) ||
    ky;
  const idx = [loc, quyen, khoa, ky].indexOf(focus);
  const position = star ? 'ngay tại cung tiểu hạn' : focus.branch === p.oppositeBranch ? 'ở đối cung của tiểu hạn' : p.trine.includes(focus.branch) ? 'trong tam hợp của tiểu hạn' : 'trên lá số năm';
  const stage = decade && age - decade.decade[0];
  const angle = !decade || age < 18 ? '' : [
    'Bước đầu của chặng mới thường còn vướng một lời hứa cũ. Trước khi nhận thêm, hãy nhớ xem mình đã hẹn gì với ai.',
    'Qua một năm, điều từng làm vì nể dễ thành phần việc mặc nhiên của mình. Nếu được hỏi lại từ đầu, bạn còn nhận phần ấy chứ?',
    'Đến lần thứ ba phải thu xếp cùng một việc, thử để người từng đứng ngoài cùng làm một lượt. Có khi họ chỉ thiếu dịp bắt đầu.',
    'Một cách làm từng rất hợp nay có thể đã chật. Hãy nhớ người gần nhất từng góp ý, kể cả khi lời ấy lúc đầu hơi khó nghe.',
    'Gần nửa chặng, thử nhìn một ngày bình thường. Việc nào bạn mong nhất từ đầu năm mà đến tối vẫn phải xếp sau cùng?',
    'Qua nửa chặng, hãy dành một buổi kể lại điều đã học được. Chỗ mình phải ngừng lâu để tìm lời thường là chỗ còn cần nghĩ thêm.',
    'Người từng đỡ mình thuở đầu có thể đã lui về phía sau. Có điều gì bạn làm được hôm nay nhờ một lần họ đã kiên nhẫn chờ?',
    'Tới đây, thử bàn giao một việc nhỏ. Khi người khác làm theo cách riêng, điều gì thật sự cần giữ cho đúng?',
    'Gần cuối chặng, hãy hỏi người cùng đi xem họ nhớ nhất điều gì. Câu chuyện họ kể có thể khác hẳn điều bạn tự hào nhất.',
    'Khép chặng này, thử gọi tên một việc đã đủ. Đôi khi lời khó nói nhất lại là lời cảm ơn người đã cùng mình làm đến hôm nay.',
  ][stage];
  return (
    focus.text + ' ' + position + '. ' + lines[idx] +
    (angle ? '\n\n' + angle + ' Trở về chuyện ' + tasks[p.id][0] + ', ' + tasks[p.id][1] + '?' : '') +
    (loc.branch === ky.branch && loc.branch === focus.branch
      ? ' Lộc và Kỵ cùng về một cung. Điều đem lại chỗ dựa cũng có thể là điều khiến mình bận lòng nhất, nên xét riêng từng sao mang Hóa.'
      : '')
  );
}
