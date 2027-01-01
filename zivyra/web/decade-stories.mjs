// One situation per life stage and domain. Shared years are printed together.
import { period } from '../src/interpretation.mjs';
import { overlay } from './method.mjs';
import { ids, action } from './essays.mjs';
import { byAge } from './life-stages.mjs';

const chapters = [
  [
    'Đứa trẻ chưa quen lựa chọn thường nhìn nét mặt người lớn trước khi trả lời. Hãy cho em chọn một trong hai việc đều được chấp nhận, rồi giữ đúng lời dù em chọn khác ý mình. Dần dần em mới dám nói điều mình thực sự thích.',
    'Khi bị điểm thấp, điều trẻ ngại kể đôi khi là đã giấu bài kiểm tra mấy hôm. Khen em đã đem bài ra trước rồi mới bàn chỗ sai giúp em hiểu rằng nói thật vẫn còn đường để sửa.',
    'Một đứa trẻ nhớ rất kỹ lần người lớn giữ lời với mình. Nếu lỡ buổi đi chơi, hãy hẹn lại đúng một ngày và tự nhớ lấy. Trẻ có thể thôi nhắc vì sợ bị mắng, dù trong lòng vẫn đợi.',
    'Chỗ học ngay lối đi khiến trẻ phải bắt đầu lại mỗi lần có người ghé hỏi. Một cái hộp có thể cất nguyên bài đang làm và một khoảng yên tĩnh sau bữa cơm đôi khi quý hơn bàn học mới.',
    'Chọn một việc có kết quả nhìn thấy được, như gieo hạt và chăm đến khi ra lá. Đứa trẻ quen được khen vì làm nhanh sẽ học thêm rằng có những việc chỉ tiến triển khi mình trở lại chăm chút từng ngày.',
    'Khi các bạn chia đội, trẻ có thể nhận phần khó chỉ vì muốn được chơi cùng. Người lớn nên giúp em tập nói mình biết làm phần nào, phần nào cần một bạn làm chung. Tình bạn cần có chỗ cho cả lời từ chối.',
    'Ngày đầu đến lớp mới, nhớ được tên một người và biết tìm thầy cô ở đâu đã là một bước tiến. Trẻ ít nói có khi phải qua vài buổi cùng bạn làm một việc nhỏ mới thấy đủ thân để trò chuyện.',
    'Một em bé hay cáu vào cuối buổi học có thể đã trải qua cả ngày quá dày. Dành cho em một quãng ăn nhẹ và chơi tự do trước khi học thêm sẽ giúp gia đình quan sát rõ hơn lúc nào em thấy dễ chịu.',
    'Đưa trẻ một khoản nhỏ để mua đủ đồ cho một bữa sáng. Nếu em chọn món đắt nhất trước rồi thiếu phần khác, hãy để em tự đổi món trong giới hạn đã có. Bài học về tiền bắt đầu từ lần phải chọn ấy.',
    'Khi chỉ bài cho một bạn nhỏ hơn, trẻ thường muốn làm mẫu hết cho nhanh. Bảo em dừng sau bước đầu và đợi bạn làm tiếp. Giây phút em chịu chờ cũng là lúc em bắt đầu hiểu người đang học.',
    'Ở tuổi này, điều trẻ học về yêu thương đến từ cách người lớn đối xử sau khi giận nhau. Thấy người lớn nhận mình đã nặng lời và trở lại trò chuyện giúp em bớt nghĩ rằng mỗi lần cãi nhau là một lần mất nhau.',
    'Trẻ lớn trong nhà dễ bị nhắc nhường em ngay cả khi món đồ thuộc về mình. Hãy để mỗi đứa có một vài thứ được quyền giữ riêng. Khi biết đồ của mình sẽ được trả lại, trẻ thường dễ chia sẻ hơn.',
  ],
  [
    'Có người biết mình không thích ngành đang học từ rất sớm, nhưng mãi đến ngày đi thực tập mới dám thừa nhận. Trước khi bỏ hẳn, hãy thử đúng công việc của người mới vào nghề ở một nơi khác. Cần phân biệt chán nghề với chán cách được dạy.',
    'Một khoản học phí cha mẹ dành dụm dễ khiến người trẻ nghĩ mình phải theo nghề ấy cả đời. Hãy kể rõ phần kiến thức vẫn dùng được, phần muốn học lại và số tiền có thể tự trang trải. Càng cụ thể, cha mẹ càng dễ yên lòng.',
    'Nhìn bạn bè lần lượt có việc đôi khi khiến mình nhận bừa một chỗ chỉ để có tin báo về nhà. Nên giữ bên mình một người đủ gần để biết mình đã cố gắng đến đâu, kể cả trong những tháng chưa có gì để khoe.',
    'Lần đầu thuê phòng, khoản mất nhiều nhất có thể là tiền cọc. Hãy đi một vòng cùng chủ nhà, ghi lại chỗ hỏng sẵn và thống nhất ngày báo trước khi dọn. Một cuộc nói chuyện ngắn lúc nhận chìa khóa có thể tránh nhiều khó xử khi trả phòng.',
    'Ở công việc đầu tiên, người chịu xem lại từng lỗi nhỏ đáng quý hơn một lời hứa sớm tăng lương còn chưa có ngày. Sau vài tháng, hãy giữ lại hai sản phẩm cũ và mới để thấy tay nghề của mình tiến ở đâu.',
    'Có nhóm bạn chỉ thân khi cùng tiêu tiền. Thử rủ nhau làm một việc ít tốn kém vào cuối tuần. Người vẫn vui vẻ dành thời gian cho mình trong lúc túi tiền eo hẹp thường là người đáng giữ liên lạc sau ngày ra trường.',
    'Lần đầu đi làm xa, nên để dành đủ tiền cho một chuyến về và vài ngày tìm chỗ ở khác. Có khoản ấy, người trẻ dễ nói ra điều bất hợp lý ở nơi mới hơn vì biết mình còn lựa chọn.',
    'Tuổi trẻ dễ tưởng thức bù cuối tuần sẽ trả hết những đêm ngủ muộn. Nếu giờ học và giờ làm thêm liên tục chồng lên nhau, hãy tính cả quãng đi về trước khi đăng ký ca tiếp theo. Một buổi trống có thể giữ cả tuần khỏi rối.',
    'Tháng lương đầu thường đã có nhiều dự định trước ngày nhận. Hãy dành trước tiền ăn ở đến kỳ lương sau. Món quà đầu tiên tặng cha mẹ có thể nhỏ, điều khiến họ yên tâm lâu hơn là thấy con tự lo được qua tháng.',
    'Có lúc người mới vào nghề đã phải kèm người vào sau. Chỗ vừa học còn nhớ rất rõ là chỗ dễ chỉ nhất. Ghi lại một lỗi mình từng mắc, cách phát hiện và cách sửa sẽ giúp cả hai bớt lệ thuộc vào người hướng dẫn.',
    'Một tình cảm mới chớm có thể làm người trẻ đổi cả nguyện vọng học hành. Hãy giữ hai dự tính riêng trên giấy trước khi ghép thành một. Điều cả hai muốn cùng làm nên còn có ý nghĩa ngay cả khi thời gian gặp nhau ít đi.',
    'Anh chị em đi làm trước thường bị xem là đã dư dả. Khi được nhờ đóng học phí cho em, người mới đi làm có thể nhận một khoản cố định vài tháng, thay vì hứa lo đến cuối khóa trong lúc chính mình còn thử việc.',
  ],
  [
    'Tự lập đôi khi đến muộn hơn lúc đã kiếm ra tiền. Dấu hiệu rõ nhất là khi mình dám thay đổi một dự tính từng kể với rất nhiều người. Ngượng một thời gian thường dễ chịu hơn cố sống nhiều năm với một lựa chọn đã thấy sai.',
    'Cha mẹ quen được con gọi về xin ý kiến có thể thấy hụt hẫng khi chỉ nhận tin sau cùng. Hãy mời họ kể kinh nghiệm từng trải qua, rồi tự chịu trách nhiệm về lựa chọn của mình. Hai thế hệ có thể gần nhau dù cách sống khác nhau.',
    'Sau vài năm mải gây dựng, có người nhận ra điện thoại chỉ còn toàn việc cần giải quyết. Một buổi gặp người bạn cũ biết mình từ lúc chưa có chức danh dễ giúp mình nhớ lại điều từng muốn làm chỉ vì thấy vui.',
    'Lúc cân nhắc mua nhà lần đầu, thử sống vài tháng với số tiền còn lại sau khoản trả góp dự kiến. Nếu cứ phải rút lại phần đã để riêng mỗi khi xe hỏng hoặc người nhà có việc, mức trả ấy đang quá sát sức.',
    'Khi khách bắt đầu tìm đến vì tên mình, cần phân biệt phần họ quý ở tay nghề cá nhân với phần do cả nơi làm việc hỗ trợ. Tự ra làm riêng còn phải lo tìm khách mới, thu tiền và xử lý những hôm mình vắng mặt.',
    'Bạn thân góp vốn thường dễ đồng lòng khi mua món đầu tiên, khó nhất là lúc một người cần rút sớm. Ghi rõ cách tính phần công chưa nhận tiền trước ngày mở cửa sẽ bảo vệ cả tình bạn lẫn kế sinh nhai.',
    'Chuyển thành phố có thể đem lại lương cao hơn nhưng cũng làm mất mạng lưới người quen vẫn giúp khi cần. Hãy tính thử một ngày phải sửa xe, nhận hàng và về đón trẻ cùng lúc. Chi phí thay thế những giúp đỡ ấy cũng là tiền sinh hoạt.',
    'Khi mới có người phụ thuộc, một ngày nghỉ thường biến thành ngày chạy việc nhà. Nên giữ một khoảng ngắn trong tuần mà người đang chăm sóc được rời nhà thật sự và có người khác biết phải làm gì nếu có việc.',
    'Thu nhập tăng lần đầu dễ kéo theo nhiều khoản trả đều hằng tháng. Nên nhìn lại khoản nào có thể dừng ngay nếu công việc thay đổi. Sự thoải mái về tiền còn nằm ở việc mình có thể giảm chi nhanh đến đâu.',
    'Người mới làm cha mẹ dễ có cảm giác ai cũng biết chăm trẻ tốt hơn mình. Với những lời khuyên trái nhau, hãy ghi lại điều đã thử và phản ứng thực tế của trẻ. Những việc liên quan sức khỏe cần trao đổi với người có chuyên môn.',
    'Hai người cùng tiết kiệm nhưng một người muốn mua nhà, người kia lại muốn nghỉ một năm để học. Nếu không nói rõ mục đích, cùng một số tiền có thể bị hứa cho hai tương lai. Hãy dành một buổi đặt cả hai dự tính cạnh nhau.',
    'Khi một người con về sống chung với cha mẹ, cả nhà nên thống nhất khoản nào là tiền sinh hoạt, khoản nào là đóng góp sửa nhà. Sự rõ ràng từ đầu giúp anh chị em ở xa hiểu phần người ở gần đang gánh.',
  ],
  [
    'Được nhiều người hỏi ý dễ khiến mình quên mất điều từng muốn tự học. Giữ lại một việc mình còn vụng và để người khác chỉ dẫn. Ở vị trí người học, bạn có thể nhận ra vì sao cấp dưới từng ngại nói mình chưa hiểu.',
    'Khi cha mẹ bắt đầu cần giúp việc giấy tờ, hãy ngồi bên cạnh để họ tự đọc, tự chọn và ký khi thật rõ. Làm hộ mọi thứ một lần có thể nhanh hơn, nhưng lần sau họ sẽ lại phải chờ đúng ngày bạn rảnh.',
    'Có người giữ lệ về quê rất đều, đến nơi lại mải lo cỗ bàn đến mức chẳng kịp ngồi cạnh người mình muốn thăm. Đôi lúc về sớm một buổi, đi chợ cùng nhau, lại để lại nhiều kỷ niệm hơn cả ngày đông họ hàng.',
    'Căn nhà hợp khi chỉ có hai người dễ trở nên chật khi thêm con hoặc đón người lớn về ở. Trước khi xây thêm, thử đổi công dụng một phòng ít dùng. Chỗ cần nhất đôi khi chỉ là một góc đóng được cửa khi có người làm ca đêm.',
    'Khi cả nhóm chỉ chờ một người duyệt, người được tin nhất cũng là người khó nghỉ nhất. Hãy chọn một việc ít rủi ro, giao cả quyền quyết và cho người nhận biết giới hạn chi phí. Quan sát kết quả sau hai lần họ tự xử lý.',
    'Có đồng nghiệp vẫn âm thầm sửa lỗi cho mình mà đến buổi tổng kết chẳng ai nhắc tên. Hãy kể cụ thể phần họ đã cứu được khi có mặt người giao việc. Một lời ghi nhận đúng lúc có thể giữ người giỏi ở lại lâu hơn lời cảm ơn riêng.',
    'Những chuyến đi công tác rải rác dễ chiếm cả tháng mà mình không để ý. Đánh dấu thêm buổi trước lúc đi và sáng sau hôm về. Khi nhìn đủ quãng bị xáo trộn, bạn sẽ biết chuyến nào thật sự đáng có mặt.',
    'Người thường đứng ra xử lý chuyện gấp trong nhà khó tắt điện thoại ngay cả lúc nghỉ. Cả nhà nên biết một số liên lạc thứ hai và chỗ để giấy tờ cần dùng. Có người thay được mình mới dễ nghỉ trọn một buổi.',
    'Ở giai đoạn vừa lo học phí vừa lo cho cha mẹ, tiền thưởng dễ được tính trước cho nhiều khoản. Hãy dành những khoản chắc chắn phải đóng cho nguồn thu đều. Phần thưởng khi thực nhận mới dùng để rút ngắn một nghĩa vụ đã có.',
    'Trẻ bắt đầu muốn tự đi lại thường đòi quyền trước khi biết xử trí lúc lạc đường. Cùng con đi qua tuyến xe một lần rồi để con dẫn đường về. Tự lập sẽ an toàn hơn khi trẻ biết cả cách tìm người giúp.',
    'Lúc lịch làm việc và lịch học của con kín tuần, hai người dễ chỉ còn nói với nhau như đang giao ca. Hãy thử dành một quãng đi bộ chỉ để kể chuyện mình đã nghĩ gì trong ngày. Có điều rất khó nói khi tay vẫn đang làm việc.',
    'Đôi khi người có thu nhập khá bị mặc nhiên giao mọi khoản lớn trong nhà. Người ấy cũng có thể cần anh chị em chia việc hỏi giá, trông coi và kiểm tra sau khi sửa. Góp công có ý nghĩa nhất khi người góp nhận làm đến cùng.',
  ],
  [
    'Qua nhiều lần được nhờ giải quyết việc khó, có thể bạn đã quen thấy mình có ích chỉ khi thật bận. Hãy thử vắng mặt một lần trong việc người khác đã quen tay. Cảm giác khó chịu lúc đầu thường qua đi khi thấy họ làm được.',
    'Có những lời dặn ngày trước đến tuổi này mình mới hiểu, cũng có điều càng lớn càng thấy không hợp. Bạn có thể giữ thói quen dành dụm của cha mẹ mà vẫn cho phép mình dùng một phần tiền để nghỉ ngơi cùng người thân.',
    'Một hiềm khích từ ngày chia việc họ đôi khi kéo dài chỉ vì không ai muốn xuống nước trước mặt đông người. Một cuộc gặp riêng để trả lại một món đồ hoặc nói lời cảm ơn còn thiếu có thể mở đầu cho việc đi lại bình thường.',
    'Những đồ đạc giữ vì tiếc có thể chiếm hết chỗ cho một sinh hoạt mới. Hãy thử dọn riêng một ngăn, ghi tên người muốn nhận và để người ấy tự chọn. Đừng mặc nhiên nghĩ con cháu cần giữ mọi thứ mình từng quý.',
    'Sau nhiều năm làm một nghề, phần đáng giá nhất có thể nằm ở khả năng nhìn ra việc nào nên từ chối. Kể cho người kế tiếp một lần mình đã nhận nhầm khách, dấu hiệu đã bỏ qua và cái giá phải trả. Bài học ấy hiếm khi có trong sổ tay.',
    'Khi người quen xin giới thiệu con vào nơi làm việc, nên mô tả rõ yêu cầu và để người trẻ tự nộp hồ sơ. Giúp họ chuẩn bị tốt cho buổi gặp là điều mình làm được mà vẫn giữ sự công bằng với người khác.',
    'Có chuyến đi bấy lâu vẫn hoãn vì cứ chờ cả nhà rảnh cùng lúc. Nếu điều mong nhất là về thăm một người cao tuổi, một chuyến ngắn của riêng mình có khi đúng lúc hơn chuyến đi đông đủ phải chờ thêm một năm.',
    'Nhịp sinh hoạt từng chịu được lúc trẻ có thể không còn phù hợp. Thử ghi lại hôm nào phải bỏ bữa, hôm nào về quá muộn và việc nào thường gây ra chuyện ấy. Thay đổi đúng một khâu có thể giúp giữ sức lâu hơn.',
    'Khi con đã lớn cần vốn làm ăn, hãy tính riêng khoản mình còn cần để sống những năm ít làm việc hơn. Nếu mất cả số định giúp mà phải nhờ lại chính người con ấy, cả hai thế hệ đều đang chịu cùng một rủi ro.',
    'Chứng kiến con chọn nghề khác mình có thể khiến bao năm gây dựng bỗng thành hụt hẫng. Hãy phân biệt mong con có đường sống với mong con nối nghề. Có khi cách tốt hơn để giữ nghề là truyền cho một học trò thực lòng muốn học.',
    'Khi con bớt cần cha mẹ đưa đón, hai người mới nhận ra đã lâu không hẹn nhau đi đâu. Hãy bắt đầu bằng một việc cả hai còn tò mò, dù chỉ là thử một quán ăn ở khu phố từng sống thuở mới quen.',
    'Cha mẹ già đi khiến anh chị em phải gặp lại nhau trong những quyết định khó. Nên dành một lần họp mặt khi chưa có việc gấp để nghe nguyện vọng của cha mẹ. Lúc cần quyết nhanh, mọi người sẽ có điều thật để dựa vào.',
  ],
  [
    'Có một khoảng trống dễ xuất hiện khi người khác bắt đầu tự quyết mà ít hỏi mình. Hãy dùng khoảng ấy thử trở lại một sở thích từng bỏ dở. Khi có việc của riêng mình, ta cũng dễ để người thân tự giải quyết phần của họ.',
    'Ảnh cũ thường chỉ có một người còn nhớ tên những người đứng phía sau. Một buổi ngồi cùng cha mẹ ghi vài dòng sau ảnh có thể giữ lại cho con cháu cả một nhánh chuyện nhà mà giấy khai sinh không kể được.',
    'Người vẫn đứng ra lo giỗ họ có quyền đổi cách tổ chức khi đã mệt. Bàn trước một mâm cơm gọn và chia cho mỗi nhà đem một món. Những người đến sau vẫn biết mình thuộc về đâu mà không ai phải nghỉ làm mấy ngày.',
    'Có căn nhà nhiều tầng từng là niềm hãnh diện, dần dần lại chỉ còn tầng dưới được dùng hằng ngày. Hãy sắp nơi ngủ, nơi tắm và chỗ nấu ăn theo đường đi ngắn nhất. Việc sửa nhỏ này có thể làm đời sống dễ chịu ngay.',
    'Ngày bàn giao thường đến nhanh hơn lúc mình thấy sẵn sàng. Hãy để người kế nhiệm chủ trì một buổi có khách khó, còn mình ngồi nghe. Phần họ chưa biết xử lý sau buổi ấy mới là điều cần truyền thêm trước khi rời việc.',
    'Khi sắp rời một tập thể, thử rủ người mình quý gặp ở ngoài nơi làm việc. Có mối quan hệ bền vì cùng sở thích, có mối chỉ bền khi cùng trách nhiệm. Nhận ra sự khác nhau ấy giúp mình bớt buồn khi những cuộc gọi thưa dần.',
    'Muốn về quê sống lâu dài, hãy thử ở qua mùa ít người về thăm. Chuyện mua đồ, tìm xe, gặp bạn và dùng dịch vụ hằng ngày trong tháng bình thường nói nhiều hơn khung cảnh rộn ràng của mấy ngày Tết.',
    'Nghỉ bớt việc đôi khi khiến cả ngày mất giờ giấc. Giữ một giờ thức dậy tương đối đều và một việc phải ra khỏi nhà vừa sức sẽ tạo lại nếp. Nếu cơ thể thay đổi rõ rệt, hãy nhờ người có chuyên môn đánh giá.',
    'Trước khi nguồn thu chính thay đổi, thử trả mọi khoản thường ngày bằng mức thu nhập dự tính sau này. Ghi riêng các khoản cả năm mới đến một lần. Chúng rất dễ bị bỏ quên khi chỉ nhìn vào một tháng vừa đủ.',
    'Khi nhận trông cháu, nên nói rõ buổi nào ông bà có hẹn riêng và trường hợp nào cần cha mẹ về sớm. Đứa trẻ được chăm tốt hơn khi người trông còn đủ sức, còn người lớn giữ được niềm vui gặp cháu.',
    'Một người nghỉ việc trước có thể mong được đi chơi nhiều hơn trong khi người kia vẫn bận. Nếu ngày nào cũng chờ nhau, cả hai dễ thấy có lỗi. Hãy giữ một buổi chắc chắn dành cho nhau và để những ngày khác mỗi người tự sắp xếp.',
    'Một anh chị em vừa trải qua thay đổi lớn đôi khi ngại mở lời vì sợ làm phiền. Lời mời đi ăn sáng đều đặn thường dễ nhận hơn lời hứa cứ cần gì thì gọi. Sự có mặt bình thường giúp họ khỏi phải kể lại chuyện buồn mỗi lần gặp.',
  ],
  [
    'Một ngày do mình tự sắp xếp cũng cần có điều để mong đợi. Chọn một việc có thể tiến từng ít một, như chăm một luống cây hay tập một bài hát. Cảm giác hôm nay làm được thêm một chút vẫn rất quý khi đã thôi đi làm.',
    'Có những điều người đi trước từng làm khiến mình buồn mà mãi sau này mới hiểu hoàn cảnh của họ. Hiểu thêm không buộc mình phải coi nhẹ nỗi buồn cũ. Điều có thể chủ động là đừng truyền lại cách ứng xử ấy cho con cháu.',
    'Khi muốn làm một việc có ích cho xóm, hãy bắt đầu từ điều mình còn sức làm đều đặn. Một người biết giờ nào trẻ tan học để mở cửa thư viện nhỏ có thể giúp cả khu phố nhiều hơn một lời nhận việc quá sức.',
    'Ở gần con cháu thuận tiện, nhưng cũng cần có một chỗ để tiếp bạn và cất đồ theo ý mình. Hãy thỏa thuận từ khi mới chuyển đến về chuyện gõ cửa phòng, giờ ăn và người giữ chìa khóa dự phòng.',
    'Có người gọi nhờ giải quyết một chuyện của nơi làm cũ. Thay vì quay lại đứng ra làm hết, hãy chỉ người đang phụ trách cách tìm tài liệu và người cần gặp. Kinh nghiệm của mình vẫn có ích mà quyền quyết thuộc về người đang làm.',
    'Bạn bè có thể thưa đi vì mỗi người một sức đi lại. Đổi cuộc hẹn từ buổi tối sang buổi sáng, chọn nơi ít bậc thang và gần trạm xe có thể giúp một người lâu nay hay từ chối lại đến được.',
    'Một chuyến về thăm quê cũ dễ khơi cả niềm vui lẫn cảm giác xa lạ khi đường sá đổi thay. Hãy dành thời gian tìm một người còn nhớ chuyện xưa. Đôi lúc điều mình muốn trở lại nhất là một cuộc trò chuyện còn dang dở.',
    'Giữ quyền tự đi lại còn phụ thuộc vào những việc nhỏ như đủ ánh sáng ở lối ra và biết gọi ai khi cần. Hãy cùng người nhà đi thử đoạn đường vẫn hay đi vào đúng giờ thường ra ngoài, rồi sửa chỗ gây bất tiện.',
    'Khi khoản thu đã đều nhưng ít thay đổi, việc đứng tên mua trả góp hộ người thân có thể kéo dài nhiều năm. Hãy đọc cả phần trách nhiệm nếu người sử dụng ngừng trả. Nên nhờ người độc lập xem kỹ trước khi đặt bút.',
    'Con đã tự nuôi gia đình có khi gọi điện chỉ để kể một ngày vất vả. Đợi con kể xong rồi mới xin phép góp ý. Có lần lời động viên rằng cha mẹ tin con tự lo được lại là điều con mong nghe nhất.',
    'Sau nhiều năm sống cùng, mỗi người vẫn có thể cần một khoảng riêng khác nhau. Một người thích có khách, người kia cần yên tĩnh. Hẹn trước ngày đón bạn giúp căn nhà vẫn vui mà người muốn nghỉ không phải lánh đi bất ngờ.',
    'Những chuyện cũ trong nhà có thể được hai anh em nhớ theo hai cách. Cứ để cả hai cùng kể và ghi lại tên người kể. Con cháu nhờ thế được biết ông bà từng hiện ra khác nhau trong mắt mỗi người con.',
  ],
  [
    'Được tự chọn mặc gì, ăn lúc nào hay đi đâu là những phần nhỏ của quyền làm chủ cuộc sống. Nếu người thân muốn giúp, hãy nói rõ việc nào cần họ làm hộ và việc nào mình vẫn muốn chậm rãi tự làm.',
    'Khi kể chuyện về cha mẹ mình, một chi tiết như tiếng rao họ quen nghe mỗi sáng có thể làm người đã khuất trở nên gần gũi với cháu nhỏ. Một câu chuyện cụ thể thường ở lại lâu hơn lời dặn chung rằng phải nhớ nguồn.',
    'Có người nhẹ lòng khi được trở về nơi cũ, người khác lại muốn ở gần người đang sống bên mình. Những dịp tưởng nhớ có thể đổi nơi, đổi ngày cho vừa sức. Điều cần giữ là có lúc nhắc đến nhau bằng sự tử tế.',
    'Nếu thường phải nhờ người lấy hộ vật dụng, hãy thử đặt chúng trong tầm tay ở chỗ vẫn ngồi. Trước khi con cháu dọn lại cả phòng, nên chỉ cho họ món nào thường dùng vào ban đêm và món nào cần giữ đúng chỗ.',
    'Một đời làm nghề có thể để lại nhiều mẹo nhỏ mà người sau tìm trong sách không thấy. Chọn một thao tác quen, làm thật chậm để người trẻ quay lại và giải thích lý do từng bước. Việc truyền nghề có thể bắt đầu ngay tại nhà.',
    'Khi việc thăm nhau đã khó, hẹn cùng nghe một chương trình rồi gọi điện bàn đôi câu sẽ tạo thêm chuyện mới. Tình bạn lâu năm vẫn cần niềm vui của hôm nay, ngoài những kỷ niệm cả hai đã thuộc lòng.',
    'Muốn đến dự một ngày vui ở xa, hãy để người đi cùng biết trước lúc nào mình muốn về. Có phương án về sớm giúp người lớn tuổi yên tâm nhận lời mà không ngại cả nhà phải bỏ dở cuộc vui.',
    'Nhiều người cùng chăm dễ nhắc lại một việc mà bỏ quên việc khác. Có thể ghi những thay đổi cần trao đổi với bác sĩ vào cùng một cuốn sổ. Người được chăm nên được nghe và tham gia mọi quyết định liên quan đến mình.',
    'Những khoản đóng tự động hằng tháng dễ bị quên khi đổi số điện thoại hoặc đổi chỗ ở. Nhờ một người tin cậy cùng rà lại tên dịch vụ, ngày thu và nơi liên hệ. Mật khẩu và mã xác nhận vẫn cần giữ riêng.',
    'Cháu lớn dần ít ghé nhà có khi vì đang tập sống tự lập. Một lời mời cùng nấu món cháu thích vào ngày cháu tự chọn giúp hai bên gặp nhau với tâm thế thoải mái hơn việc nhắc đã bao lâu cháu chưa về.',
    'Khi sức đi lại khác nhau, hai người có thể giữ thói quen cũ bằng một cách nhẹ hơn. Quãng đường từng đi hết mỗi sáng nay chỉ cần đi đến ghế đá gần nhà, ngồi một lát rồi cùng về khi cả hai còn thấy vui.',
    'Có một người anh hoặc chị vẫn gọi đúng cái tên thời bé là điều rất riêng. Nếu lâu rồi chỉ nghe tin qua con cháu, hãy nhờ nối một cuộc gọi trực tiếp. Đôi câu chuyện vụn có thể giúp cả hai thấy mình gần nhà hơn.',
  ],
  [
    'Khi cần người đỡ nhiều việc, mình vẫn có quyền nói hôm nay muốn gặp ai và muốn nghỉ lúc nào. Một cách đơn giản là thống nhất với người nhà một dấu hiệu khi đã mệt để có thể khép cuộc trò chuyện mà không ngại khách.',
    'Có khi người lớn tuổi muốn kể đi kể lại một kỷ niệm về cha mẹ. Người nghe thử để ý chi tiết nào lần này mới xuất hiện. Đằng sau một câu chuyện quen thuộc có thể là niềm mong nhớ mà người kể chưa từng gọi thành tên.',
    'Trong những ngày ít ra ngoài, một lần nghe giọng quen từ nơi cũ có thể làm căn phòng bớt vắng. Cả nhà nên để người lớn chọn câu chuyện muốn nghe, kể cả chuyện rất nhỏ như cây ngoài sân năm nay đã ra quả hay chưa.',
    'Trước khi thay đổi chỗ ở vì tiện chăm sóc, hãy giữ lại vài vật quen thuộc cạnh giường và một hướng nhìn ra ngoài. Nơi mới thường dễ chịu hơn khi người ở đó vẫn nhận ra nếp sinh hoạt của chính mình.',
    'Người từng gắn bó cả đời với một công việc có thể vẫn vui khi được hỏi ý về một chi tiết nhỏ. Hãy mang đến một sản phẩm đã làm xong để cùng xem. Được thấy nghề tiếp tục đổi mới cũng là một cách còn dự phần.',
    'Cuộc thăm ngắn của một người quen đôi khi dễ chịu hơn cả đoàn đông đến cùng lúc. Hỏi trước giờ thuận tiện và để khách biết lúc nên ra về sẽ giúp chủ nhà còn sức tận hưởng niềm vui sau cuộc gặp.',
    'Nếu không tiện đi xa, người thân có thể đưa một phần ngày hội về nhà bằng vài tấm hình có lời kể, một món ăn hay cuộc gọi từ nơi đang sum họp. Quan trọng là để người ở nhà cũng được lên tiếng đáp lời.',
    'Khi cần nhiều người giúp, hãy để một người ghi lại những điều chính người được chăm cho là dễ chịu hoặc bất tiện. Đừng chỉ trao đổi với nhau ngoài cửa. Những thay đổi liên quan đến sức khỏe cần có hướng dẫn chuyên môn.',
    'Việc chi tiêu hộ nên có một nơi ghi rõ khoản đã nhận, khoản đã dùng và phần còn lại để người có tiền có thể xem khi muốn. Sự minh bạch giúp cả người được nhờ lẫn người nhờ giữ được lòng tin.',
    'Có món đồ người lớn muốn trao tận tay vì còn một câu chuyện cần kể cùng nó. Hãy dành thời gian nghe vì sao món ấy được giữ lâu như vậy. Người nhận sẽ biết điều gì đáng gìn giữ ngay cả khi đồ vật đã cũ.',
    'Sự gắn bó lâu ngày có thể nằm trong một thói quen rất riêng, như cách pha trà hay giờ mở cửa đón nắng. Khi phải nhờ thêm người chăm sóc, hãy kể cho họ nghe những thói quen ấy để sự gần gũi còn được tiếp nối.',
    'Người cùng thế hệ có thể ở xa hoặc không còn đủ sức đi lại. Một bức thư đọc thành tiếng, vài lời nhắn được ghi âm hay một tấm ảnh có tên từng người có thể đưa câu chuyện gia đình trở lại bên nhau.',
  ],
];

