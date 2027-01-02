// These examples describe skills to practise, never an event inferred from birth data.
const little = [
  'Khi em quay đi hoặc đưa tay về phía một món đồ, người chăm sóc có thể đợi một chút để nhận ra em muốn tiếp tục hay muốn dừng.',
  'Một giọng nói quen và lời báo trước lúc sắp rời phòng giúp em bớt bất ngờ khi đổi người chăm.',
  'Điều làm em dịu lại có thể rất nhỏ, như nghe lại một câu hát quen trước giờ ngủ.',
  'Một chỗ chơi ít tiếng động giúp người lớn nhận ra lúc em còn muốn khám phá và lúc em cần nghỉ.',
  'Nếu em thích lặp lại một động tác, hãy để em thử thêm trong tầm mắt người lớn. Chính những lần làm lại giúp em quen tay.',
  'Trong lúc chơi cùng, người lớn có thể dừng một nhịp sau tiếng bi bô để em có dịp đáp lại.',
  'Đến nơi lạ, hãy để em quan sát từ bên người quen trước khi làm quen với người mới.',
  'Nhìn cách em dụi mắt hay quay đi thường giúp người nhà nhận ra cơn buồn ngủ trước khi em cáu.',
  'Khi bày đồ chơi, chỉ cần để vài món an toàn trong tầm tay. Ít lựa chọn giúp em có thời gian làm quen với từng món.',
  'Một trò bắt chước nét mặt đơn giản cho em cơ hội dẫn dắt cuộc chơi khi người lớn làm theo em.',
  'Khi em không muốn được ôm, người nhà có thể ngồi gần và chờ em tự tìm đến.',
  'Nếu có trẻ lớn cùng chơi, hãy dành cho mỗi em một lượt được người lớn chú ý trọn vẹn.',
];
const recalled = [
  'Điều đáng nhớ là lúc em bắt đầu nói được lý do mình muốn chọn khác mọi người.',
  'Dấu hiệu của sự tin cậy là em còn dám kể cả phần khiến mình sợ bị trách.',
  'Một buổi được ngồi yên sau chuyện không vui đôi khi giúp em kể lại rõ hơn điều đã xảy ra.',
  'Cách em tìm lại đồ sau một ngày vội cho thấy nếp sắp xếp nào thật sự hợp với em.',
  'Một bài từng làm sai cho thấy nhiều điều nếu lần sau em đã biết tìm đúng bước mình bỏ sót.',
  'Trong một nhóm bạn, dám nhận phần vừa sức cũng khó như dám đứng ra làm trước.',
  'Điều đáng ghi nhận là em đã biết tìm người giúp thay vì phải một mình xoay xở ở chỗ lạ.',
  'Có khi bước tiến đầu tiên chỉ là em đã biết báo mình mệt trước lúc nổi cáu.',
  'Lần em chịu đợi thêm để mua thứ mình cần có ý nghĩa hơn số tiền còn lại.',
  'Khi chỉ lại cho người khác, em có dịp nhận ra phần mình hiểu thật và phần chỉ nhớ máy móc.',
  'Một lần bất đồng mà sau đó vẫn nói chuyện được là điều đáng quý trong tình bạn.',
  'Một lần đổi lượt cho nhau có thể giúp em hiểu vì sao chia đều chưa hẳn đã công bằng.',
];
const firstSteps = [
  'cho em chọn một trong hai trò quen và để em đổi ý',
  'giữ lời hẹn trở lại sau khi tạm rời em',
  'dành một góc yên để em nghỉ sau lúc chơi đông người',
  'đặt một chiếc giỏ thấp để em có thể tự cất món đồ vừa chơi',
  'làm mẫu chậm một lượt rồi chờ em bắt chước',
  'chơi trò chuyền bóng để em biết đợi lượt',
  'dẫn em đi một vòng cùng người quen trước khi để em vào lớp',
  'giảm tiếng động trước giờ em thường buồn ngủ',
  'để em chọn món mang theo trong số đồ chơi có sẵn',
  'để em dạy người lớn một động tác em vừa biết làm',
  'tôn trọng lúc em lắc đầu dù mọi người đang muốn ôm em',
  'báo trước lúc đến lượt bạn khác chơi cùng món đồ',
];
export const smallChild = (i) => little[i];
export const lookingBack = (i) => recalled[i];
export const firstStep = (i) => firstSteps[i];

