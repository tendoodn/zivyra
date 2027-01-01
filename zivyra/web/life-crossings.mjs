// Rows are yearly topics. Columns follow the actual decade house in ids order.
import { ids } from './essays.mjs';
const cases = {
  4: [
    'Nếu được mời đứng tên phụ trách, hãy nhìn vào một quyết định khó mà bạn sẽ được phép tự đưa ra. Có chức danh mà vẫn phải xin từng chữ ký dễ khiến bạn chịu lỗi thay cho cả những việc ngoài tầm tay.',
    'Có khi gia đình mong bạn chọn một việc ổn định vì từng trải qua cảnh thiếu trước hụt sau. Nếu muốn thử nghề khác, một thời hạn thử cùng khoản sinh hoạt đã để riêng sẽ giúp người nhà hiểu bạn đã tính đến nỗi lo ấy.',
    'Một công việc khiến bạn tự hào khi kể với bạn bè vẫn có thể làm bạn ngại thức dậy mỗi sáng. Hãy nhìn kỹ phần việc lặp lại năm ngày mỗi tuần trước khi chọn vì vài dịp được đứng trước đám đông.',
    'Nếu chuyển chỗ làm đồng nghĩa với dọn nhà, thử đi về đúng giờ cao điểm. Một giờ tiết kiệm được mỗi chiều có thể quyết định bạn theo nổi công việc ấy bao lâu.',
    'Có một bước ngoặt ít được gọi tên trong nghề. Từ người làm nhanh nhất, bạn có thể được mong đợi trở thành người giúp cả nhóm bớt sai. Hãy thử hướng dẫn một người mới làm trọn việc trước khi nhận vai trò ấy.',
    'Người giới thiệu bạn vào nghề có thể là bạn thân, nhưng người đánh giá công việc lại là người khác. Gặp người sẽ trực tiếp nhận kết quả để biết họ coi trọng tốc độ hay độ kỹ.',
    'Nếu nhận việc ở nơi lạ, hãy hỏi người từng làm ở đó về tuần đầu tiên. Biết mình có thể tìm ai khi vướng thủ tục đôi lúc quyết định cả thời gian thử việc.',
    'Một ca làm thêm trông có vẻ ngắn cho tới khi tính cả đường về và giờ phải dậy hôm sau. Nên thử xếp hai ngày liền nhau trên lịch trước khi nhận lâu dài.',
    'Lương cao hơn chưa chắc cho bạn thêm quyền lựa chọn nếu phần tăng phụ thuộc hoàn toàn vào thưởng. Hãy so hai tháng ít việc nhất trước khi rời nơi cũ.',
    'Nếu muốn trao nghề, hãy để người học tự tiếp một yêu cầu khó rồi cùng xem lại. Cách họ xử trí khi thiếu thông tin sẽ cho biết phần kinh nghiệm nào bạn còn cần truyền.',
    'Một cơ hội đi xa dễ được cân nhắc chỉ bằng lương của người đi. Nếu đang có người đồng hành, hãy tính thêm cơ hội mà người ở lại phải từ bỏ để thu xếp phần việc chung.',
    'Khi cùng người thân làm ăn, thỏa thuận từ đầu ai có quyền từ chối một đơn hàng. Giữ được tiếng nói riêng trong việc làm sẽ bớt đem ấm ức về bữa cơm.',
  ],
  8: [
    'Một khoản tiền riêng dù nhỏ có thể cho bạn thời gian suy nghĩ trước khi nhận một lời mời vì đang cần tiền. Đó là giá trị dễ bỏ sót khi tính xem mình đã để dành đủ chưa.',
    'Nếu đang phụ giúp cha mẹ, nên tách khoản đều đặn khỏi tiền dành cho việc đột xuất. Như vậy một lần cần lo thêm sẽ ít làm gián đoạn phần hỗ trợ tháng sau.',
    'Món quà đắt nhất chưa chắc đem lại sự yên lòng lâu nhất. Nếu sau khi tặng bạn cứ chờ người nhận đáp lại, có lẽ nên chọn món vừa sức hơn để giữ nguyên niềm vui lúc cho.',
    'Trước khi dành hết tiền vào chỗ ở, hãy chừa phần cho tháng đầu tiên sau khi chuyển. Tiền cọc, đồ phải sửa và quãng đường mới thường đến cùng lúc.',
    'Nếu muốn nghỉ một thời gian để học nghề, hãy tính đến ngày nhận khoản thu đầu tiên sau khi học xong. Khoảng đợi ấy dễ bị quên vì học phí đã có con số rõ ràng.',
    'Một khoản ứng giúp bạn bè có thể làm cả hai ngại gặp nhau. Hẹn rõ cách báo tin nếu chưa trả đúng ngày sẽ giữ cho cuộc gọi sau đó còn chỗ để hỏi thăm nhau.',
    'Nếu thu nhập ở nơi mới cao hơn, hãy trừ cả tiền những chuyến về thăm nhà. Phần còn lại mới cho thấy việc đi xa có giúp bạn tiến gần dự tính ban đầu.',
    'Nếu tiền làm thêm dùng hết để mua lại thời gian mình vừa mất, nên thử bớt một ca rồi đối chiếu chi phí cả tuần. Giá trị của giờ nghỉ sẽ hiện rõ hơn.',
    'Một khoản đến hạn đều hằng năm dễ tạo cảm giác bất ngờ nếu chỉ nhìn sổ từng tháng. Ghi ngày phải trả lên lịch rồi chia nhỏ từ kỳ thu gần nhất sẽ giúp bạn biết phần nào thực sự còn dư.',
    'Khi giúp người trẻ học nghề, mua đủ đồ ngay từ đầu có thể tốn hơn một tháng học thử. Hãy đợi họ biết rõ dụng cụ nào cần dùng mỗi ngày rồi cùng chọn.',
    'Nếu dự tính góp tiền chung, mỗi người nên nói trước khoản mình vẫn muốn tự lo. Biết vì sao người kia cần giữ riêng một phần giúp đôi bên bớt hiểu nhầm sự dè dặt là thiếu tin nhau.',
    'Khi cùng lo việc nhà, người có mặt thường xuyên có thể đã mất vài ngày công. Nếu chỉ chia đều hóa đơn, người ấy dễ phải góp hai lần.',
  ],
  10: [
    'Khi mới gần gũi, nhường nhau việc nhỏ rất dễ. Đến lúc phải chọn nơi sống, hãy nói điều mình khó từ bỏ trước khi nghe lựa chọn của người kia. Như vậy sự đồng ý mới thật sự có nghĩa.',
    'Nếu hai bên gia đình cùng trông đợi một dịp lễ, hãy bàn với nhau trước khi hứa với người thân. Một lời đã trót nhận dễ biến người đến sau thành người phải chịu thiệt.',
    'Có người cần kể hết chuyện buồn rồi mới thấy nhẹ, người khác lại cần ngồi yên. Nói trước lúc nào mình muốn được nghe sẽ giúp sự im lặng bớt bị hiểu thành lạnh nhạt.',
    'Trước khi ở chung, hãy kể lại một buổi tối bình thường của mỗi người. Một người muốn nhà luôn có khách, người kia cần yên tĩnh sau giờ làm. Biết trước chuyện ấy giúp cả hai dành được một góc thoải mái.',
    'Một lời hẹn bị dời vì công việc dễ được thông cảm. Điều khiến người kia chạnh lòng là lần nào họ cũng phải tự tìm ngày khác. Người đổi lịch nên chủ động thu xếp lần gặp kế tiếp.',
    'Lời góp ý của bạn thân có thể làm mình để tâm đến điều trước đây chưa thấy. Hãy đem chính sự việc ấy ra nói với người trong cuộc trước khi tin vào cách giải thích của người ngoài.',
    'Nếu đang ở xa nhau, hãy tính cả thời gian và chi phí của người thường đi thăm. Một lần đổi chiều chuyến đi có thể giúp cả hai hiểu điều người kia vẫn âm thầm thu xếp.',
    'Một lời trách lúc đã kiệt sức dễ bị nhớ lâu hơn nguyên do của cuộc cãi vã. Nếu cần dừng lại để nghỉ, hãy hẹn một lúc cụ thể để nói tiếp và nhớ trở lại đúng hẹn.',
    'Có người dành dụm để sớm có chỗ ở riêng, người kia để phòng lúc phải nghỉ việc. Cả hai cùng tiết kiệm mà vẫn bất hòa vì tưởng khoản ấy đã có chung một đích đến.',
    'Khi hai người cùng chăm lo cho người nhỏ tuổi, chuyện trò dễ thu lại trong vài lời dặn dò. Hãy dành một lúc để kể điều làm mình vui trong ngày, kể cả khi chưa giải quyết xong mọi việc.',
    'Nếu đang tìm hiểu một người, hãy để ý cách hai bên trở lại sau lần đầu bất đồng. Một lời xin lỗi có sức nặng khi lần sau điều từng khiến bạn tổn thương được xử lý khác đi.',
    'Một lời nhờ của anh chị em đôi khi lấy mất buổi hiếm hoi cả hai được nghỉ. Trước khi nhận giúp, hãy để người cùng chịu ảnh hưởng có cơ hội nói điều họ đã trông đợi ở ngày ấy.',
  ],
};
export function crossing(k, decade, age) {
  if (!decade || age < 21 || !cases[k]) return '';
  if (age >= 60) return {
    4: age>=80?'Một chuyện nghề kể lại đúng lúc có thể giúp người sau bớt một lần vấp. Nếu muốn truyền kinh nghiệm, hãy kể cả chi tiết nhỏ từng khiến bạn đổi ý.':'Nếu đang tính nghỉ việc, điều khiến mình lưu luyến có thể là những người vẫn gặp mỗi sáng. Giữ một cuộc hẹn quen thuộc sẽ giúp bạn phân biệt nỗi nhớ đồng nghiệp với mong muốn trở lại làm việc.',
    8: age>=80?'Nếu nhờ người khác mua giúp, hãy giữ cách kiểm tra khoản còn lại thật đơn giản. Được tự chọn một món nhỏ mà không phải giải thích từng lần cũng là một niềm vui.':'Khi nguồn thu đổi nhịp, việc đầu tiên là nhìn khoảng cách giữa hai lần nhận tiền. Một khoản đủ dùng cho cả năm vẫn có thể khiến bạn lúng túng nếu tiền nhà đến hạn trước ngày tiền về.',
    10: age>=80?'Một giọng quen gọi đúng giờ có thể khiến cả buổi chiều trở nên đáng đợi. Nếu người thương đã xa, kể lại một thói quen nhỏ của họ cũng là cách giữ tình thân trong cuộc sống hôm nay.':'Sau nhiều năm quen chăm lo cho người khác, có lúc điều khó nhất là nói ra mình cũng cần có người bên cạnh. Một lời mời đi bộ cùng thường dễ mở đầu hơn một cuộc nói chuyện dài về nỗi cô đơn.',
  }[k];
  return cases[k][ids.indexOf(decade.id)];
}

