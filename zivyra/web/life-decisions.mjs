// One choice seen at two scales. The decade describes a habit and the
// yearly passage follows through on a particular decision. No chart changes.
const paths = {
  4: [
    ['Ngày mới vào nghề, lời khen làm nhanh dễ khiến bạn cứ nhận phần việc đã quen',
     'xin thử một phần việc khó hơn và nhờ người có kinh nghiệm chỉ ra chỗ bạn chưa tự nhận thấy',
     'Nếu được chọn giữa hai nơi tập sự, hãy tìm hiểu ai sẽ đọc và sửa phần việc đầu tiên của bạn. Một buổi được ngồi cạnh người chỉ rõ vì sao họ bỏ bản nháp đầu có thể giúp bạn bớt nhiều tháng tự đoán.'],
    ['Làm được nhiều việc thường khiến bạn thành người đầu tiên được gọi mỗi khi có ai vắng mặt',
     'chọn một việc bạn muốn theo từ đầu đến cuối và bàn rõ ai sẽ nhận những lần thay ca',
     'Nếu nhận thêm trách nhiệm, hãy đặt lịch bàn giao việc cũ ngay trong buổi nhận việc mới. Chừng nào cả hai đầu việc vẫn tìm về một người, thời gian dành cho vai trò mới sẽ bị xén đi từng chút.'],
    ['Một sai sót được bạn lặng lẽ sửa đi có thể lặp lại đúng hôm bạn vắng mặt',
     'chỉ cho người cùng làm dấu hiệu đầu tiên báo rằng kết quả đang đi chệch hướng',
     'Một lần phải làm lại cả buổi đáng được kể từ chỗ quyết định ban đầu. Khi cùng xem bản cũ, hãy để người trực tiếp làm thử chỉ ra đoạn cần kiểm tra. Lần sau họ sẽ biết nên dừng ở đâu trước khi đi quá xa.'],
    ['Có việc bạn chỉ mất một giờ để làm nhưng phải mất nhiều năm mới biết giờ ấy nên dành cho khâu nào',
     'để người nhận việc chọn thứ tự xử lý rồi cùng xem lý do họ chọn như vậy',
     'Nếu chuẩn bị giao việc, thử để người kế tiếp điều hành trọn một buổi. Phần họ phải quay lại xin ý kiến cho biết còn thiếu điều gì, từ một quyền quyết định nhỏ đến một mối liên hệ lâu nay chỉ mình bạn biết.'],
    ['Nếu đã giảm việc, điều khiến bạn lưu luyến có thể là cảm giác kinh nghiệm của mình còn được cần đến',
     'hẹn một buổi góp ý có giờ kết thúc rõ ràng để người nhận việc còn tự làm phần tiếp theo',
     'Nếu có người mời bạn trở lại giúp, hãy tính cả những lần họ sẽ gọi ngoài giờ. Một buổi gặp định kỳ để cùng xem các việc khó có thể giữ được niềm vui truyền nghề mà vẫn để bạn tự sắp xếp ngày của mình.'],
  ],
  8: [
    ['Khoản thu đầu tiên dễ tạo cảm giác dư dả vì có những chi phí chưa đến ngày phải trả',
     'để riêng tiền đi lại và ăn uống đến lần nhận tiền kế tiếp trước khi mua món đã chờ lâu',
     'Nếu định nhận một việc ở xa, hãy thử tính phần tiền còn lại sau một ngày đi làm thật. Một chuyến xe về muộn hay bữa tối phải mua ngoài có thể làm hai mức thù lao tưởng cách xa nhau hóa ra gần bằng.'],
    ['Một khoản để dành có thể cùng lúc được tính vào dự định chuyển nhà và quỹ phòng lúc hụt việc',
     'ghi rõ khoản nào vẫn phải còn nguyên sau khi đã đặt cọc',
     'Nếu sắp đổi chỗ ở, thử tính riêng tháng phải trả cả tiền cọc lẫn tiền nhà cũ. Chính khoảng chờ hoàn cọc dễ khiến bạn phải vay tạm dù tính cả năm vẫn thấy vừa sức.'],
    ['Khi người thân cần giúp, bạn dễ nhớ số tiền đã hứa mà quên mất lời hứa ấy kéo dài bao lâu',
     'bàn trước thời điểm hai bên cùng xem lại khoản hỗ trợ',
     'Nếu đang giúp đều mỗi tháng, hãy thử cộng cả năm rồi đặt cạnh khoản lớn sắp đến hạn của chính mình. Báo sớm phần vẫn có thể lo giúp người nhận kịp thu xếp, còn bạn giữ được lời mà không phải âm thầm vay bù.'],
    ['Có những năm thu nhập tăng mà phần còn lại không đổi vì một lần giúp đã thành khoản đều đặn',
     'phân biệt khoản đã hứa lâu dài với khoản chỉ nhận lo trong một thời gian',
     'Một lời nhờ đóng hộ vài tháng có thể kéo dài qua cả kỳ học hay mùa làm ăn. Nếu cần giảm phần đóng góp, hãy nói rõ mình còn lo được đến tháng nào. Có ngày cụ thể, người trong cuộc mới tính được bước tiếp theo.'],
    ['Nếu tiền về thưa hơn trước, một tháng chi vừa đủ chưa nói được nhiều về những tháng có khoản lớn đến hạn',
     'đánh dấu lần phải trả sớm nhất rồi để riêng từng phần ngay khi có tiền về',
     'Trước khi dùng tiền dành dụm giúp người thân, hãy xem từ nay đến lần có tiền tiếp theo còn những khoản nào phải trả. Giữ đủ phần sinh hoạt giúp bạn có thể nhận lời một lần mà không phải nhờ ngược lại chính người mình vừa giúp.'],
  ],
  10: [
    ['Một lời hẹn bị lỡ thường để lại cảm giác chờ đợi lâu hơn chính khoảng thời gian đã mất',
     'báo sớm khi phải đổi lịch và chủ động dành một buổi khác cho người đã chờ',
     'Nếu đang tìm hiểu nhau, một lần bận đột xuất có thể cho thấy cả hai coi trọng thời gian của nhau đến đâu. Sau lời xin lỗi, người chủ động hẹn lại và giữ đúng hẹn giúp người kia yên tâm hơn nhiều lời giải thích.'],
    ['Một lời nhận giúp người thân đôi khi lấy mất đúng buổi hai người đã để dành cho nhau',
     'hẹn trả lời sau khi đã xem lại dự định chung thay vì gật đầu ngay vì nể',
     'Nếu có người nhờ vào ngày hai bạn đã hẹn, hãy nói rõ phần thời gian thực sự cần dùng, kể cả lúc đi về. Người kia có thể sẵn lòng đổi lịch nhưng vẫn chạnh lòng nếu chỉ biết chuyện khi mọi việc đã được quyết xong.'],
    ['Khi một người thường xuyên về muộn, người ở nhà có thể mệt nhất vì không biết còn phải đợi đến bao giờ',
     'thống nhất một giờ báo tin để người còn lại chủ động ăn trước hoặc nghỉ trước',
     'Nếu hai người ít có dịp ngồi cạnh nhau, thử giữ một bữa trong tuần không dùng để tính tiền hay chia việc. Có những chuyện chỉ được kể khi người nói biết mình có đủ thời gian để nói hết.'],
    ['Cùng muốn lo cho người thân, hai người vẫn có thể hình dung rất khác về phần việc mỗi bên sẽ nhận',
     'bàn cả những ngày người thường chăm nom cũng cần được nghỉ',
     'Nếu tính đón người thân về ở cùng, hãy thử đặt một ngày bình thường lên lịch, từ bữa sáng đến lần đưa đón cuối ngày. Chỗ cả hai cùng tưởng người kia sẽ lo chính là việc cần bàn trước.'],
    ['Nếu một người đã thôi việc còn người kia vẫn bận, một ngày rảnh của bên này chưa chắc là ngày nghỉ của bên kia',
     'giữ một cuộc hẹn đều đặn và dành chỗ cho những niềm vui riêng',
     'Có người mong được cùng nhau đi xa khi bớt việc, người kia lại chỉ muốn thong thả ở nhà. Thử một chuyến ngắn có buổi về sớm sẽ giúp hai người biết nhịp nào còn khiến cả hai muốn đi lần nữa.'],
  ],
};
export function lifeDecision(place, age) {
  if (age < 21 || age > 71) return;
  return paths[place]?.[age <= 30 ? 0 : age <= 40 ? 1 : age <= 49 ? 2 : age <= 59 ? 3 : 4];
}

