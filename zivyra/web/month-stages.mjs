// Editorial examples only. The caller supplies the actual minor seat and lunar age.
import { vn } from './labels.mjs';

export const scenes = {
  父母: [
    'Khi có điều khó kể ở lớp, trẻ thường dễ mở lời trong lúc cùng cha mẹ làm một việc quen hơn là khi cả nhà ngồi chờ nghe giải thích.',
    'Nếu ý cha mẹ khác với nghề mình chọn, hãy đưa về nhà một kế hoạch có thời hạn thử và phần chi phí mình tự lo được.',
    'Nếu cha mẹ cần người đưa đi lại thường xuyên, một lịch cố định do các con thay phiên giữ sẽ giúp người lớn bớt ngại mỗi lần phải nhờ.',
    'Kể lại lai lịch một tấm ảnh cũ cũng là cách giữ cho con cháu biết người trong nhà đã từng nâng đỡ nhau ra sao.',
  ],
  福德: [
    'Sau một ngày phải cố gắng theo kịp bạn, em cần một khoảng chơi tự do để lấy lại niềm vui tự khám phá.',
    'Nếu cứ thấy mình chậm hơn bạn bè, hãy nhìn lại một việc trước đây phải nhờ người khác mà nay mình đã tự làm được.',
    'Có lúc vừa ngồi xuống nghỉ đã nghĩ đến việc còn thiếu trong nhà. Hẹn rõ người tiếp tay sẽ giúp buổi nghỉ thật sự thảnh thơi.',
    'Những buổi gặp đều đặn với người cùng sở thích có thể giữ cho ngày thường có điều để mong đợi.',
  ],
  田宅: [
    'Một góc nhỏ để em tự sắp xếp sách vở sẽ giúp em thấy mình cũng có phần trong việc giữ gìn nếp nhà.',
    'Khi chọn chỗ ở, nên đi thử đường đến nơi học hoặc nơi làm vào đúng giờ cao điểm trước khi đặt cọc.',
    'Nếu sửa nhà, hãy cùng ghi lại những chỗ cả nhà phải bất tiện mỗi sáng. Thứ tự sửa thường rõ hơn sau một tuần sinh hoạt.',
    'Một lối đi đủ sáng và những vật dụng vừa tầm tay có thể giúp mình tự lo việc thường ngày lâu hơn.',
  ],
  仆役: [
    'Lúc làm bài nhóm, một phần việc nhỏ có tên từng bạn giúp em biết lúc nào cần nhờ và lúc nào cần giữ lời.',
    'Trong lần đầu hợp tác, hãy thử giao cho nhau một việc có ngày bàn giao rõ ràng trước khi cùng nhận việc lớn.',
    'Người đáng tin trong công việc thường báo sớm khi có trục trặc, để cả nhóm còn kịp đổi cách làm.',
    'Một cuộc hẹn quen với bạn cũ sẽ dễ duy trì hơn nếu mọi người thay nhau chọn nơi gần nhà từng người.',
  ],
  迁移: [
    'Ở nơi lạ, em có thể tập nhớ đường về và biết tìm đúng người lớn để nhờ giúp.',
    'Trước khi chuyển tới nơi khác làm việc, hãy tính cả tháng đầu chưa có lương và khoản đi lại để giữ liên lạc với gia đình.',
    'Nếu thường xuyên đi xa, nên chốt trước những ngày nhất định có mặt ở nhà để người thân còn sắp xếp việc riêng.',
    'Một chuyến đi vừa sức thường có chỗ nghỉ dọc đường và khoảng trống để đổi lịch khi cần.',
  ],
  疾厄: [
    'Sau vài buổi học thêm, hãy để ý xem em còn đủ giờ ngủ và vui chơi trước khi xếp thêm một lớp nữa.',
    'Nếu cứ phải thức khuya bù việc, nên xem lại khâu thường kéo dài hơn dự tính để sửa từ đầu ngày.',
    'Khi việc nhà và việc cơ quan cùng bận, cần giữ một khoảng nghỉ có người thay phần trực điện thoại.',
    'Một lịch sinh hoạt vừa sức cần chừa cả thời gian hồi phục sau những hôm đi xa hoặc tiếp khách đông.',
  ],
  子女: [
    'Khi chỉ lại một trò chơi cho bạn nhỏ hơn, em cũng học cách kiên nhẫn chờ người khác làm thử.',
    'Nếu lần đầu hướng dẫn người mới, nên để họ tự làm lại ngay sau khi xem mẫu để biết chỗ nào còn khó hiểu.',
    'Khi con hoặc học trò chọn một hướng khác ý mình, hãy cùng định một mốc xem lại sau khi người trẻ đã thực sự thử sức.',
    'Kể cho lớp sau nghe một quyết định từng khiến mình phân vân thường hữu ích hơn việc chọn sẵn đường đi cho họ.',
  ],
  兄弟: [
    'Nếu các em cùng dùng một món đồ, chia lượt rõ ràng sẽ dễ giữ hòa khí hơn việc luôn bắt người lớn tuổi hơn nhường.',
    'Anh em có thể giúp nhau tìm chỗ học hay chỗ làm, nhưng người nhận lời giới thiệu vẫn nên tự trao đổi về điều kiện của mình.',
    'Trong chuyện phụng dưỡng, nên tính cả những ngày người ở gần phải nghỉ làm khi anh em chia nhau chi phí.',
    'Một cuộc gọi giữa anh em vào ngày bình thường giúp đôi bên gần gũi cả khi trong nhà chẳng có việc lớn phải bàn.',
  ],
  命宫: [
    'Khi được tự chọn một môn học, điều đáng quý là em biết theo đến hết một bài khó và tự nhận ra mình cần ai chỉ thêm.',
    'Lời mời thử một vai trò mới dễ làm mình hào hứng. Nên dành một ngày làm cùng người đang giữ vị trí ấy để biết phần việc ít ai kể khi tuyển người.',
    'Có những việc mình còn làm rất giỏi nhưng đã không muốn dành thêm mười năm cho nó. Hãy thử giao lại một phần trước khi quyết định đổi hướng.',
    'Giữ quyền tự chọn nhịp sống của mình đôi khi chỉ bắt đầu bằng một buổi trong tuần được dành trọn cho điều mình thích.',
  ],
  官禄: [
    'Một bài làm được sửa đến nơi đến chốn sẽ cho em thấy mình hợp khâu nào, từ tìm ý, thực hành đến trình bày trước lớp.',
    'Nếu được giao việc khó lần đầu, nên xin người có kinh nghiệm xem bản làm thử khi còn đủ giờ sửa. Đó cũng là dịp để họ thấy cách mình tiếp thu.',
    'Lúc được tín nhiệm, việc khó thường tìm về cùng một người. Nếu phải chịu trách nhiệm cuối cùng, nên thỏa thuận trước phần mình có quyền quyết và người thay khi vắng mặt.',
    'Khi truyền nghề, hãy kể lại một lần mình đã đổi ý vì nhận ra sai sót. Người học thường cần biết dấu hiệu khiến ta dừng tay hơn là nghe lại một thành tích.',
  ],
  财帛: [
    'Một khoản nhỏ để em tự lo đồ dùng trong tuần giúp em hiểu vì sao có món rất thích mà vẫn cần đợi.',
    'Khoản thu đầu tiên từ việc làm thêm chỉ đáng so với công việc khác sau khi trừ chi phí đi lại và những giờ chuẩn bị ở nhà.',
    'Khi tiền về muộn mà chi phí gia đình vẫn đến đúng hẹn, nên tách phần sinh hoạt đã có sẵn khỏi khoản đang chờ thanh toán.',
    'Nếu muốn giúp con cháu một khoản lớn, nên tính trước chi phí sinh hoạt đều đặn của mình trong những tháng tới rồi mới định phần có thể cho.',
  ],
  夫妻: [
    'Trong một tình bạn thân, biết báo trước khi lỡ hẹn là cách tập giữ lòng tin với người khác.',
    'Một lần phải đổi lịch hẹn cho thấy hai bên có chịu dành chỗ cho công việc và thời gian riêng của nhau hay không.',
    'Nếu một người nhận thêm việc buổi tối, điều cần bàn là ai sẽ gánh việc thường ngày trong thời gian ấy và bao giờ hai bên cùng xem lại.',
    'Ở bên nhau lâu, đôi khi người này quen quyết thay người kia. Một chuyến đi nhỏ cũng nên để cả hai cùng chọn ngày và nhịp nghỉ.',
  ],
};

export function meeting(id, age, year) {
  const stage = age < 18 ? 0 : age < 35 ? 1 : age < 60 ? 2 : 3;
  return 'Ở tuổi mụ ' + age + ', cung ' + vn(id) + ' của tháng trùng tiểu hạn năm ' + year +
    '. ' + scenes[id][stage];
}
