import { vn } from './labels.mjs';
import { ids } from './essays.mjs';

// The first four rows cover trines, followed by six opposite pairs.
// Two distinct moments in each trine: making a choice and seeing its cost.
const trines = [
  [
    ['Thử phụ một việc vừa sức giúp em nhận ra mình khéo ở khâu nào.', 'Được giao tiền mua đồ cho lớp, em tập ghi lại từng khoản và trả phần thừa.'],
    ['Khi chọn việc đầu đời, hãy nhìn xem sau sáu tháng mình có thể tự làm được việc gì mà hôm nay còn phải nhờ.', 'Một lời mời làm thêm đáng cân nhắc hơn khi đã tính cả giờ sửa bài và chi phí đi lại.'],
    ['Nếu định nhận thêm khách, hãy dành một tuần ghi lại giờ làm thực tế của từng đơn. Việc đem lại doanh thu nhiều nhất có thể đang lấy hết thời gian dành cho khách quen.', 'Lúc bàn lại thu nhập, những lần mình giúp cả nhóm tránh làm lại từ đầu là bằng chứng rõ hơn số tối ở lại muộn.'],
    ['Muốn giữ nghề mà bớt bận, có thể nhận phần xem lại sản phẩm thay vì đứng ra làm trọn cả đơn.', 'Khi dạy nghề cho người sau, nên nói rõ phần nào mình giúp vì tình nghĩa và phần nào cần tính công.'],
  ],
  [
    ['Một lời chỉ dẫn ở nhà sẽ dễ nhớ hơn khi em thử làm cùng bạn.', 'Hãy để em kể lại cách một bạn đã giúp mình và tự chọn một việc có thể giúp lại.'],
    ['Người đi trước có thể giới thiệu một chỗ học nghề. Muốn giữ lòng tin, hãy tự hẹn ngày báo lại kết quả.', 'Khi được bạn chỉ một cách làm hay, thử giảng lại cho người mới sẽ lộ ra chỗ mình còn hiểu lơ mơ.'],
    ['Nếu người thân nhờ tìm việc cho con, hãy giúp bằng một cuộc gặp để người trẻ tự trình bày sở trường của mình.', 'Khi giao việc cho người mới, nên để một người hướng dẫn đến cùng. Nhiều lời dặn trái nhau thường khiến người học ngại thử.'],
    ['Một người bạn cùng thời có thể giúp nối lại những câu chuyện gia đình mà lớp sau chưa từng nghe.', 'Khi con cháu nhờ giới thiệu người quen, nên để đôi bên tự bàn điều kiện để giữ được tình nghĩa lâu dài.'],
  ],
  [
    ['Một lần đi chơi cùng lớp có thể giúp em tìm được bạn hợp tính ngoài nhóm quen.', 'Sau một ngày đông người, trẻ có thể cần ngồi yên một lúc trước khi kể chuyện với người thân.'],
    ['Khi hai người tính chuyện đi xa, nên bàn cả những buổi mỗi người muốn dành cho bạn bè riêng.', 'Một chuyến đi có việc bất ngờ thường cho thấy hai bên có biết đổi kế hoạch để người kia bớt mệt hay không.'],
    ['Nếu một bên phải đi xa thường xuyên, hãy giữ một khoảng giờ cả hai có thể trò chuyện mà không phải tranh thủ giữa hai cuộc gọi.', 'Sau một đợt bận rộn, một buổi chỉ có hai người thường dễ thu xếp hơn chuyến đi dài cứ phải dời mãi.'],
    ['Khi một người thích đi còn người kia ngại đường xa, chọn một điểm gần nhà sẽ giữ được niềm vui cùng nhau.', 'Giữ một nhóm bạn riêng cũng giúp hai người có chuyện mới để kể nhau nghe khi trở về nhà.'],
  ],
  [
    ['Chia một góc học yên tĩnh cho từng người giúp các em đỡ phải chờ nhau đến khuya.', 'Khi anh em có giờ ngủ khác nhau, một chiếc đèn đọc riêng có thể giải quyết chuyện tranh cãi mỗi tối.'],
    ['Ở chung với người thân, nên nói trước giờ đi làm và giờ nghỉ để chia việc nhà cho vừa sức.', 'Nếu tạm về nhà sau một đợt làm xa, hãy nhận phần việc đều đặn để người ở nhà cũng có ngày nghỉ.'],
    ['Khi nhà có người cần chăm nom, anh em nên tính cả những đêm người ở gần phải thức giấc.', 'Nếu sửa nhà cho người lớn tuổi, hãy đi cùng họ một vòng từ giường ngủ tới cửa để biết chỗ nào cần sửa trước.'],
    ['Nếu muốn tiếp tục ở nhà mình, nên cùng người thân thử cách gọi nhau khi cần giúp vào ban đêm.', 'Anh em có thể thay nhau ghé thăm vào ngày thường để việc đi chợ, nấu ăn không dồn cả vào cuối tuần.'],
  ],
];
const opposites = [
  ['Lúc vào lớp mới, em có thể quan sát trước rồi chọn một bạn để làm quen. Ít nói buổi đầu chưa nói lên khả năng hòa nhập.', 'Trước khi nhận việc xa nhà, hãy tự đi thử một ngày theo đúng lịch mới. Khoảng thời gian còn lại sau chuyến về mới là phần mình được tự chọn.', 'Nếu vai trò bên ngoài đòi hỏi lúc nào cũng có mặt, hãy định rõ việc nào người khác được quyết khi mình vắng.', 'Giữ sự độc lập có khi chỉ cần đổi giờ đi và tự chọn đường về thay vì bỏ hẳn những cuộc gặp mình yêu thích.'],
  ['Nếu em hay mệt sau giờ học, người lớn nên xem lại lịch học thêm trước khi trách em thiếu cố gắng.', 'Khi gia đình mong mình học hoặc làm thêm, hãy đưa ra thời khóa biểu thực tế, kể cả giờ nghỉ cần giữ.', 'Người chăm cha mẹ cũng cần có đêm được ngủ trọn. Nên hẹn người thay trước khi mệt đến mức phải bỏ dở việc.', 'Nếu con cháu muốn lo thay mọi việc, hãy nói rõ phần mình còn tự làm thoải mái và phần cần có người đi cùng.'],
  ['Khi em muốn mua một món chỉ vì bạn bè đều có, để qua vài ngày sẽ giúp em nhận ra mình còn thích đến đâu.', 'Nếu phải làm thêm liên tục để theo kịp những buổi gặp bạn, hãy chọn một cách gặp ít tốn kém hơn.', 'Khi thu nhập tăng mà thời gian nghỉ cứ ngắn lại, nên tính xem khoản nào thực sự cần đến số giờ làm thêm ấy.', 'Giữ riêng một khoản vừa sức cho thú vui hằng tuần giúp mình yên lòng chi tiêu mà vẫn giữ được phần dự phòng.'],
  ['Để em tự chọn cách xếp góc học rồi cùng xem sau một tuần có dễ tìm đồ hơn không.', 'Nếu phải dùng chung phòng, nên thống nhất khoảng giờ yên tĩnh trước khi nhận thêm lịch học tại nhà.', 'Khi con lớn muốn có chỗ riêng, hãy cùng thử đổi cách dùng một căn phòng trước khi tính chuyện chuyển nhà.', 'Việc dành nhà cho con cháu cần đi cùng thỏa thuận rõ về chỗ ở và quyền sử dụng của mình về sau.'],
  ['Khi bài nhóm và lời hẹn với bạn cùng đến một lúc, em cần tập báo sớm và hẹn lại cho rõ.', 'Lúc một người mới vào nghề phải đổi ca liên tục, giữ được một lời hẹn nhỏ đều đặn sẽ đáng tin hơn lời hứa bù vào dịp khác.', 'Một cơ hội thăng tiến có thể đổi giờ về của cả nhà. Trước khi nhận, hai người nên tính phần việc ai phải gánh thêm và trong bao lâu.', 'Khi bớt việc bên ngoài, nên cùng bàn lại nhịp sinh hoạt để cả hai vẫn còn những khoảng riêng.'],
  ['Nếu bạn và anh chị cùng muốn em đứng về một phía, em có thể kể điều mình thấy mà không nhận lỗi thay ai.', 'Khi người nhà và bạn thân cùng rủ làm chung, nên chọn theo phần việc và trách nhiệm đã thỏa thuận.', 'Nếu giới thiệu anh em vào nhóm làm việc, hãy để một người khác đánh giá kết quả để tránh khó xử cho cả hai bên.', 'Khi người quen nhờ chuyển lời về chuyện riêng của anh em, nên để hai bên tự gặp nhau trước khi mình góp ý.'],
];
export function relation(p, annual, age, year, plain = false) {
  const i = ids.indexOf(p.id);
  const stage = age < 18 ? 0 : age < 35 ? 1 : age < 60 ? 2 : 3;
  const opposite = p.oppositeBranch === annual.branch;
  if (!opposite && !p.trine.includes(annual.branch)) return '';
  const side = (p.branch - annual.branch + 12) % 12 === 4 ? 0 : 1;
  const example = opposite ? opposites[i % 6][stage] : trines[i % 4][stage][side];
  const young = {
    子女: opposite
      ? 'Nếu đang phụ kèm em nhỏ, hãy cùng chọn nơi học mà cả hai có thể tập trung, rồi trả lại chỗ sinh hoạt chung khi học xong.'
      : annual.id === '父母'
        ? 'Khi gặp một bài khó từng được cha mẹ chỉ, thử giải thích lại theo cách của mình sẽ giúp người nhỏ tuổi bớt ngại hỏi.'
        : 'Khi chỉ việc cho người mới trong nhóm, hãy để họ làm thử trước mặt mình rồi cùng sửa ngay chỗ còn lúng túng.',
    父母: annual.id === '子女'
      ? 'Một lời cha mẹ từng dặn có thể hữu ích cho người em đang chọn nghề, nếu kể thêm cả hoàn cảnh ngày trước để em tự cân nhắc.'
      : 'Nếu được người nhà giới thiệu một nơi làm việc, hãy tự trao đổi với người phụ trách về giờ làm và thời gian thử việc.',
  };
  const scene = stage === 1 && !(opposite && p.id === '父母') ? young[p.id] || example : example;
  const delta = (ids.indexOf(annual.id) - i + 12) % 12;
  const direction = directions[i][[4, 8, 6].indexOf(delta)];
  if (plain) return (stage === 0 ? '' : direction + ' ') + scene;
  return vn(p.id) + ' của tháng ' + (opposite ? 'xung chiếu' : 'tam hợp') + ' với ' +
    vn(annual.id) + ', cung tiểu hạn năm ' + year + ' (' + age + ' tuổi mụ). ' + direction + ' ' + scene;
}

