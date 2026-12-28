import { elements, elementDistance } from './four-pillars.mjs';
// Original contemporary readings in King Wen order. Not quotations or translations.
export const hexagramLessons = [
  null,
  'Càn quý sức đi bền. Có sức khởi việc thì cũng nên tính người trông nom khi mình vắng mặt. Đang lúc thuận, chừa một khoảng nghỉ để khỏi đi quá đà.',
  'Khôn dày như đất, chịu nhận hạt giống rồi nuôi cho đến ngày thành cây. Việc cần người tiếp sức, hãy nhận phần mình có thể theo đến cuối.',
  'Truân là cái khó thuở mới sinh. Mầm vừa đội đất chưa thể đòi có bóng mát. Liệu đủ người, đủ vốn cho bước đầu rồi mới nghĩ tới chuyện đi xa.',
  'Mông là lúc chưa tỏ đường. Người học cần hỏi cho thật, người dạy cần chỉ đúng chỗ vướng. Đừng đổi thầy chỉ vì câu trả lời đầu chưa vừa ý.',
  'Nhu là đợi khi đủ điều kiện. Trong lúc chờ tin, hãy lo những phần tự mình làm được, hẹn rõ ngày nào sẽ quyết nếu tin vẫn chưa đến.',
  'Tụng khởi khi mỗi bên đều tin mình giữ lẽ phải. Muốn giữ mối giao tình, nên tìm một điều hai bên cùng nhận trước khi phân xử chỗ bất đồng.',
  'Sư nói đến việc đông người. Lúc cần cùng tiến, điều đáng lo là nhiều tiếng ra lệnh. Nên chọn người chịu trách nhiệm và thống nhất lúc nào phải dừng.',
  'Tỷ là tìm chỗ nương nhau. Muốn biết ai có thể cùng gánh việc, hãy nhìn một lần họ giữ lời khi phần lợi chưa về.',
  'Tiểu Súc lấy ít nuôi nhiều. Mây đã tụ mà mưa còn chưa xuống, việc nhỏ làm đều trong lúc này sẽ thành vốn cho ngày đủ duyên.',
  'Lý ví bước chân nơi hiểm. Khi phải thưa chuyện với người có quyền định đoạt, giữ lễ cho trọn nhưng trình bày điều mình cần thật rõ.',
  'Thái là lúc trên dưới thông nhau. Đang dễ bàn việc lớn, hãy dành chỗ cho cả lời can gián để giữ đường thông ấy được lâu.',
  'Bĩ là cảnh đôi bên cách trở. Lời chưa đến được người cần nghe, nói thêm chưa chắc ích gì. Nên tìm lại một đường liên lạc đáng tin.',
  'Đồng Nhân hỏi điều gì khiến người khác lòng vẫn cùng làm được. Nêu mục đích chung trước, rồi mới bàn đến phần riêng của từng người.',
  'Đại Hữu là có nhiều trong tay. Khi của và người cùng tụ về, cần định phép phân chia ngay lúc lòng người còn vui.',
  'Khiêm là biết phần mình giữa công sức nhiều người. Nhận đúng việc mình đã làm và kể đủ công người khác, ấy cũng là giữ uy tín.',
  'Dự có niềm vui trước lúc lên đường. Lòng người đang hăng, hãy nhân đó chia việc và định ngày gặp lại, kẻo qua cuộc vui mọi sự vẫn nằm yên.',
  'Tùy là biết nương theo thế việc. Trước khi theo lời rủ, nên hỏi mình thuận vì đã hiểu đường đi hay chỉ vì nể người dẫn đường.',
  'Cổ nói việc cũ để lâu sinh hỏng. Muốn sửa cho bền, phải xem nếp nào đã nuôi cái hỏng ấy, rồi thay cả nếp sau khi chữa việc.',
  'Lâm là đến gần. Người có quyền nên tự mình xuống tận nơi nghe người đang làm nói khó ở đâu, chớ chỉ trông vào lời báo lại.',
  'Quán khuyên lùi một bước nhìn toàn cảnh. Hãy xem một việc diễn ra nhiều lần trước khi lấy một lần được mất mà định lòng người.',
  'Phệ Hạp là có vật cản giữa hai hàm. Muốn hợp lại phải gỡ đúng vật ở giữa. Hãy gọi tên điều khoản hoặc lời hẹn khiến việc chưa thông.',
  'Bí trọng vẻ ngoài đúng mực. Lời đẹp có thể mở cửa, điều giữ được khách vẫn là phần thực họ nhận sau lời hẹn.',
  'Bác có tượng từng lớp bong ra. Khi nền đã yếu, ưu tiên giữ phần còn lành và bớt gánh nặng đặt lên đó.',
  'Phục là trở về. Một nếp tốt bỏ lâu nay làm lại được một ngày đã là có mầm. Chớ đòi bù cả quãng đường cũ trong một buổi.',
  'Vô Vọng nhắc giữ lòng ngay khi gặp việc ngoài dự liệu. Trước khi quy lỗi cho ai, hãy phân điều tận mắt thấy với phần mình suy thêm.',
  'Đại Súc trọng tích dưỡng. Có tài mà biết dành thời gian luyện cho tinh, gặp việc lớn mới không phải học vội giữa đường.',
  'Di xét cả cái vào miệng và lời ra khỏi miệng. Nên chọn điều nuôi mình mỗi ngày và giữ lại một lời có thể làm người khác tổn thương.',
  'Đại Quá như đòn nóc chịu nặng. Chỗ sắp oằn cần được chống đỡ trước, sau mới bàn chuyện sửa sang cho đẹp.',
  'Khảm là chỗ hiểm nối nhau. Đi qua một khúc khó chưa hẳn đã ra khỏi vùng sâu. Nên dò lại chỗ đặt chân ở mỗi bước.',
  'Ly là sáng và nương tựa. Lửa phải có vật để cháy, một dự định sáng sủa cũng cần người, thời giờ và phương tiện để duy trì.',
  'Hàm nói sức cảm ứng giữa hai bên. Muốn biết người kia có cùng lòng, hãy chừa cho họ quyền trả lời khác với điều mình đang mong.',
  'Hằng xét điều giữ được lâu. Một việc vừa sức mà bền mỗi ngày thường đáng trông cậy hơn lời hứa lớn chỉ làm được lúc đang vui.',
  'Độn là biết lúc lui. Rút khỏi một cuộc hơn thua, giữ tròn phần đã cam kết rồi hãy đi, để sau này còn đường gặp lại.',
  'Đại Tráng là lúc sức đang mạnh. Cánh cửa có then, đẩy mạnh thêm chỉ hỏng bản lề. Hãy tìm đúng chỗ phải mở.',
  'Tấn có tượng sáng dần. Khi công việc bắt đầu được biết đến, nên đưa ra kết quả đã làm được và nói rõ phần còn đang thử.',
  'Minh Di là ánh sáng phải giấu đi. Gặp nơi chưa thuận nói hết lòng, hãy giữ kín điều cần bảo vệ và tìm người có thể tin cậy.',
  'Gia Nhân xét nề nếp trong nhà. Việc nhỏ lặp lại mỗi ngày cần có người nhận rõ, nếu để mặc thường dồn vào tay người ít kêu nhất.',
  'Khuê là hai bên nhìn về hai hướng. Chưa thể cùng đi xa thì hãy thử cùng giải quyết một việc nhỏ mà cả hai đều cần.',
  'Kiển gặp đường khó. Leo tiếp bằng lối cũ càng tốn sức, nên dừng hỏi người đã qua và cân nhắc đường vòng.',
  'Giải là cởi nút. Khi việc đã thông, nên làm ngay điều vừa thỏa thuận, chớ vì nhắc lại lỗi cũ mà thắt thêm một nút mới.',
  'Tổn bàn sự bớt đi. Trước khi bỏ một phần, cần biết nó đang nuôi phần nào khác. Bớt đúng chỗ thì điều cốt yếu mới còn sức.',
  'Ích hỏi phần thêm vào sẽ đến tay ai. Khi nhận được trợ lực, hãy dùng một phần tháo gỡ chỗ khó cho người cùng làm.',
  'Quải là lúc phải nói rõ điều đã quyết. Có chứng cứ thì trình bày rành mạch, tránh dùng cơn giận thay cho lý lẽ.',
  'Cấu là cuộc gặp bất ngờ. Duyên mới có sức lôi cuốn, nên để thời gian trả lời điều buổi đầu chưa thể biết.',
  'Tụy là người cùng tụ lại. Họp mặt dễ, giữ lòng người khó. Trước khi tan cuộc, cần biết lần tới mọi người sẽ cùng làm việc gì.',
  'Thăng như cây lớn từ trong đất. Từng bậc đi lên đều cần có chỗ bám, đừng bỏ qua một kỹ năng căn bản vì muốn sớm nhận việc cao hơn.',
  'Khốn là lúc sức và phương tiện cùng thiếu. Nên giữ một lời hẹn quan trọng nhất, còn việc nào không thể kham thì báo sớm.',
  'Tỉnh như giếng chung của làng. Nước còn mà dây gàu ngắn thì vẫn chưa lấy được. Xem lại cách đưa điều mình có đến người đang cần.',
  'Cách nói chuyện thay đổi nếp cũ. Muốn người khác thuận theo, hãy để họ thấy cách mới giải được điều gì trước khi bỏ hẳn cách xưa.',
  'Đỉnh là nồi lớn nấu thức ăn nuôi nhiều người. Có nguyên liệu tốt còn cần người biết giữ lửa, việc đã gây dựng cũng cần người coi sóc hằng ngày.',
  'Chấn là tiếng sấm làm người giật mình. Qua phút đầu xáo động, hãy kiểm lại việc thiết yếu còn nguyên hay đã đổi rồi mới hành động.',
  'Cấn lấy sự dừng làm trọng. Biết đến đâu là hết phần việc của mình thì mới tránh được cái mệt vì lo thay cả người khác.',
  'Tiệm là tiến theo thứ tự. Lòng tin cũng có từng bậc, hãy giữ được một lời hứa nhỏ trước khi xin người khác trao việc lớn.',
  'Quy Muội nhắc xét vị thế trong một mối gắn bó. Lúc nhận lời nên biết mỗi bên có thể hứa điều gì và có quyền từ chối điều gì.',
  'Phong là khi đầy thịnh. Giữa lúc việc nhiều và người đông, nên dành một buổi xét phần khuất dưới vẻ bận rộn.',
  'Lữ là thân khách trên đường. Chưa biết lệ nơi mình đến, nên chọn chỗ nghỉ cho yên, hỏi kỹ rồi mới nhận lời dài lâu.',
  'Tốn như gió len vào kẽ nhỏ. Một lời nhẹ nói đúng lúc, đi cùng việc làm đều đặn, có thể tới nơi mệnh lệnh lớn tiếng khó tới.',
  'Đoài là niềm vui khi trao đổi. Chuyện vui làm người ta dễ hứa, nên đợi lúc yên rồi xác nhận điều đôi bên thực sự muốn làm.',
  'Hoán là tan điều ngưng đọng. Khi lòng người đã tản, hãy tìm một việc chung đủ thiết thực để mọi người có cớ trở về.',
  'Tiết là định chừng mực. Giới hạn đặt quá ngặt thường khó giữ, phép tốt là phép còn theo được cả ngày mình mệt.',
  'Trung Phu trọng lòng thành. Một lời nhận thiếu sót đúng lúc có thể khiến người khác tin mình hơn nhiều lời tự biện.',
  'Tiểu Quá đặt tâm vào việc nhỏ. Chỗ sai một con số hay một giờ hẹn cũng có thể làm lỡ việc, nên soát lại trước khi đi.',
  'Ký Tế là việc đã qua sông. Đến bờ vẫn còn người và hành lý cần kiểm lại. Khâu bàn giao lúc này quan trọng ngang lúc khởi sự.',
  'Vị Tế là còn một quãng chưa qua. Gần đến nơi thường sinh vội, hãy định rõ dấu hiệu nào mới đủ để gọi là xong.',
];