// The example may vary across editions. Keep the decision grounded in the
// same age and portrait in both, independently of who appears first.
export function practicalStep(place, age, ref) {
  if (place === 6 && age >= 21 && age <= 30) {
    if (ref === 11) return 'bàn với người định ở cùng về cách chia tiền nhà nếu một người phải chuyển đi sớm';
    if (age < 25) return 'tìm trước một cách về nhà an toàn nếu lỡ chuyến xe cuối ngày';
    if (age === 25) return 'đi từ chỗ định thuê đến nơi cần có mặt vào đúng giờ cao điểm rồi tính cả lượt về';
    if (age === 26) return 'dự trù tiền ở tạm và ghi lại nơi có thể nhờ giúp nếu chưa nhận được phòng đúng hẹn';
    return 'so số tiền thực còn lại ở hai nơi sau khi trừ tiền thuê, đi lại và những lần về thăm nhà';
  }
  if (place === 4 && age >= 56 && age <= 59)
    return 'để người nhận việc thử cách riêng trên một phần nhỏ rồi cùng so kết quả trước khi áp dụng rộng hơn';
  if (place === 5 && age >= 46 && age <= 50)
    return age < 50
      ? 'ghi rõ ai phát hiện chỗ sai và nhờ chính người ấy chỉ lại cách kiểm tra cho cả nhóm'
      : 'dành một lượt trong buổi tổng kết để người làm phía sau kể điều đã giúp cả nhóm tránh phải làm lại';
}
