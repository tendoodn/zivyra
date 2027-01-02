// Editorial examples in house order. A year keeps its original topic.
// Refs follow principal in src/editorial.mjs, without changing any chart data.
const observe = new Set([2,4,7,8,10,11]);
const younger = [
  'Em thử chọn một việc nhỏ muốn tự lo trong tuần. Đến cuối tuần, kể lại phần em đã làm được mà không cần ai nhắc.',
  'Nếu thấy một lời dặn khó làm theo, em có thể kể lại một lần mình đã thử và mắc ở đâu. Người nhà sẽ dễ giúp hơn khi biết rõ bước ấy.',
  'Có khi em chỉ cần được kể hết chuyện. Em có thể nói trước với người em tin rằng lúc này em muốn được lắng nghe hay muốn cùng tìm cách giải quyết.',
  'Thử để riêng những thứ cần cho buổi học đầu tiên ngày mai. Nếu sáng ra vẫn phải tìm một món, em sẽ biết chỗ nào cần sắp lại.',
  'Chọn một điều em thích rồi thử làm ra thứ có thể đưa cho bạn xem, dù chỉ là một bản vẽ nháp. Lúc bạn chưa hiểu, em sẽ biết mình cần học thêm phần nào.',
  'Khi làm việc nhóm, em có thể nhận một phần có điểm kết thúc rõ ràng. Nhớ hẹn cả lúc chuyển cho bạn tiếp theo để bạn ấy khỏi phải chờ.',
  'Trước khi đến nơi lạ, em có thể cùng người lớn xem đường về và chọn một chỗ dễ nhận ra để gặp lại nếu lạc nhau.',
  'Nếu thường mệt vào cuối buổi, em thử ghi lại những hôm được nghỉ giữa hai tiết. Kể với người lớn điều em nhận ra sẽ giúp cả hai xếp lịch vừa sức hơn.',
  'Trước khi góp tiền cùng bạn, em có thể nói rõ phần mình có. Nếu số đó chưa đủ, cả nhóm còn kịp chọn một cách khác để ai cũng tham gia được.',
  'Khi chỉ bài cho bạn, thử để bạn nói trước cách bạn định làm. Có khi chỉ cần gợi một bước là bạn đã có thể tự đi tiếp.',
  'Nếu một lời trêu làm em buồn, em có thể nói riêng với bạn câu nào đã khiến em khó chịu. Cách bạn cư xử ở lần sau đáng để ý hơn lời xin lỗi vội.',
  'Nếu hai người cùng cần góc học yên tĩnh, em có thể đề nghị đổi lượt theo giờ phải nộp bài. Lần sau nhớ dành lại lượt thuận tiện cho người đã nhường.',
];
const exploring = [
  'Thử ghi lại điều em vẫn muốn theo đuổi ngay cả khi bạn thân chọn hướng khác. Một buổi tự trải nghiệm sẽ giúp em kiểm tra lý do ấy.',
  'Trước khi bàn với gia đình, em có thể chọn một điều còn chưa rõ và tìm thông tin từ người đã trải qua. Như vậy, cả nhà có một việc cụ thể để cùng cân nhắc.',
  'Nếu kết quả chưa được như mong đợi, em có thể nhờ một người mình tin xem lại lần em đã tiến bộ. Từ đó chọn một việc vừa sức để bắt đầu lại.',
  'Nếu khó tìm được chỗ yên tĩnh, em thử hẹn với người nhà một khoảng ngắn để làm phần cần tập trung nhất. Những việc còn lại có thể để sang lúc đông người.',
  'Em có thể xin xem cả bản nháp đầu tiên lẫn bản đã sửa của một người làm nghề. Những chỗ họ phải làm đi làm lại sẽ cho em biết một ngày bình thường của nghề ấy đòi hỏi gì.',
  'Khi nhóm chọn người phụ trách, thử nhận phần em còn ít kinh nghiệm và nhờ một bạn xem lại giữa chừng. Em sẽ sớm biết mình thích phối hợp hay thích tự làm một phần đến cùng.',
  'Nếu cân nhắc một lớp học xa nhà, em thử đi cùng người quen vào đúng giờ tan học. Tính cả giờ về đến nhà mới biết còn đủ thời gian ăn và nghỉ hay không.',
  'Lúc phải học bù, hãy chọn phần cần người hướng dẫn để hỏi trước. Đỡ mất một tối tự mò mẫm cũng là cách giữ giờ ngủ.',
  'Nếu muốn học thêm một kỹ năng, em có thể hỏi trước món đồ nào được mượn trong buổi đầu. Thử xong mới mua sẽ đỡ bỏ phí nếu thấy không hợp.',
  'Em thử giải thích một bài khó bằng ví dụ của mình. Điều bạn nghe vẫn còn vướng cũng là chỗ đáng để em xem lại.',
  'Khi một người muốn gần gũi hơn còn em chưa sẵn sàng, em có thể nói rõ giới hạn của mình. Một người biết tôn trọng em sẽ cho em thời gian.',
  'Nếu sắp có kỳ thi, em có thể xin đổi một buổi làm việc nhà và hẹn ngày làm bù. Người nhận thay cũng cần biết khi nào họ được nghỉ.',
];
const leaving = [
  'Trước khi chọn một hướng đi cùng bạn bè, em thử dự một buổi học hoặc sinh hoạt ở nơi mình định đến. Điều em muốn quay lại làm dù đi một mình là đầu mối đáng tin.',
  'Em có thể kể với gia đình cả lựa chọn thứ hai và lý do mình còn phân vân. Chỗ hai bên lo khác nhau thường là điều cần tìm hiểu trước khi quyết định.',
  'Nếu một dự định phải dừng, em thử giữ lại một thói quen từng cho mình niềm vui trước khi có dự định ấy. Nhờ vậy, em vẫn còn một phần quen thuộc trong những ngày lịch sống đổi khác.',
  'Nếu sắp ở chung với người khác, em nên bàn cả giờ cần yên tĩnh và cách báo trước khi có khách. Chuyện nhỏ này thường chỉ lộ ra vào hôm một người cần ngủ sớm.',
  'Thử nhờ người trong nghề giao một bài mẫu và cho biết họ sẽ đánh giá theo tiêu chí nào. Cảm giác sau lần sửa bài đầu tiên giúp em hiểu mình có muốn rèn kỹ năng này lâu dài hay không.',
  'Khi nhận việc cùng một nhóm mới, em có thể gửi một phần nhỏ để mọi người góp ý sớm. Cách họ nói về chỗ em còn thiếu cũng cho em biết mình sẽ học được gì ở đây.',
  'Nếu phải đi xa thường xuyên, em nên thử cả chuyến về muộn nhất và tìm trước một phương án an toàn khi lỡ chuyến.',
  'Khi lịch học hoặc lịch làm thay đổi, thử giữ cố định một bữa ăn và giờ nghỉ. Nếu vẫn phải thức khuya liên tục, đó là lúc cần bàn lại khối lượng việc.',
  'Trước khi nhận một khoản hỗ trợ, em nên biết khoản ấy kéo dài đến khi nào. Thử tính riêng chi phí tháng đầu sau khi hết hỗ trợ để còn kịp thu xếp.',
  'Khi người mới hỏi đường, em có thể kể cả bước từng khiến mình đi vòng. Kinh nghiệm ấy giúp họ tự chọn cách phù hợp hơn với hoàn cảnh riêng.',
  'Nếu hai người sắp học hoặc làm ở hai nơi, nên thử một lịch liên lạc vừa sức trước khi hứa hẹn lâu dài. Một lần bận cần báo thế nào cũng đáng bàn từ sớm.',
  'Khi lịch sinh hoạt của em đổi, có việc ở nhà dễ mặc nhiên chuyển sang người khác. Em có thể nhận hẳn một việc làm được từ xa hoặc vào ngày mình có mặt.',
];
export function firstChoice(place, age, ref, self) {
  if (age < 13 || age > 20) return;
  if (age < 15) {
    if (place === 5 && age === 13) return 'Nếu chưa quen các bạn, em có thể rủ một bạn cùng làm thử bước đầu. Có việc để làm chung, hai người thường dễ bắt chuyện hơn.';
    if (place === 5 && ref === 10) return 'Nếu nhóm chưa thống nhất, em thử nói lại ý của bạn vừa phát biểu trước khi góp ý. Có khi cả nhóm chỉ đang hiểu khác nhau một chữ trong đề bài.';
    if (place === 5 && self === 9) return 'Nếu thích đổi sang việc mới giữa chừng, em nhớ chỉ cho bạn nhận lại phần cũ chỗ mình đã làm đến. Hai bạn có thể cùng kiểm tra xem còn thiếu gì.';
    if (place === 6 && age === 14) return 'Nếu muốn tự đi một đoạn đường quen, em có thể thử dẫn đường khi có người lớn đi cùng. Đến chỗ phải đổi hướng, thử chỉ ra dấu hiệu giúp em nhận đúng lối.';
    if (place === 6 && ref === 11) return 'Nếu đi cùng một nhóm, em thử cùng các bạn chọn điểm hẹn và thống nhất ai sẽ báo cho người lớn khi có bạn chưa đến. Việc ấy giúp cả nhóm không tản ra tìm nhau.';
    return younger[place];
  }
  if (age < 18) {
    if (place === 7 && age === 15) return 'Thử dành mười phút cuối buổi học để đánh dấu phần mai cần hỏi. Có một chỗ bắt đầu rõ ràng cho ngày mai, em sẽ dễ gấp sách lại đúng giờ hơn.';
    if (place === 8 && age === 17) return 'Khi cân nhắc một lớp học, em thử tính cả những lần phải mua vật liệu để thực hành. Biết trước khoản nào sẽ lặp lại giúp em và gia đình chọn mức vừa sức.';
    if (place === 9 && observe.has(ref)) return 'Nếu hai bạn ra hai kết quả khác nhau, em thử đặt hai bài cạnh nhau và tìm dòng đầu tiên mỗi người làm một cách. Cả hai sẽ biết cần xem lại bước nào.';
    if (place === 4 && observe.has(ref)) return 'Em thử biến điều còn tò mò thành một bài nhỏ do mình tự đặt, chẳng hạn đo xem góc nào trong nhà đủ ánh sáng cho một chậu cây. Nếu lần đo đầu chưa rõ mà em vẫn muốn tìm cách đo lại, môn ấy đáng để em học sâu hơn.';
    if (place === 2 && ref === 2) return 'Nếu cứ nghĩ mình phải làm đúng ngay lần đầu, em thử giữ lại bản nháp cũ. So nó với bài vừa sửa sẽ giúp em thấy cả phần đã tiến bộ.';
    if (place === 3 && ref === 12) return 'Nếu em hay dừng việc đang học để giúp người khác, hãy hẹn một giờ riêng cho việc ấy. Người cần giúp biết lúc nào em rảnh, còn em có thể làm xong phần của mình.';
    return exploring[place];
  }
  if (place === 11 && age === 19) return 'Khi em bắt đầu tự xếp lịch, hãy báo sớm những hôm mình về muộn. Nếu một người phải nhận thay, em có thể đổi lại đúng buổi họ cần rảnh.';
  if (place === 11 && ref === 6) return 'Nếu hai người cùng bận vào một giờ, thử chia việc theo từng bước. Người về sớm có thể chuẩn bị bữa ăn, người về sau lo phần dọn dẹp.';
  if (place === 10 && age === 18) return 'Nếu đã hẹn mà có việc đột xuất, em nên báo sớm và tự đề nghị một giờ khác. Người kia sẽ biết khoảng thời gian họ dành cho em cũng được trân trọng.';
  if (place === 0 && ref === 14) return 'Nếu muốn đổi hướng, em có thể giữ lại một sản phẩm mình từng làm và thử dùng kỹ năng cũ vào việc mới. Như vậy em biết mình cần học thêm gì mà không phải bắt đầu lại từ đầu.';
  if (place === 0 && ref === 9) return 'Nếu có nhiều thứ cùng muốn thử, em có thể chọn hai việc và dành cho mỗi việc một buổi. Hôm sau, để ý việc nào em còn muốn sửa cho tốt hơn dù không ai chấm điểm.';
  if (place === 1 && ref === 10) return 'Khi bất đồng với người nhà về hướng đi, em thử tìm một điều có thể kiểm chứng, chẳng hạn chi phí trọn khóa. Có con số cụ thể, hai bên dễ nhận ra điều gì còn đáng lo.';
  if (place === 1 && ref === 1) return 'Nếu cả nhà quen để em đứng ra thu xếp, em vẫn có thể nhờ một người cùng xem kế hoạch của mình. Việc quan trọng không nhất thiết phải tự quyết một mình.';
  if (place === 11 && ref === 8) return 'Nếu thấy một người thường lặng lẽ dọn sau bữa ăn, em có thể nhận phần đó vào những ngày mình về sớm. Có một tối thật sự được nghỉ thường quý hơn một lời hứa sẽ phụ khi rảnh.';
  return leaving[place];
}

// Keep the annual interpretation and add a concrete decision to it.
export function annualChoice(place, age, what) {
  if (place === 6 && what === 'tính đủ phí tổn đi lại' && age >= 21 && age < 30) {
    if (age < 26) return 'Khi ' + what + ', nhớ cộng cả những chuyến về muộn không còn xe buýt';
    return 'Trước khi nhận lịch đi xa đều đặn, bạn nên ' + what + ' cho cả tháng, kể cả những ngày phải đi hai lượt';
  }
  if (place === 9 && what === 'giúp người học tự tìm lời giải' && age >= 21 && age < 30) return 'Nếu được nhờ chỉ lại điều mình vừa học, bạn có thể ' + what + ' bằng cách cùng làm bước đầu rồi để họ thử bước tiếp theo';
  if (place === 10 && what === 'bàn với nhau trước khi nhận lời thay cả hai' && age >= 30 && age < 40) return 'Khi có người nhờ trông nhà hoặc đưa đón thường xuyên, bạn nên ' + what;
}
