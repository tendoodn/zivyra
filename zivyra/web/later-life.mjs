// The order follows the fourteen principal references used by focus().
// These are editorial examples, never claims about the reader's household.
const endings = [
  'Nếu mọi người vẫn đợi bạn gật đầu mới dám làm, có lẽ đã đến lúc thử vắng mặt trong một việc nhỏ. Cứ để người nhận việc chọn giờ, mời người và đổi kế hoạch nếu cần. Lúc trở về, nghe họ kể đã xoay xở ra sao cũng là một cách gần gũi.',
  'Một nếp nhà bạn mất nhiều năm gìn giữ có thể khiến người trẻ ngại trở về đúng dịp họ đang gặp khó. Có những lúc chỉ cần dọn thêm một chỗ ngồi, để chuyện đúng sai sang buổi khác. Người ta thường nhớ rất lâu lần mình được đón vào nhà khi chưa biết mở lời.',
  'Nếu vẫn quen nói gì cũng được để mọi người vui, hãy thử chọn một món mình thích cho lần gặp tới. Được nghe bạn nói thật điều mình muốn là cơ hội để người thân biết cách chăm bạn. Niềm vui lúc về già có cả phần mình chịu nhận.',
  'Tính được tiền ăn, tiền nhà và phần dành phòng khi đau yếu là một điều đáng quý. Nhưng nếu đã thu xếp đủ mà vẫn tiếc từng khoản cho mình, hãy dành riêng một phần vừa sức cho điều từng hẹn mãi. Một chuyến thăm bạn cũ còn cần cả lúc hai người đủ khỏe để đi.',
  'Người quen có mặt mỗi khi ai đó cần dễ thấy ngày dài ra khi những lời nhờ thưa dần. Nếu bạn cũng thấy vậy, thử gọi một người chỉ để kể chuyện vừa gặp ngoài phố. Tình thân vẫn có thể lớn lên trong những ngày chẳng ai cần ai giải quyết hộ việc gì.',
  'Nếu vẫn thích sắp xếp trước mọi việc, hãy viết riêng những điều cần làm đúng và những điều người khác được phép đổi. Số điện thoại cần gọi khi có chuyện gấp thuộc phần đầu. Cách tổ chức một bữa gặp mặt có thể để người đứng bếp tự chọn.',
  'Trong những thứ đã gìn giữ nhiều năm, có món người khác chỉ biết quý sau khi nghe bạn kể vì sao nó ở lại trong nhà. Hãy kể lúc bạn còn muốn kể. Nếu người nghe chỉ muốn giữ tấm ảnh của món ấy, câu chuyện vẫn có người mang theo.',
  'Nếu sống một mình và vẫn thích căn nhà yên tĩnh, bạn có thể giữ sự riêng tư ấy mà vẫn cho một người tin cậy biết lúc nào nên ghé. Một cuộc gọi ngắn vào giờ quen giúp cả hai nhận ra khi có điều khác ngày thường.',
  'Lúc lịch làm việc đã thưa, thử trở lại một sở thích từng bỏ dở vì thiếu bạn cùng chơi. Có thể buổi đầu bạn chỉ ngồi xem. Đến khi có người nhớ tên và dành sẵn cho bạn một chỗ, nơi ấy đã thành một phần đáng mong của tuần tới.',
  'Có lời mình đã giải thích rất nhiều lần mà người kia vẫn cứ buồn. Nếu còn dịp ngồi lại, hãy kể điều bạn tiếc trong cách mình nói hôm ấy, rồi để họ kể phần họ nhớ. Có khi hai người mất nhiều năm để hiểu mình đã đau ở hai chỗ khác nhau.',
  'Nếu lâu nay bạn vẫn là người đứng giữa mỗi lần có bất hòa, sẽ có lúc nên để đôi bên tự gọi cho nhau. Bạn vẫn có thể cùng ăn một bữa với từng người mà không mang lời từ nhà này sang nhà khác. Sự bình yên của bạn cũng đáng được giữ.',
  'Có thể người trẻ vẫn tìm đến bạn khi vấp váp, nhưng lần này họ chỉ cần một người chịu nghe. Hãy kể một lần chính bạn từng chọn sai và đã sửa thế nào. Chừa lại khoảng lặng cuối câu để người nghe tự nghĩ đến đường về của họ.',
  'Nếu một ngày việc từng tự làm trở nên quá sức, bạn vẫn có thể chọn người giúp và chọn phần mình muốn giữ. Nhờ người chở đến chợ, chẳng hạn, vẫn cho bạn niềm vui tự tay lựa từng món. Giữ được tiếng nói trong việc nhỏ cũng là giữ được lòng tự trọng.',
  'Sau một lần đổi chỗ ở hoặc thôi việc đã quen, đừng vội lấp kín lịch mới. Hãy mang theo một nếp cũ mà bạn thực lòng yêu, như buổi đi bộ lúc hàng quán vừa mở cửa. Có một điều quen thuộc để trở về sẽ khiến những điều mới bớt làm mình ngần ngại.',
];
export function laterLife(ref) {
  return endings[ref - 1] ?? '';
}