// Read across a row by age. In group books keep the dates of each member,
// then tell the illustration once, even when everyone has the same focus.
const areas = [
  'quyền tự quyết',
  'cách sống với cha mẹ',
  'niềm vui trong gia đình',
  'nơi ăn chốn ở',
  'việc học nghề và làm việc',
  'tình bạn và cách hợp tác',
  'những thay đổi khi ra ngoài',
  'giờ giấc và sức khỏe',
  'cách dùng tiền',
  'việc dìu dắt người nhỏ tuổi',
  'sự gắn bó giữa hai người',
  'quan hệ giữa anh chị em',
];
const child = [
  'lựa chọn của em',
  'lời dặn của cha mẹ',
  'niềm vui trong nhà',
  'góc học tập',
  'việc học',
  'bạn cùng lớp',
  'chỗ chơi mới',
  'giờ ăn ngủ',
  'tiền tiêu vặt',
  'việc giúp bạn nhỏ',
  'cách người lớn bày tỏ tình cảm',
  'tình cảm anh em',
];
const gains = [
  'được tự chọn một việc hợp sức',
  'có dịp gần gũi cha mẹ',
  'tìm lại một niềm vui từng bỏ quên',
  'thu xếp được một chỗ ở thuận tiện',
  'tiến bộ nhờ làm đến nơi đến chốn',
  'tìm được người cùng chia việc',
  'biết thêm một cách sống ở nơi khác',
  'có thêm thời giờ để hồi sức',
  'giữ được một khoản cho lúc cần',
  'thấy người mình chỉ dẫn tự làm được',
  'được người bên cạnh san sẻ',
  'nhận được sự giúp đỡ của anh chị em',
];
const risks = [
  'nhận lời khi chưa biết mình kham được bao nhiêu',
  'đoán trước ý cha mẹ rồi ngại nói thật',
  'nghĩ mãi về một chuyện đã qua',
  'xáo trộn chỗ ở khi chưa thật cần',
  'mải làm vừa ý người giao việc',
  'ngại từ chối vì sợ mất lòng bạn',
  'chưa quen nơi mới đã nhận quá nhiều việc',
  'cắt bớt thời gian nghỉ',
  'dùng đến khoản đã dành cho việc khác',
  'làm hộ cả phần người sau cần tự học',
  'chờ người mình thương tự hiểu',
  'so phần mình đóng góp với anh chị em',
];
const skill = [
  'nói rõ lựa chọn của mình',
  'bàn bạc với người lớn',
  'giữ hòa khí trong nhà',
  'sắp xếp sinh hoạt chung',
  'trình bày kết quả đã làm',
  'kết nối những người chưa quen',
  'tự tìm đường ở nơi mới',
  'giữ một nếp sinh hoạt đều',
  'tính trước những khoản cần chi',
  'truyền lại điều đã học',
  'lắng nghe điều người thân còn ngại nói',
  'chia việc công bằng cho người nhà',
];
function snapshot(c, a, p, n) {
  const [g, q, k, r] = overlay(c, a.stem).map((x) => ids.indexOf(c.palaces[x.branch].id));
  const place = ids.indexOf(p.id);
  const subject = (a.age < 16 ? child : areas)[place];
  const task = byAge(p, a.age, action(c, p));
  const y = a.year + ' · ' + a.age + ' tuổi mụ';
  const yearFocus = y + ' · ' + subject + '. ';
  if (a.age < 16)
    return (
      yearFocus +
      [
        'Người lớn có thể để em thử ' + task + '. Điều cần giúp thêm là ' + skill[q] + '.',
        'Lúc em tập ' + task + ', hãy để em có dịp ' + skill[k] + '.',
        'Em có thể tiến bộ khi biết ' + skill[k] + '. Việc vừa sức để tập lúc này là ' + task + '.',
        'Một cách giúp trẻ tự tin là để em ' + task + '. Cũng nên để em tập ' + skill[q] + '.',
      ][place % 4]
    );
  const point = [
    'Lúc bắt đầu, nên thử ' + task + '.',
    'Điều có thể bắt tay vào làm là ' + task + '.',
    'Muốn đi đường dài, nên tập ' + task + '.',
    'Khi có nhiều việc cùng đến, hãy ưu tiên ' + task + '.',
    'Phần đáng dành công sức hơn cả là ' + task + '.',
    'Hãy dành lại thời gian để ' + task + '.',
    'Điều bạn có thể chủ động thu xếp là ' + task + '.',
    'Tùy sức mình, bạn vẫn có thể ' + task + '.',
    'Sự chủ động lúc này có thể đơn giản là ' + task + '.',
    'Điều nên giữ trong tầm tay là ' + task + '.',
    'Bạn sẽ đỡ bị động hơn nếu biết ' + task + '.',
    'Trong việc này, nên bắt đầu bằng cách ' + task + '.',
    'Một điều có thể thử ngay là ' + task + '.',
    'Hãy chú ý hơn đến việc ' + task + '.',
    'Sẽ dễ thu xếp hơn nếu bạn ' + task + '.',
    'Việc cần kiên nhẫn nhất là ' + task + '.',
    'Điều thiết thực lúc này là ' + task + '.',
  ][(a.age + 2 * n + c.yearBranch) % 17];
  const advice = [
    'Cơ hội nằm ở chỗ ' + gains[g] + '. Điều đáng tránh là ' + risks[r] + '.',
    'Bạn dễ được tin cậy nhờ biết ' + skill[k] + '. Đừng vì vậy mà ' + risks[r] + '.',
    'Nếu chủ động ' + skill[q] + ', bạn dễ ' + gains[g] + '.',
    'Khi thấy mình bắt đầu ' + risks[r] + ', nên dành sức cho việc ' + skill[q] + ' trước.',
    'Điểm đáng quý là khả năng ' + skill[k] + '. Mặt thuận khác là bạn ' + gains[g] + '.',
    'Dễ có lúc bạn ' + risks[r] + '. Việc có thể tự quyết lúc này là ' + skill[q] + '.',
    'Một chuyển biến đáng mong là ' + gains[g] + '. Hãy bắt đầu từ việc ' + skill[k] + '.',
    'Nên thử ' + skill[q] + ' trong phạm vi nhỏ. Chỗ dễ quá tay là ' + risks[r] + '.',
    'Người khác có thể nhận ra ở bạn khả năng ' + skill[k] + '. Đây cũng là dịp để ' + skill[q] + '.',
    'Bạn dễ ' + gains[g] + ', nhưng vẫn cần đề phòng việc ' + risks[r] + '.',
  ];
  const detail = advice[(a.age + n * 3 + c.yearBranch) % 10];
  return yearFocus + (a.age % 2 ? point + ' ' + detail : detail + ' ' + point);
}
export function decadeExamples(charts, labels, decades, n) {
  const examples = new Map();
  charts.forEach((c, j) => {
    const first = decades[j][n].decade[0];
    for (let a = first; a < first + 10; a++) {
      const year = period(c, a),
        p = c.palaces[year.minor],
        k = ids.indexOf(p.id);
      if (!examples.has(k)) examples.set(k, []);
      examples.get(k).push((charts.length > 1 ? labels[j] + ' · ' : '') + snapshot(c, year, p, n));
    }
  });
  return [...examples].flatMap(([k, people]) => [...people, chapters[n][k]]);
}
