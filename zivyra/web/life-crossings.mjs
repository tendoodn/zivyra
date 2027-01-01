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
