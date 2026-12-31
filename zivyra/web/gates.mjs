import { vn } from './labels.mjs';

// Interpretive examples only. Keep the two natal flags independent.
const readings = {
  命宫: [
    'Sở trường có thể lộ muộn. Người chậm bắt nhịp lúc mới vào việc đôi khi lại là người nhận ra chỗ cả nhóm đã quen làm sai.',
    'Một lần phải bỏ cách làm quen thuộc dễ khiến mình nghi ngờ cả năng lực. Điều cần thử lại trước là cách bắt đầu, nhất là khi đã đổi môi trường.',
  ],
  父母: [
    'Có khi lời ủng hộ của cha mẹ đến sau khi con đã tự xoay xở bước đầu. Nên nói rõ mình cần người lắng nghe hay cần giúp một việc cụ thể.',
    'Nếu dự định ban đầu trông vào người lớn mà chưa thu xếp được, hãy chia nhỏ phần có thể tự lo. Một lần lỡ hẹn chưa đủ để xét tình thân.',
  ],
  福德: [
    'Việc đã yên mà lòng còn nghĩ tới là điều dễ gặp. Một nếp nghỉ đều đặn thường giúp mình nguôi dần hơn một chuyến đi thật xa rồi trở về đúng nhịp cũ.',
    'Điều từng giúp mình khuây khỏa có lúc lại thành bổn phận. Nếu mỗi buổi sum họp đều khiến một người kiệt sức, nên đổi cách tổ chức trước.',
  ],
  田宅: [
    'Chỗ ở có thể phải qua vài lần thu xếp mới hợp nếp nhà. Nên ở thử qua những ngày bận rộn rồi mới quyết định phần nào đáng sửa lâu dài.',
    'Kế hoạch nhà cửa dễ phải tính lại từ một điều kiện ban đầu. Trước khi đặt cọc, cần làm rõ ai có quyền ký và ngày nào thực sự bàn giao được.',
  ],
  官禄: [
    'Có khi đã làm được việc từ lâu mà chức trách mới dần được công nhận. Nên giữ lại kết quả của những việc mình đã tự đứng ra giải quyết.',
    'Một lối vào nghề có thể khép lại ngay ở bước thử việc. Hãy tách yêu cầu riêng của nơi tuyển dụng khỏi tay nghề có thể mang sang nơi khác.',
  ],
  仆役: [
    'Người hợp tác bền thường cần thời gian để hiểu cách làm của nhau. Một việc nhỏ giao đúng hẹn có giá trị hơn nhiều lời nhận giúp lúc mới quen.',
    'Khi người đã nhận lời cùng làm phải rút lui, chỗ dễ mắc nhất là việc chỉ họ biết cách tiếp tục. Nên thống nhất cách bàn giao từ đầu.',
  ],
  迁移: [
    'Ra ngoài có thể mất một thời gian mới tìm được người tin cậy. Giữ liên lạc sau lần gặp đầu thường quan trọng hơn cố gây ấn tượng ngay hôm ấy.',
    'Một chuyến đi hoặc lần đổi chỗ làm có thể phải thay lộ trình. Nên xác nhận nơi đến và điều kiện tiếp nhận trước khi bỏ chỗ cũ.',
  ],
  疾厄: [
    'Sửa nhịp sinh hoạt cần thời gian. Nên theo dõi giờ ngủ và mức mệt qua nhiều ngày, tránh lấy một hôm khỏe làm lý do nhận lại toàn bộ việc cũ.',
    'Nếu lịch nghỉ liên tục bị công việc cắt ngang, hãy thu xếp người thay ca. Lá số không dùng để xác định bệnh, khi có triệu chứng cần được khám.',
  ],
  财帛: [
    'Tiền đã làm ra và tiền có thể dùng đôi khi cách nhau một kỳ thanh toán. Nên đối chiếu ngày nhận thực tế với hạn trả những khoản cố định.',
    'Một nguồn thu có thể bị ngắt ở khâu nghiệm thu. Chia việc thành từng đợt có xác nhận sẽ giúp hai bên biết khoản nào đã đủ điều kiện thanh toán.',
  ],
  子女: [
    'Kết quả dạy dỗ đôi khi chỉ hiện rõ khi người trẻ gặp lại việc cũ và tự làm được. Đừng vội thay cách hướng dẫn chỉ vì lần đầu còn vụng.',
    'Khi cách dạy quen thuộc khiến người học ngại thử, nên đổi sang cùng làm một lượt. Dấu này không đủ để suy số con hay khả năng sinh nở.',
  ],
  夫妻: [
    'Hai người có thể hiểu lòng nhau chậm hơn lúc đã có tình cảm. Cách giữ một lời hẹn nhỏ qua những tuần bận cho thấy nhiều hơn lời hứa lúc thảnh thơi.',
    'Một bất đồng sớm về tiền chung hay chỗ ở đáng được bàn đến nơi đến chốn. Tạm hoãn một quyết định để sửa thỏa thuận khác với việc tình cảm đã hết.',
  ],
  兄弟: [
    'Anh em mỗi người một nếp sống, có khi đến lúc cùng gánh việc nhà mới nhận ra sự giúp đỡ của nhau. Nên tính cả công sức của người ở gần.',
    'Khi cách chia việc cũ bị đứt quãng vì một người chuyển đi xa, hãy bàn lại phần có thể làm từ xa trước khi trách nhau thiếu trách nhiệm.',
  ],
};
const both = {
  命宫: 'Bước đầu có thể phải đổi cách thử sức, còn việc tìm được chỗ hợp với mình lại cần thời gian. Hãy nhìn vào phần đã làm tiến bộ sau mỗi lần đổi cách trước khi kết luận về sở trường.',
  父母: 'Một dự tính nhờ cậy có thể phải thu xếp lại trước khi người nhà kịp hiểu nhau. Việc gấp nên có phương án riêng, chuyện mong cha mẹ đồng tình có thể nói dần sau đó.',
  福德: 'Có việc buộc mình phải dừng ngay nhưng lòng chưa thể yên theo. Khoảng cách giữa lúc gác việc và lúc thật sự nguôi cần được tôn trọng.',
  田宅: 'Nếu vướng giấy tờ khi định đổi chỗ ở, hãy giải quyết điều kiện pháp lý trước. Sau khi có thể chuyển, vẫn cần thời gian để biết nếp sinh hoạt có hợp nơi mới.',
  官禄: 'Một lần đổi hướng nghề nghiệp có thể diễn ra rất nhanh, trong khi uy tín ở nơi mới lại tích lũy chậm. Kết quả của vài việc đầu nên được ghi nhận riêng để thấy tay nghề đang tiến đến đâu.',
  仆役: 'Việc thay người trong nhóm có thể phải quyết sớm. Sự ăn ý với người tiếp nhận chỉ rõ dần qua những lần hai bên tự sửa sai cho nhau.',
  迁移: 'Đổi nơi đến là một quyết định, còn gây dựng quan hệ tại đó là cả một quá trình. Nếu phải chuyển gấp, giữ liên lạc với một người đáng tin ở nơi cũ sẽ giúp mình có chỗ hỏi han trong lúc chưa quen.',
  疾厄: 'Có lúc cần giảm ngay phần việc quá sức, còn việc lấy lại nhịp ngủ nghỉ phải tính từng ngày. Nếu có dấu hiệu bất thường, cần đi khám để biết nguyên nhân.',
  财帛: 'Khi một khoản thu bị đình lại, cần tách phần đang chờ xác nhận khỏi phần đã được duyệt nhưng chưa tới kỳ trả. Hai khoản cùng chưa về mà cách xử lý khác nhau.',
  子女: 'Có thể phải đổi cách dạy ngay khi người trẻ không còn theo kịp. Sau lần đổi ấy, nên để họ có thời gian luyện tập trước khi đánh giá kết quả.',
  夫妻: 'Có bất đồng cần dừng lại để hai người khỏi nói quá lời. Khi đã có thể ngồi lại, lòng tin vẫn cần những lần giữ đúng lời hẹn mới dần trở về.',
  兄弟: 'Khi cách chia việc trong nhà không còn dùng được, anh em nên thống nhất người lo việc gần nhất trước. Cảm giác thiệt hơn từ những năm cũ cần một dịp khác để nói cho trọn.',
};

export function gateReading(p) {
  if (!p.tuan && !p.triet) return '';
  const [slow, change] = readings[p.id];
  const place = vn(p.id);
  if (p.tuan && p.triet)
    return 'Tuần và Triệt cùng án tại ' + place + '. ' + both[p.id];
  return (p.triet ? 'Triệt' : 'Tuần') + ' án tại ' + place + '. ' + (p.triet ? change : slow);
}