// Each row starts at the monthly house. Columns point to year +4, +8, +6.
const directions = [
  ['Cách mình nhận trách nhiệm tháng này cho thấy vai trò nào ở nơi làm việc có thể theo lâu dài.', 'Biết rõ sở trường giúp định giá công sức và từ chối những khoản thu phải đánh đổi quá nhiều.', 'Ở nơi lạ, điều cần giữ là quyền tự quyết dù mọi người đang mong mình cư xử theo một khuôn khác.'],
  ['Lời giới thiệu của người đi trước có thể mở đầu một mối hợp tác, còn lòng tin phải do hai bên tự gây dựng.', 'Cách cha mẹ từng dạy mình là điều đáng xét lại trước khi đem áp dụng cho lớp sau.', 'Kỳ vọng của gia đình cần được cân lại với sức mình có thể duy trì mỗi ngày.'],
  ['Lòng đã yên thì dễ phân biệt chuyến đi thật sự cần thiết với ý muốn tạm lánh một chuyện còn dang dở.', 'Khi hiểu điều gì khiến mình bất an, mình dễ nói rõ với người thân thay vì chờ họ tự đoán.', 'Một khoản chi để yên lòng chỉ có ích nếu sau đó mình vẫn lo được sinh hoạt thường ngày.'],
  ['Việc sửa chỗ ăn ở có ích nhất khi giúp cả nhà ngủ và nghỉ thuận hơn.', 'Cách dùng nhà chung cần được anh em đồng thuận trước khi ai đó bỏ tiền sửa.', 'Thay đổi không gian sống nên chừa chỗ cho nhu cầu tự lập của người trẻ.'],
  ['Công việc tháng này đáng xét ở phần thu nhập còn lại sau khi trừ chi phí và thời gian bỏ ra.', 'Qua một việc khó, mình nhận rõ sở trường nào nên bồi đắp cho chặng tới.', 'Một thay đổi giờ làm cần tính cả phần thời gian người ở nhà phải bù vào.'],
  ['Người cùng làm có thể trở thành người chỉ nghề cho lớp sau nếu hai bên thống nhất cách hướng dẫn.', 'Sự giúp sức từ bên ngoài cần vừa với điều người lớn trong nhà thực sự mong muốn.', 'Giúp bạn bè nên giữ rõ ranh giới với phần trách nhiệm đã nhận cùng anh em.'],
  ['Lịch đi lại tác động trực tiếp đến những lời hẹn giữa hai người.', 'Sau một lần đổi môi trường, hãy để ý nơi nào giúp mình thực sự thư thái.', 'Cách người ngoài nhìn mình chỉ phản ánh một phần năng lực đã có dịp bộc lộ.'],
  ['Khi sức một người có hạn, anh em cần biết rõ việc nào đang cần người thay.', 'Điều khiến mình hay mất ngủ có thể là chỗ cần cải thiện trước trong nhà.', 'Giữ nhịp nghỉ đều cũng là điều kiện để việc chăm nom người lớn được bền.'],
  ['Cách tiêu tiền bộc lộ điều mình thực sự muốn dành công sức theo đuổi.', 'Khi xét việc nhận thêm, cần đối chiếu tiền công với phần trách nhiệm tăng lên.', 'Khoản dư chỉ đem lại sự thảnh thơi khi không phải đánh đổi hết thời gian nghỉ.'],
  ['Việc dìu dắt người trẻ giúp mình hiểu thêm điều thế hệ trước từng lo cho mình.', 'Trao việc cho người mới cũng là dịp nhìn lại cách cả nhóm phối hợp.', 'Nhu cầu học tập của con trẻ có thể khiến cả nhà phải chia lại không gian sống.'],
  ['Một thỏa thuận rõ giữa đôi bên giúp gỡ điều vẫn khiến lòng mình bất an.', 'Nhịp sống chung quyết định hai người có thể đi xa hoặc thay đổi nơi ở đến đâu.', 'Điều hai người đã hứa với nhau cần được tính vào lúc lựa chọn công việc.'],
  ['Việc anh em cùng gánh có thể quyết định chuyện giữ hay đổi chỗ ở.', 'Anh em thay phiên đúng lúc sẽ giúp người thường xuyên đứng ra lo việc được nghỉ.', 'Khi đưa người nhà vào một nhóm làm việc, cần phân biệt tình thân với trách nhiệm của người giới thiệu.'],
];
