// Editorial cues only. Keep the annual topic and the original transformation.
export function handover(age, ref) {
  if (age < 21 || (age >= 51 && age <= 55)) return;
  if (age < 26) return [
    'giúp người mới bớt ngại hỏi',
    'kể một lỗi mình từng mắc và chỉ cách nhận ra trước khi quá muộn',
  ];
  if (age < 31) return [
    'tìm được người cùng san sẻ công việc',
    'giao một việc có thể làm lại và hẹn lúc cùng xem kết quả',
  ];
  if (age < 41) return;
  if (age < 51) return [
    'giúp người trẻ nhận ra điều họ thực sự muốn theo đuổi',
    'cho họ thử cả phần ít hấp dẫn của việc ấy trước khi quyết định gắn bó lâu dài',
  ];
  if (age < 60) return [
    'trao lại một phần trách nhiệm mà vẫn giữ được sự tin cậy',
    'thống nhất việc nào người nhận được tự quyết và trường hợp nào cần bàn lại',
  ];
  if (age < 67) return [
    'giữ được mối thân tình sau khi bàn giao',
    'hẹn một buổi để người nhận việc kể điều còn vướng thay vì ngày nào cũng hỏi tiến độ',
  ];
  if (age < 72 && ref === 5) return [
    'giúp người nhận việc dám chịu trách nhiệm về lựa chọn của họ',
    'thỏa thuận trước mức rủi ro cả hai chấp nhận được rồi để họ tự chọn cách làm trong giới hạn đó',
  ];
  if (age < 72) return [
    'giúp người học đủ tự tin để tự sửa sai',
    'đợi họ làm xong một lượt rồi nghe họ kể chỗ nào muốn thử lại trước khi bạn góp ý',
  ];
  if (age < 78) return [
    'truyền lại kinh nghiệm đúng lúc người trẻ cần đến',
    'bắt đầu từ việc họ đang mắc và kể một lần bạn phải đổi cách làm vì hoàn cảnh đã khác',
  ];
  if (age < 84) return;
  return [
    'giữ lại một kinh nghiệm có ích cho người đến sau',
    'nhờ người muốn học ghi lại một mẹo nhỏ rồi cùng thử xem còn thiếu bước nào',
  ];
}

// A short trial or an observable boundary is more useful than repeating a goal.
export function adultStep(place, age, ref) {
  if (age < 21) return;
  if (place === 9) return handover(age, ref)?.[1];
  if (place === 10 && age < 25) return 'nói rõ mình đã chờ bao lâu và cùng chọn cách báo trước nếu lần sau có việc đột xuất';
  if (place === 3 && age >= 27 && age <= 30) return 'thử đường về vào giờ đông nhất rồi tính cả tiền đi lại vào khoản thuê hằng tháng';
  if (place === 0 && age >= 33 && age <= 35) return 'hẹn ngày quay lại một dự định riêng trước khi nhận thêm việc không có hạn chót';
  if (place === 2 && age >= 34 && age <= 35) return 'nhận luôn phần mua đồ và dọn sau bữa ăn để người đứng bếp có thời gian trò chuyện';
  if (place === 6 && age >= 39 && age <= 40) return 'chốt người có thể thay mình nếu chuyến đi kéo dài hơn dự kiến';
  if (place === 7 && age >= 39 && age <= 40) return 'dời một cuộc hẹn để có đủ giờ ăn và nghỉ sau buổi làm việc căng thẳng';
  if (place === 0 && age >= 56 && age <= 59) return 'thử vắng mặt một buổi và xem việc nào thực sự phải đợi đến lúc bạn về';
  if (place === 1 && age >= 56 && age <= 59) return 'bàn với người lớn trong nhà về người họ muốn nhờ khi bạn không có mặt';
  if (age < 60) return;
  if (place === 4) {
    if (age < 66) return 'chọn một việc bạn muốn tiếp tục góp sức và nói rõ mình có thể dành bao nhiêu buổi mỗi tháng';
    if (age < 72) return 'nhận hướng dẫn một việc có ngày kết thúc rõ ràng để giữ liên hệ mà vẫn chủ động giờ nghỉ';
  }
  if (place === 8 && age < 72) return age < 66
    ? 'chia khoản phải đóng cả năm thành từng phần nhỏ để dành ngay khi có tiền về'
    : 'tách khoản cần dùng trước kỳ thu tiếp theo ra khỏi số tiền có thể đem giúp người thân';
  if (place === 7 && age < 63) return 'giữ trống một buổi cố định trong tuần trước khi nhận giúp ai thường xuyên';
  if (place === 0 && age >= 68 && age < 72) return 'báo trước những ngày bạn có thể giúp để người khác thu xếp phương án riêng vào các ngày còn lại';
  if (place === 2 && age < 72) return age < 69
    ? 'hẹn một người bạn cùng thử lại thú vui cũ trong một buổi ngắn trước khi mua sắm dụng cụ'
    : 'thử dành một buổi cho sở thích riêng vào giờ thuận tiện nhất rồi mới tính chuyện tham gia cùng một nhóm';
  if (place === 6 && age >= 75 && age < 78) return 'chọn nơi gặp gần điểm xuống xe và thống nhất giờ về ngay từ đầu';
  if (place === 0 && age >= 81 && age < 84) return 'cho người thường ghé thăm biết khoảng giờ bạn muốn dành riêng cho mình';
  if (place === 6 && age >= 87) return 'mời người thân ghé vào buổi bạn thấy khỏe và hẹn trước một cuộc gặp ngắn';
  if (place === 0 && age >= 92) return 'giữ một việc quen tay vào giờ mình thích dù đã có người sẵn lòng làm thay';
  if (place === 1 && age >= 92) return 'ghi tên và một câu chuyện ngắn sau tấm ảnh gia đình bạn muốn giữ lại';
}

export function retirementScene(place, age) {
  if (age < 60 || age >= 72) return;
  if (place === 4) return 'Nếu đã nghỉ việc, điều bạn nhớ có khi là buổi sáng có người chờ mình đến để cùng giải quyết một việc khó';
  if (place === 8) return 'Nếu thu nhập đổi từ tiền công đều đặn sang những khoản thu thưa hơn, một tháng vừa đủ vẫn có thể che khuất những khoản lớn chỉ đến hạn mỗi năm';
  if (place === 0) return 'Khi bớt việc, một buổi sáng còn trống trong mắt người khác có thể là khoảng thời gian bạn đã đợi nhiều năm mới có';
  if (place === 2) return 'Khi có thêm thời gian, đôi khi bạn còn thích việc cũ nhưng không còn muốn theo lịch sinh hoạt trước đây';
}