// Keep the same theme, with a different example if it has already appeared in this book.
const turns = [
  'Ở tuổi này, một việc nhỏ như dọn cơm cũng dễ trùng với giờ học. Nếu em đã biết báo trước hôm nào mình về muộn và nhận một việc khác vừa sức, đó là một bước tự lập.',
  'Khi lịch học hoặc giờ làm thay đổi, việc từng chia đều có thể dồn sang một người. Điều đáng nhớ là lần em tự nhận lại phần việc của mình mà không đợi ai nhắc.',
  'Có khi em làm xong phần mình mà người bên cạnh vẫn chưa được nghỉ. Nếu em đã biết tính cả công chuẩn bị và dọn dẹp, em đã hiểu thêm vì sao chia đôi số việc chưa chắc đã công bằng.',
  'Nếu từng đổi lượt cho nhau để kịp một buổi hẹn, em có thể nhớ cả việc xảy ra hôm sau. Giữ lời làm bù giúp người đã nhận thay thấy công sức của họ được coi trọng.',
  'Có những hôm cả hai cùng bận. Biết bàn với người lớn xem việc gì để đến mai được cũng là cách em học lo việc chung mà vẫn có giờ nghỉ.',
];
export function sharedChores(age, illustrate) {
  const first = age < 18 ? 0 : 1;
  for (const i of [first, 2, 3, 4]) {
    const text = illustrate(turns[i]);
    if (text) return text;
  }
  return turns[first];
}

const preschool = [
  'Khi được chọn áo để mặc, em có thể thích chiếc không hợp thời tiết',
  'Một lời dặn dài dễ làm em quên mất việc đầu tiên cần làm',
  'Cùng nhặt rau hay xếp khăn có thể khiến em rất vui vì thấy mình góp được một tay',
  'Một chiếc móc treo vừa tầm giúp em tự cất đồ khi về đến nhà',
  'Có khi em đòi nghe mãi một câu chuyện vì đã bắt đầu đoán được đoạn tiếp theo',
  'Hai bạn cùng muốn một món đồ chơi thường rất khó đợi đến lượt mình',
  'Lúc tới một lớp mới, em có thể bám tay người đưa đi dù ở nhà rất mạnh dạn',
  'Một trò chơi còn dang dở có thể khiến em tiếc đến mức không chịu đi ngủ',
  'Lúc chơi bán hàng, em dần nhận ra đem một món về cũng có nghĩa là để món khác lại',
  'Khi chơi cùng bạn nhỏ hơn, em có thể sốt ruột làm hộ cả phần bạn muốn tự thử',
  'Có lúc em muốn làm lành nhưng chưa biết nói gì sau khi giành đồ chơi của bạn',
  'Khi hai em cùng kể chuyện, người nói nhỏ hơn dễ bỏ dở câu của mình',
];
export const preschoolScene = (place, age) => age >= 4 && age <= 5 ? preschool[place] : undefined;
const guidedPlay = [
  'đưa sẵn hai chiếc đủ ấm để em chọn màu mình thích',
  'nhờ em làm từng việc một và đợi em làm xong mới dặn tiếp',
  'để dành một việc an toàn cho em làm đến cùng dù hơi chậm',
  'dùng một hình em thích để đánh dấu chỗ riêng của em',
  'dừng ngay trước đoạn em thích để em thử kể tiếp bằng lời của mình',
  'quy ước hết một bài hát ngắn thì hai bạn đổi lượt',
  'cùng em tìm một góc chơi yêu thích để hôm sau em nhận ra ngay khi bước vào',
  'giúp em dành một chỗ cất trò chơi để sáng mai chơi tiếp',
  'đổi vai với em rồi cùng xem một chiếc thẻ mua được món gì',
  'làm mẫu cách chờ bạn nhờ rồi mới giúp một tay',
  'gợi cho em một câu ngắn để trả lại đồ và mời bạn cùng chơi',
  'để người kể trước nói hết câu rồi mời em kia tiếp lời',
];
export const guidedStep = (place, age) => preschoolScene(place, age) ? guidedPlay[place] : firstStep(place);