// A separate illustration when several people share the same topic and age band.
// Rows follow ids, columns distinguish childhood, youth, midlife and later life.
const occasions = [
  [
    'Một lựa chọn chỉ thật sự là của em nếu người lớn chấp nhận cả lúc em chọn khác ý mình',
    'Đôi khi người ta theo một hướng chỉ vì đã trót kể với quá nhiều người rằng mình sẽ theo',
    'Một ngày bận có thể kín toàn những việc bạn nhận giúp mà chẳng có việc nào do mình chọn',
    'Khi thôi giữ một vai trò quen thuộc, điều khó nhất đôi lúc là tự chọn cách dùng buổi sáng đầu tuần',
    'Một việc làm chậm bằng tay mình vẫn có thể đem lại nhiều niềm vui hơn nhờ người khác làm xong thật nhanh',
  ],
  [
    'Có những lời dặn em nhớ rất kỹ mà vẫn chưa hiểu vì sao người lớn lại lo',
    'Một kế hoạch có cả đường lui thường giúp người nhà bớt lo hơn lời cam đoan mọi chuyện sẽ ổn',
    'Nếu có người lớn cần được chăm nom, một buổi cố định mỗi tuần giúp cả hai bên chủ động hơn',
    'Có những chuyện về cha mẹ chỉ khi đã đi qua tuổi của họ mình mới hiểu thêm được một phần',
    'Kể tên từng người trong một bức ảnh cũ là cách giữ lại những mối thân tình dễ bị quên',
  ],
  [
    'Có khi em chỉ muốn được ngồi cạnh một người quen cho tới lúc đủ bình tĩnh để kể chuyện',
    'Một tình bạn bền có thể bắt đầu từ lần bạn nhớ hỏi lại chuyện người kia từng kể dở',
    'Bữa cơm đông người thường thiếu tiếng nói của người phải liên tục đứng lên dọn món',
    'Một buổi gặp đều hằng tháng giúp người ở một mình có dịp chia sẻ cả những chuyện nhỏ',
    'Đôi khi điều đáng mong nhất trong ngày là vài phút ngồi ngoài hiên với người cùng xóm',
  ],
  [
    'Biết chỗ cất món đồ yêu thích giúp em bớt phải đợi người lớn mỗi lần muốn chơi',
    'Chỗ ở đầu tiên cần hợp cả vào ngày mưa khi đường đi làm mất nhiều thời gian hơn',
    'Khi tính chuyện sửa nhà, lời kể của người phải đi lại nhiều nhất trong nhà rất đáng nghe',
    'Lúc trong nhà thưa người, một căn phòng ít dùng vẫn lấy đi vài giờ quét dọn mỗi tuần',
    'Một lối đi sáng và thoáng vào ban đêm có thể đáng giá hơn việc sắm thêm đồ mới',
  ],
  [
    'Em có thể hiểu bài mà vẫn lúng túng vì chưa từng tự làm từ đầu đến cuối',
    'Lần đầu nhận một việc có hạn giao thường cho thấy rõ nhất phần nào mình còn cần người chỉ dẫn',
    'Nhận lời phụ trách một nhóm cũng có nghĩa là dành thời gian giải quyết chỗ người khác mắc kẹt',
    'Nếu đang bớt việc, bạn có thể giữ lại phần cần đến con mắt đã quen nghề',
    'Người học nghề đôi khi chỉ cần nghe vì sao ngày trước bạn đã dừng tay đúng lúc',
  ],
  [
    'Một người bạn biết đợi đến lượt em nói có thể giúp em mạnh dạn hơn trong nhóm',
    'Điều đáng để ý khi cùng làm là cách mỗi người báo tin lúc biết mình sắp trễ hẹn',
    'Một mối quen biết dễ nhạt đi nếu lần nào gặp nhau cũng có người phải nhờ giúp',
    'Người bạn từng gặp hằng ngày có thể đã đổi giờ sinh hoạt từ khi hai bên thôi làm chung',
    'Chọn chỗ gặp gần trạm xe đôi khi quyết định một người bạn cũ có đến được hay không',
  ],
  [
    'Một người đón em ngay ở cửa có thể khiến ngày đầu ở chỗ mới bớt xa lạ',
    'Ở thử vài ngày thường sẽ cho thấy những bất tiện mà một chuyến ghé cuối tuần dễ bỏ sót',
    'Một chuyến đi đột xuất có thể làm thay đổi cả lịch của người ở lại',
    'Khi tính ở lâu nơi mới, nên biết trước mình sẽ nhờ ai vào hôm trái gió trở trời',
    'Đổi điểm hẹn về gần nhà có khi giúp bạn gặp được người mình nhớ sớm hơn',
  ],
  [
    'Sau một ngày ồn ào, em có thể cần nghỉ yên một lát mới nghe được lời hướng dẫn',
    'Một giờ ngủ bị cắt đi mỗi tối thường khó lấy lại chỉ bằng buổi sáng chủ nhật',
    'Có những tuần bữa ăn bị đẩy lùi liên tục vì ai cũng nghĩ việc họ nhờ chỉ mất vài phút',
    'Người đứng ra chăm nom cũng cần biết trước hôm nào có người đến thay',
    'Một cuộc gặp vào lúc tỉnh táo giúp bạn nghe trọn câu chuyện mà không phải cố ngồi quá lâu',
  ],
  [
    'Một lần phải tự chọn giữa hai món vừa thích giúp em hiểu số tiền trong tay có hạn',
    'Tiền công còn chờ thanh toán khó giúp bạn lo khoản phải trả ngay trong tuần',
    'Góp cùng một số tiền có thể khiến người thu nhập thấp hơn chẳng còn khoản dự phòng',
    'Nếu thu nhập sắp đổi, cần nhìn cả khoảng đợi từ lần nhận cuối tới kỳ tiền mới',
    'Tự biết số tiền còn lại sau một lần nhờ mua hộ giúp bạn giữ quyền quyết định lần sau',
  ],
  [
    'Chỉ cho bạn một trò vừa biết cũng là dịp em học kiên nhẫn chờ người khác làm thử',
    'Người mới thường giấu chỗ chưa hiểu nếu lần nào hỏi cũng được làm hộ ngay',
    'Có khi điều người trẻ cần là được nghe bạn kể cả lần mình đã chọn sai',
    'Một lời hứa giúp không có hạn cuối đôi khi khiến người nhận chậm thu xếp việc riêng',
    'Chuyện một lần bạn từng vụng về có thể giúp người trẻ mạnh dạn thử lại sau khi sai',
  ],
  [
    'Nhìn người lớn xin lỗi nhau giúp em hiểu bất đồng vẫn có thể đi cùng sự thương yêu',
    'Điều đáng nhớ sau lần lỡ hẹn là người nào đã chủ động tìm một dịp khác',
    'Nếu đang có người đồng hành, những tối chỉ kịp nhắc nhau việc ngày mai rất dễ nối dài',
    'Khi hai người có nhiều giờ ở gần nhau hơn, ai cũng có thể cần một khoảng riêng',
    'Nếu còn một người để chuyện trò mỗi ngày, một lời cảm ơn nhỏ cũng đáng nói ngay lúc ấy',
  ],
  [
    'Một lần được đổi lượt giúp em hiểu chia việc trong nhà còn tùy lúc mỗi người đang bận',
    'Ở chung với người thân dễ nảy sinh tủi thân khi người góp công không biết phần mình có được tính',
    'Người đưa người thân đi khám có thể mất cả ngày công dù không phải ứng tiền',
    'Anh chị em ở xa vẫn có thể gọi xác nhận lịch hẹn để người ở gần bớt chạy đi hỏi',
    'Một món đồ từ căn nhà cũ có thể gợi cho mỗi người một câu chuyện hoàn toàn khác',
  ],
];
export function occasion(place, age) {
  return occasions[place][age < 18 ? 0 : age < 31 ? 1 : age < 60 ? 2 : age < 72 ? 3 : 4];
}