// The month supplies the decision, the year supplies the reason for it.
const monthCases = {
  4: [
    'Nếu có hai hướng nghề, dành một buổi thử phần khó nhất của mỗi việc. Khi không còn ai góp ý bên cạnh, bạn sẽ nhận ra cách làm nào mình còn muốn theo.',
    'Nếu đang lo việc của cha mẹ, trước khi đổi ca hãy đánh dấu những buổi cần có mặt ở nhà. Một lịch làm đều có thể quý hơn khoản phụ cấp phải đánh đổi bằng những lần xin nghỉ.',
    'Cuối mỗi tuần, ghi lại việc khiến mình thấy có ích ngay cả khi không ai khen. Đó là phần nghề đáng giữ nếu bạn sắp đổi chỗ làm.',
    'Nếu làm việc tại nhà, hãy thử ấn định giờ cất máy. Cả nhà dễ tôn trọng giờ bạn cần tập trung hơn khi biết lúc nào bạn thật sự rảnh.',
    'Chọn một việc từng phải nhờ người khác sửa. Lần này hãy tự làm lại rồi nhờ họ chỉ ra đúng điểm còn thiếu trước khi nhận thêm trách nhiệm.',
    'Một lần bàn giao lúc có người nghỉ sẽ cho thấy cả nhóm đang phụ thuộc vào ai. Hãy cùng họ ghi lại bước mà chỉ mình họ biết làm.',
    'Nếu nhận lời đi làm xa, xin xem trước lịch một tuần bình thường. Lúc tan ca mà đã hết chuyến xe về, mọi tính toán về giờ giấc đều phải làm lại.',
    'Trước khi nhận thêm việc, hãy giữ nguyên giờ ăn và giờ ngủ trên lịch. Phần còn trống mới là thời gian thực sự có thể hứa với người khác.',
    'Nếu nhận việc theo đợt, thỏa thuận cả ngày nghiệm thu và ngày thanh toán. Hoàn thành sớm chưa chắc đã giúp bạn có tiền đúng hạn.',
    'Hãy để người mới thử xử lý một việc từ đầu đến cuối. Chỗ họ dừng lại thường chính là kinh nghiệm bạn làm theo thói quen nên quên chưa chỉ.',
    'Nếu một lịch làm mới ảnh hưởng đến người bên cạnh, thử sống theo lịch ấy trọn một tuần trước khi đồng ý lâu dài.',
    'Nếu làm chung với người thân, hãy ghi rõ cách tính công một buổi làm thay. Lúc thanh toán sẽ không ai phải ngại nhắc chuyện tiền.',
  ],
  8: [
    'Chừa một khoản nhỏ mà bạn có thể tự quyết. Nhìn lại cuối tháng sẽ rõ món nào bạn thực sự muốn và món nào chỉ mua vì nể.',
    'Nếu đang phụ giúp cha mẹ, hỏi khoản nào cần đúng ngày. Chuyển tiền trước hạn đôi khi đỡ cho người nhà cả một lần phải đi vay tạm.',
    'Một bữa gặp mặt vừa túi tiền thường dễ tổ chức lần nữa. Chọn mức chi mà hôm sau bạn vẫn vui khi nhớ lại.',
    'Tách tiền sửa phần hỏng khỏi tiền đổi đồ cho đẹp. Chỉ tính phần còn dư sau sửa chữa khi quyết định mua mới.',
    'Nếu thu nhập phụ thuộc vào số buổi làm, tính thử tháng có nhiều ngày nghỉ nhất. Dùng mức ấy để cân nhắc khoản trả góp đều đặn.',
    'Khi góp tiền cùng bạn bè, gửi lại từng khoản đã chi ngay trong ngày. Đừng đợi đến khi mỗi người nhớ một con số khác nhau.',
    'Ghi cả phí đi lại và tiền ăn ngoài trong một tuần ở nơi mới. Đó là phần dễ bị bỏ sót khi chỉ so hai mức thuê nhà.',
    'Nếu phải bớt việc để nghỉ, nhìn trước những hóa đơn đến hạn trong thời gian ấy. Biết phần đã đủ giúp bạn yên tâm nghỉ ngơi hơn.',
    'Mở lại ba lần chi gần nhất cho cùng một việc. Nếu giá mỗi lần vẫn thế mà tổng tiền tăng, điều cần điều chỉnh có thể là số lần mua.',
    'Nếu muốn hỗ trợ người trẻ, cùng họ định khoản đầu tiên có thể tự lo. Một lần tự trả đúng hẹn có ích hơn nhiều lời dặn tiết kiệm.',
    'Nếu có quỹ chung, mỗi người thử ghi riêng điều mình nghĩ khoản ấy sẽ dùng vào trước. Hai câu trả lời khác nhau là lý do để bàn lại ngay lúc tiền còn nguyên.',
    'Khi chia tiền lo việc nhà, hãy tính cả khoản người ở gần đã ứng. Hoàn lại phần ấy trước rồi mới bàn mức góp tiếp theo.',
  ],
  10: [
    'Nếu đang tìm hiểu một người, hãy thử nói thật một điều mình chưa muốn làm. Cách họ đón nhận lời từ chối cho thấy bạn có được là mình khi ở cạnh họ.',
    'Nếu có lời mời từ gia đình, bàn với người cùng đi trước khi nhận. Một dịp vui dễ mất vui khi người kia biết lịch sau cùng.',
    'Rủ người mình quý trở lại một nơi từng khiến cả hai thấy dễ nói chuyện. Đôi khi cần một buổi không bị ngắt lời hơn là thêm một lời giải thích.',
    'Nếu tính chuyện ở chung, thử chia cả việc nhỏ như mua đồ khi sắp hết. Người phải nhớ mọi thứ thường mệt trước cả khi bắt tay vào làm.',
    'Khi công việc làm lỡ một cuộc hẹn, hãy chủ động thu xếp lần sau. Để người kia nhắc mãi dễ khiến họ tưởng chỉ mình còn mong gặp.',
    'Khi nghe một chuyện về người mình thương qua bạn bè, hãy để họ kể lại bằng lời của họ trước khi kết luận.',
    'Nếu hai người ở xa, thống nhất một giờ gọi mà cả hai còn tỉnh táo. Một cuộc trò chuyện ngắn nhưng trọn vẹn thường đáng mong hơn một tối vừa nghe vừa làm việc.',
    'Khi mệt, có người muốn được hỏi han, có người chỉ cần yên tĩnh. Nói rõ mình cần gì trong tối ấy sẽ tránh một lần hiểu nhầm.',
    'Nếu đang dành dụm cùng nhau, hãy kể điều mình lo nhất khi phải dùng đến khoản ấy. Phía sau một lần bất đồng về tiền có thể là hai cách tìm sự an tâm.',
    'Nếu cùng chăm trẻ, hãy đổi lượt một buổi để mỗi người có thời gian riêng. Khi gặp lại, cả hai sẽ có thêm chuyện để kể ngoài việc phải lo.',
    'Sau một lần làm lành, chọn một điều nhỏ đã hứa và làm đúng vào lần tới. Niềm tin thường trở lại từ lúc người kia thôi phải nhắc.',
    'Nếu anh chị em nhờ giúp đúng ngày đã hẹn, hãy trao đổi với người bị đổi lịch trước. Được cùng quyết định khác hẳn với được báo tin.',
  ],
};
export function monthCase(month, year, age) {
  if(age < 21 || !monthCases[month]) return '';
  if(age>=60) return ({
    4: age>=80?'Nếu có người hỏi chuyện nghề cũ, kể lại một lần bạn phải làm lại từ đầu. Điều người nghe nhớ có thể là cách bạn đứng dậy sau lần ấy.':'Nếu đang cân nhắc bớt việc, thử dành một buổi cho người khác tự đảm nhiệm. Ghi lại việc nào vẫn cần kinh nghiệm của bạn để bàn giao dần.',
    8: age>=80?'Khi nhờ mua đồ, giữ một tờ ghi rõ số đã đưa và phần nhận lại. Như vậy bạn vẫn tự liệu được khoản riêng mà không phải hỏi nhiều lần.':'Nếu nguồn thu vừa thay đổi, so ngày tiền về với ngày trả khoản lớn nhất. Đổi hạn thanh toán đôi khi đã đủ giúp bạn tránh một tuần chật vật.',
    10: age>=80?'Nếu nhớ một người ở xa, nhờ người quen nối một cuộc gọi vào giờ mình thấy khỏe nhất. Một chuyện nhỏ trong ngày cũng đủ mở lời.':'Nếu đang thiếu người trò chuyện, thử hẹn một buổi gặp đều đặn với người bạn thấy dễ tâm tình. Một cuộc hẹn cụ thể thường dễ thành hơn lời hứa lúc nào rảnh sẽ gặp.',
  })[month];
  return monthCases[month][year] || '';
}
