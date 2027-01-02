// Editorial examples only. The refs follow principal in src/editorial.mjs.
// For themes of rules, weighing, keeping, observing and reasoning, try
// a visible cue or a comparison. Other portraits retain hands-on examples.
const compare = new Set([2,4,7,8,10,11]);
const early = [
  ['Trẻ dễ chọn hơn khi nhìn thấy cả hai thứ trước mặt','đặt hai chiếc cốc vừa tay cạnh nhau và đợi em chỉ chiếc mình thích'],
  ['Lời dặn thường dễ nhớ hơn khi đi cùng một dấu hiệu quen','dán hình đôi dép ở chỗ em cần cất dép khi về nhà'],
  ['Giữa một buổi đông người, em có thể thích ngồi cạnh một người quen hơn là tham gia ngay','cùng em xem vài tấm ảnh rồi để em tự chọn người muốn đến chào'],
  ['Có khi em bỏ đồ chơi trên sàn vì mở nắp hộp quá khó','thử dùng một chiếc rổ thấp để em tự dọn sau khi chơi'],
  ['Hai hình gần giống nhau có thể khiến em nhìn đi nhìn lại khá lâu','đợi em chỉ ra một chỗ khác nhau rồi mới gợi ý chỗ tiếp theo'],
  ['Em có thể đứng xem một lúc lâu trước khi nhập cuộc','chỉ cho em lúc nào một lượt chơi kết thúc để em biết khi nào có thể xin vào'],
  ['Nơi lạ bớt đáng ngại khi em nhận ra một vật quen','cùng em tìm lại cánh cửa đã đi qua lúc mới đến'],
  ['Trẻ đang mải chơi dễ bỏ qua dấu hiệu buồn ngủ','kéo rèm và cùng em cất dần từng món để báo hiệu sắp đến giờ nghỉ'],
  ['Khi chơi đi chợ, em có thể thích gom thật nhiều món vào giỏ','cho em chọn một món làm quà rồi cùng tìm xem người nhận thích gì ở món ấy'],
  ['Có lúc em chỉ cho bạn nhỏ bằng cách lặp lại lời người lớn','gợi ý em làm chậm một lượt để bạn nhìn rõ từng động tác'],
  ['Một cái quay mặt đi đôi khi là cách em báo mình chưa sẵn sàng nói chuyện','ngồi cạnh em và để em chọn lúc muốn kể'],
  ['Một món đồ chung dễ khiến hai em tranh nhau xem ai được chơi trước','đặt hai tấm thẻ tên cạnh nhau và đổi chỗ hai thẻ sau mỗi lượt'],
];
const first = [
 'cho em thử xếp hai việc theo thứ tự mình thích rồi cùng xem việc nào cần làm trước để kịp giờ',
 'dùng hình vẽ để em chỉ lại thứ cần mang theo khi ra khỏi nhà',
 'cùng em chọn một tấm ảnh trong tuần và nghe em kể điều khiến em vui nhất',
 'để em tự vẽ nhãn cho từng ngăn đựng đồ rồi thử tìm món cần dùng',
 'cùng em so bài vừa sửa với bản cũ và khoanh đúng chỗ đã làm khác',
 'chỉ cho em cách nhận biết khi một bạn muốn dừng trò chơi',
 'cùng em nhận ra biển hiệu gần chỗ hẹn và nhắc em đứng chờ ở đó nếu lạc',
 'giúp em nhận ra lúc đã mỏi tay bằng cách nghỉ một lát rồi thử viết tiếp',
 'xếp vài đồng tiền đồ chơi thành hai nhóm để em thử mua cùng một món theo hai cách',
 'đợi em nhận ra bước bạn nhỏ chưa làm được rồi mới gợi cách giúp',
 'cùng em phân biệt một lời trêu vui với lời khiến bạn muốn bỏ đi',
 'để hai em cùng xem lượt chơi đã hết chưa trước khi đổi chỗ',
];
const next = [
 'để em tự ước lượng thời gian chuẩn bị rồi so với một buổi sáng thật',
 'cùng em tách điều người lớn lo khỏi điều em muốn tự quyết rồi chọn một việc thử trong tuần',
 'gợi cho em nhớ một lần cả nhà cùng vui và chọn phần em muốn chuẩn bị cho lần sau',
 'để em thử học ở hai chỗ khác nhau rồi chọn nơi ít bị ngắt quãng hơn',
 'nhờ em giải thích vì sao một cách làm đúng ở bài trước lại không dùng được ở bài này',
 'giúp em nhận ra ai trong nhóm vẫn chưa có lượt nói và mời bạn ấy góp ý',
 'cùng em so hai lối đi và chỉ chỗ qua đường có người hỗ trợ',
 'giúp em nhìn lại những tối ngủ muộn và chọn một việc có thể chuyển sang buổi chiều',
 'cùng em ghi mốc dành dụm cho món đã chọn rồi để em quyết định có lùi ngày mua nếu muốn tiêu vào việc khác',
 'nhờ em quan sát bạn nhỏ làm thử để biết lúc nào cần gợi ý và lúc nào nên chờ',
 'cùng em kể lại một chuyện bất hòa từ phía người bạn trước khi viết lời làm lành',
 'gợi ý các em tính cả thời gian dọn sau khi chơi lúc chia việc chung',
];
export function childPractice(place, age, ref) {
  if (age < 4 || age >= 12) return;
  // Keeping familiar things, exploring alternatives and inviting others
  // call for different games even within the same school year.
  if (age < 6 && place === 2 && ref === 7) return {
    scene:'Có khi điều em mong nhất trong ngày là được làm lại một việc quen cùng người thân',
    step:'giữ cho em một phần việc nhỏ trước bữa cơm, chẳng hạn đặt khăn ở từng chỗ ngồi',
  };
  if (age < 6 && place === 8 && ref === 9) return {
    scene:'Một món vừa thấy ở quầy bên cạnh dễ làm em quên hẳn món đã chọn lúc đầu',
    step:'chơi trò đi chợ với em và cho em đổi ý một lần trước khi mang giỏ về',
  };
  if (age >= 6 && age < 9 && place === 0 && ref === 9)
    return {step:'để em chọn một trò mới để thử trong mười phút rồi tự quyết có muốn chơi tiếp hay quay về trò quen'};
  if (compare.has(ref)) {
    if (age < 6) return {scene:early[place][0],step:early[place][1]};
    return {step:(age < 9 ? first : next)[place]};
  }
  if (place === 8 && age >= 9)
    return {step:'để em thử đổi một món trong danh sách mua sắm sao cho vẫn đủ đồ cần dùng mà không phải xin thêm tiền'};
}

export function familyMemory(age, what) {
  if (age < 31) return 'Nhìn lại lúc tập tự quyết việc riêng, điều khó có thể là ' + what + '. Nếu từng phải giải thích một lựa chọn với người nuôi dạy mình, điều đáng nhớ có khi là lần đầu bạn nói được cả nỗi lo của mình mà không sợ bị xem là thiếu chín chắn.';
  if (age < 60) return 'Nhìn lại những lần thu xếp việc chung với thế hệ đi trước, có lúc bạn cần ' + what + '. Một lời hẹn về thăm chỉ thật sự vừa sức khi tính cả thời gian đi đường và phần việc phải nhờ người khác lo thay.';
  return 'Nhìn lại những gì người đi trước để lại, bạn có thể nhớ đến những lần cần ' + what + '. Có điều ngày trước bạn mong được nghe, nay chính bạn có thể nói với người đang cần một lời động viên.';
}
