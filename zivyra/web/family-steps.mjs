// Examples only. Age is the age printed on the page, not a chart boundary.
const steps = [
  [
    'cho em chọn thứ tự hai việc cần làm rồi đợi em làm xong việc đầu',
    'hẹn với người lớn một lần thử trước khi chọn hẳn môn mình muốn theo',
    'giữ lại một buổi cho điều mình từng hẹn sẽ thử khi rảnh',
    'tự chọn giờ bắt đầu ngày mới trước khi nhận lời theo lịch của người khác',
  ],
  [
    'để em nhắc lại lời dặn bằng cách nói của mình',
    'kể với người nhà cả điều em còn phân vân về con đường sắp chọn',
    'tìm hiểu nếp nhà nào người đi trước muốn giữ lại',
    'ghi một chuyện bạn còn nhớ về nếp sống của thế hệ trước',
  ],
  [
    'để em có vài phút yên tĩnh sau khi đi học về',
    'tìm một người có thể nghe em kể cả lúc kết quả chưa như ý',
    'giữ một cuộc hẹn nhỏ với người mình thấy dễ trò chuyện',
    'chọn dịp gặp gỡ vừa sức để hôm sau vẫn còn thấy vui',
  ],
  [
    'để em tự sắp chỗ cất những món thường mang đi học',
    'xin một khoảng yên tĩnh trong nhà vào giờ cần tập trung',
    'quan sát một ngày bận để biết trong nhà chỗ nào cần sửa trước',
    'chuyển những món hay dùng về nơi không phải với cao hay cúi thấp',
  ],
  [
    'đợi em chỉ ra bước đang vướng trước khi làm mẫu',
    'hỏi người trong nghề xem một ngày ít thú vị nhất của họ có những việc gì',
    'thỏa thuận phần việc sẽ được bàn giao trước khi nhận thêm trách nhiệm',
    'chọn một kinh nghiệm đáng truyền lại qua chính lần mình từng làm sai',
  ],
  [
    'giao cho em một phần việc có thể tự làm trong nhóm',
    'thử làm một bài chung trước khi hẹn học cùng nhau cả kỳ',
    'bàn cách báo cho nhau khi một người không kịp giữ lời',
    'chủ động hẹn một người bạn cũ vào giờ cả hai đều thong thả',
  ],
  [
    'chỉ cho em một điểm dễ nhận ra nếu phải chờ người đón',
    'tìm trước đường về và người có thể nhờ ở chỗ mới',
    'tính thêm thời gian thu xếp ở nhà trước khi nhận chuyến đi xa',
    'chọn nơi có thể dừng chân giữa đường nếu thấy mệt',
  ],
  [
    'cho em nghỉ mắt sau một việc cần tập trung lâu',
    'để dành một buổi nghỉ ngay cả trong tuần nhiều bài vở',
    'chừa khoảng nghỉ giữa hai việc đều cần tập trung',
    'xếp cuộc hẹn quan trọng vào lúc mình thường thấy tỉnh táo nhất',
  ],
  [
    'để em tự so giá hai món cùng dùng cho một việc',
    'để riêng tiền đi lại trước khi tính khoản có thể tiêu trong tuần',
    'tách tiền chắc chắn có khỏi khoản còn đợi người khác thanh toán',
    'ghi ngày đến hạn bên cạnh từng khoản đã nhờ người khác trả hộ',
  ],
  [
    'để em chọn một trò mình biết rõ rồi chỉ cho bạn',
    'đợi người học thử làm lại trước khi đưa thêm gợi ý',
    'bàn với người mình đang giúp xem phần nào họ đã sẵn sàng tự lo',
    'để người trẻ kể cách họ muốn làm trước khi chia sẻ kinh nghiệm của mình',
  ],
  [
    'làm gương cho em bằng một lời xin lỗi rõ ràng khi lỡ nặng lời',
    'nói rõ điều em chưa sẵn lòng dù rất quý người kia',
    'dành một buổi nói về điều mỗi người còn muốn làm cho riêng mình',
    'nói với người mình tin cậy lúc nào mình cần có người ở bên',
  ],
  [
    'để các em tự đổi lượt cho nhau khi một bạn đang bận',
    'bàn lại lịch việc nhà trước kỳ thi để không ai phải âm thầm làm thay',
    'bàn cả công đi lại khi chia nhau chi phí cho việc chung',
    'nhờ người ở gần kết nối một cuộc gọi với người thân lâu ngày chưa gặp',
  ],
];
export function nextStep(place, age, original) {
  if (age >= 9 && age < 12) return steps[place][0];
  if (age >= 16 && age < 21) return steps[place][1];
  if (age >= 36 && age < 41) return steps[place][2];
  if (age >= 78 && age < 84) return steps[place][3];
  return original;
}