const dayMasters = [
  'Giáp Mộc có tượng cây lớn. Nên tìm chỗ bén rễ cho vững trước khi tính đến chuyện vươn cao. Học một nghề cho đến nơi là một cách vun lấy cái gốc ấy.',
  'Ất Mộc như cành mềm. Cành biết nương chiều gió mà vẫn tìm ánh sáng. Trong việc chung, có thể đổi cách thưa gửi mà vẫn giữ điều mình theo đuổi.',
  'Bính Hỏa ví với mặt trời. Việc được đem ra ánh sáng thì nhiều người cùng thấy đường làm. Điều nên lưu ý là để người ít nói cũng kịp góp lời.',
  'Đinh Hỏa như ngọn đèn trong nhà. Giữ được ánh sáng qua đêm cần có người chăm dầu. Một thú học lâu bền cũng nhờ giờ giấc mình dành riêng cho nó.',
  'Mậu Thổ có tượng núi. Có người đứng vững thì người khác có chỗ dựa. Khi nhận phần làm chỗ dựa, nên nói rõ sức mình tới đâu.',
  'Kỷ Thổ như đất vườn. Cùng một thửa mà mỗi giống cây cần một lối chăm. Việc dẫn dắt người khác cũng cần thuận theo sở trường từng người.',
  'Canh Kim có tượng kim loại chờ rèn. Sức cứng chỉ thành đồ dùng khi biết mình cần dùng vào việc gì. Trước lúc quyết đoán, nên định rõ điều cần bảo vệ.',
  'Tân Kim ví với vật quý cần mài giũa. Nhìn ra một sai biệt nhỏ là cái tài, biết lúc nào công phu đã đủ lại là một bước khó hơn.',
  'Nhâm Thủy có tượng sông dài. Đi xa cần biết những dòng nào cùng đổ về một hướng. Chọn người cùng chí trước khi mở thêm công việc.',
  'Quý Thủy như mưa thấm đất. Có điều phải bền bỉ làm từng chút mới thấy kết quả. Nên ghi lại từng bước để lúc nản còn thấy đường đã đi.',
];
export function pillarReading(pillars, can, chi) {
  const [year, month, day, hour] = pillars;
  const season = ['xuân', 'hạ', 'thu', 'đông'][Math.floor(((month.branch + 10) % 12) / 3)];
  const element = (i) => elements[Math.floor(i / 2)];
  const other = [
    ['năm', year],
    ['tháng', month],
    ['giờ', hour],
  ];
  const relation = ['đồng hành với', 'sinh', 'khắc', 'bị khắc bởi', 'được sinh bởi'];
  return [
    'Ngày ' +
      can[day.stem] +
      ' ' +
      chi[day.branch] +
      ', lấy ' +
      can[day.stem] +
      ' làm Nhật chủ. ' +
      dayMasters[day.stem],
    'Sinh vào tháng ' +
      can[month.stem] +
      ' ' +
      chi[month.branch] +
      ' theo tiết khí, thuộc mùa ' +
      season +
      '. Xét riêng những thiên can lộ ra trên bốn trụ, ta lấy ' +
      element(day.stem) +
      ' của Nhật chủ làm gốc.',
    ...other.map(([label, x]) => {
      const diff = elementDistance(day.stem, x.stem);
      return (
        'Can ' +
        label +
        ' là ' +
        can[x.stem] +
        '. ' +
        element(day.stem) +
        ' của Nhật chủ ' +
        relation[diff] +
        ' ' +
        element(x.stem) +
        ' của trụ ' +
        label +
        '. ' +
        [
          'Có thể liên tưởng đến người đồng hành, cùng sức mà cũng cùng cần một phần việc xứng đáng.',
          'Đây là chiều mình đem sức ra làm nên một việc, nên tính cả công nuôi việc ấy đến cùng.',
          'Đây là chiều mình cần đứng ra quản lĩnh. Nhận thêm phần trông coi cũng là nhận thêm trách nhiệm.',
          'Có thể mượn hình ảnh này để xét kỷ luật, bổn phận và khuôn phép từ bên ngoài.',
          'Đây là chiều tiếp nhận sự nuôi dưỡng. Nên nhớ đến người đã dạy mình, sách đã học và phương tiện đang có.',
        ][diff]
      );
    }),
    'Những điều vừa bàn mới xét các can lộ ra. Muốn hiểu sâu thêm, hãy nhìn vào can tàng trong từng chi và lệnh tháng bên dưới.',
  ];
}
