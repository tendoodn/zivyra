import { names } from '../src/vn-tables.mjs';
import { vn } from './labels.mjs';

// Columns correspond to Tuần, Triệt and their overlap. No change to natal grades.
export const pairScenes = {
  '1,7': [
    'Có khi đã giữ được việc chung từ lâu mà tiếng nói còn nhẹ. Sự tín nhiệm thường đến sau vài lần phân chia quyền lợi công bằng.',
    'Người đứng tên chịu trách nhiệm có thể chưa được quyền dùng nguồn lực. Cần làm rõ ai được quyết khoản chi đầu tiên.',
    'Khi đổi người cầm quyền, nên kiểm lại những gì đang giữ hộ trước. Lòng tin sẽ trở lại qua từng lần bàn giao minh bạch.',
  ],
  '1,9': [
    'Sức thu hút có trước uy tín. Qua lúc hết hào hứng mới thấy ai còn muốn cùng mình làm việc khó.',
    'Một lời mời đứng đầu dễ mất sức hấp dẫn khi phải gánh cả những cam kết do người khác đã hứa.',
    'Bớt những cuộc gặp chỉ để giữ thể diện sẽ giúp mình nhận dần ra ai thật lòng góp sức khi có việc.',
  ],
  '1,11': [
    'Được mọi người tìm đến phân xử chưa có nghĩa là họ đã sẵn lòng nghe theo. Hãy để mỗi bên nói hết phần mình.',
    'Nếu vừa làm người đứng giữa vừa phải ra quyết định cuối, cần nói rõ lúc nào mình thôi đại diện cho một phía.',
    'Sau khi phân lại quyền hạn, nên để những người từng bất đồng cùng thử một việc nhỏ trước khi giao việc lớn.',
  ],
  '1,13': [
    'Ý đã quyết mà người cùng đi chưa kịp chuẩn bị. Biết đợi đúng người cũng là một phần của tài chỉ huy.',
    'Khi buộc phải dừng một kế hoạch do mình khởi xướng, nhận trách nhiệm sớm giúp người dưới quyền dám báo tin khó nghe.',
    'Sau một quyết định thay người, cần chừa thời gian để người mới nắm việc trước khi đòi họ tự chịu trách nhiệm.',
  ],
  '1,14': [
    'Muốn sửa một nếp cũ phải hiểu vì sao người trước từng giữ nó. Phần hữu ích thường chỉ lộ ra khi bắt tay thay đổi.',
    'Quyền thay đổi cách làm đi kèm trách nhiệm giữ cho việc thường ngày khỏi gián đoạn.',
    'Nếu phải dựng lại từ đầu, hãy giữ một đầu mối đủ tin cậy để người cũ và người mới cùng tìm đến trong lúc chuyển giao.',
  ],
  '2,7': [
    'Nếp giữ gìn tài sản chung cần thời gian để thành thói quen. Ghi rõ từng lần nhận và trả giúp tránh cảnh gần nhau mà vẫn ngại hỏi.',
    'Khi nguyên tắc giữ của bị phá lệ một lần, cần bàn lại ai có quyền cho mượn hoặc dùng chung.',
    'Việc đã giao nhầm người nên thu xếp lại sớm. Uy tín của người giữ việc phải được gây dựng bằng sổ sách có thể đối chiếu.',
  ],
  '2,9': [
    'Tình cảm dễ đi trước thỏa thuận. Đợi qua lúc ban đầu mới rõ điều đôi bên thực sự sẵn lòng giữ.',
    'Một mối quen thân có thể khiến mình khó từ chối điều trái nguyên tắc. Nên định giới hạn trước khi nhận lời.',
    'Khi cần lùi lại khỏi một quan hệ quá gần, hãy nói rõ phần cam kết còn giữ để đôi bên có thời gian điều chỉnh.',
  ],
  '2,11': [
    'Giữ đúng lẽ mà vẫn để người kia nói được điều khó nói thường cần hơn một lần gặp.',
    'Nếu một bên nhờ thiên vị, người đứng giữa nên công khai căn cứ phân xử trước khi nhận việc.',
    'Có khi phải đổi người hòa giải ngay, nhưng muốn hai bên tin cách xử mới thì phải cho họ cùng kiểm lại từng điều đã thống nhất.',
  ],
  '2,13': [
    'Nóng lòng giữ kỷ cương dễ khiến mình kết luận trước khi nghe đủ sự tình. Chậm một bước để xác minh sẽ tránh xử oan.',
    'Lúc phải dứt khoát, nên tách lỗi cần chặn ngay khỏi phần trách nhiệm còn phải làm rõ.',
    'Sau khi ngăn một việc vượt giới hạn, cần dành một dịp riêng cho người mắc lỗi giải thích và sửa lại.',
  ],
  '2,14': [
    'Điều bất hợp lý trong nếp cũ có thể đã rõ, còn cách thay thế công bằng cho mọi người thì cần thử thêm.',
    'Bỏ một lệ cũ mà chưa định ai xử lý phần việc còn dở rất dễ sinh tranh cãi.',
    'Khi sửa quy định, nên nói rõ việc đã hứa trước ngày đổi sẽ được giải quyết ra sao. Đó là chỗ người ta nhìn vào để tin lệ mới.',
  ],
  '3,8': [
    'Có người chăm chút rất nhiều mà ít nói mình cần gì. Đến lúc họ vắng mặt mới thấy bao việc nhỏ vẫn được lo mỗi ngày.',
    'Một thay đổi trong nếp nhà có thể làm mất khoảng yên tĩnh vốn giúp hai bên dễ gần nhau.',
    'Khi phải chia lại việc nhà, đừng quên phần nhớ lịch và nhắc việc. Chính phần khó thấy ấy thường mất lâu nhất mới bàn giao xong.',
  ],
  '3,10': [
    'Vì muốn giữ hòa khí mà câu trả lời cứ để ngỏ. Sự im lặng kéo dài dễ bị người kia hiểu thành đã đồng ý.',
    'Một câu nói lỡ lời có thể làm cuộc bàn bạc dừng lại. Nên nhắc lại đúng điều cần quyết thay vì phân bua về giọng nói.',
    'Sau lúc ngừng tranh cãi, cần hẹn ngày trở lại vấn đề. Nếu chỉ làm lành mà bỏ ngỏ điều đã hứa, nỗi ấm ức dễ còn nguyên.',
  ],
  '3,12': [
    'Sự nâng đỡ kín đáo có khi chỉ được hiểu sau này, khi người được dìu dắt đã tự vượt qua một việc khó.',
    'Một lần không thể giúp như thường lệ là dịp xem người được chăm đã tự lo được những phần nào.',
    'Khi bớt làm thay, hãy để người kia thử sức trong một việc có thể sửa sai và vẫn biết cần tìm ai lúc lúng túng.',
  ],
  '4,7': [
    'Thu được và giữ được là hai chặng. Phải qua một kỳ chi tiêu đầy đủ mới biết phần nào thực sự còn dư.',
    'Nếu khoản thu chính bị ngắt, cần tách phần phải giữ hộ hoặc trả đúng hạn khỏi khoản mình được phép dùng.',
    'Sau khi chỉnh lại cách quản tiền, hãy đợi vài kỳ thu chi ổn định rồi mới tính phần có thể dành cho việc lâu dài.',
  ],
  '4,9': [
    'Một cơ hội kiếm thêm thường cho thấy doanh thu trước khi lộ hết chi phí. Nên tính cả công giữ khách sau lần đầu.',
    'Khi điều kiện hợp tác đổi giữa chừng, cần xem lại phần tiền đã bỏ ra và quyền rút khỏi việc chung.',
    'Sau một đợt thử không như ý, nên tách khách mua vì quen biết khỏi người thực sự quay lại rồi mới tính chuyện mở rộng.',
  ],
  '4,11': [
    'Công đứng ra thu xếp thường ít được tính thành tiền. Nên ghi lại cả những giờ giải quyết việc phát sinh cho hai bên.',
    'Người giữ tiền chung cần quyền từ chối khoản chi thiếu căn cứ, kể cả khi người đề nghị là chỗ thân tình.',
    'Nếu phải thay người quản quỹ, từng khoản đã ứng cần được xác nhận trước khi hai bên có thể yên tâm tiếp tục góp chung.',
  ],
  '4,13': [
    'Tính quyết đoán dễ đi trước khả năng thu hồi vốn. Mốc đáng chờ là ngày tiền thực về.',
    'Lúc phải cắt giảm, cần nhận diện khoản nào nếu bỏ hôm nay sẽ làm đứt nguồn thu ngày mai.',
    'Sau khi dừng phần việc đang hao sức, nên tính lại bằng chi phí thực tế của một chu kỳ nhỏ trước khi nhận thêm ràng buộc.',
  ],
  '4,14': [
    'Lợi ích của cách làm mới thường hiện muộn hơn chi phí thay đổi. Nên tính cả quãng hai cách phải chạy song song.',
    'Khi thay công cụ hoặc cách làm, phải tính đến những ngày chưa thể làm ra sản phẩm như cũ.',
    'Việc cũ có thể ngừng ngay mà nguồn thu mới chưa đến. Phần dự phòng cần đủ cho quãng học lại và sửa sai.',
  ],
  '5,8': [
    'Phần đứng ra giao tiếp dễ được thấy trước phần lặng lẽ chuẩn bị. Khi ghi nhận công sức, cần nhớ cả hai.',
    'Nếu lịch bên ngoài đổi đột ngột, một người trong nhà có thể phải bỏ việc riêng để bù vào.',
    'Sau khi đổi vai trong nhà, nên nhìn lại cả giờ nghỉ của người nhận thêm việc. Đó là dấu hiệu cách chia mới có bền hay không.',
  ],
  '5,10': [
    'Điều nói đúng chưa chắc được tin ngay. Một dẫn chứng mà người nghe tự kiểm lại được có sức nặng hơn việc nhắc lại nhiều lần.',
    'Khi lời giải thích trước đám đông bị hiểu sai, nên đính chính đúng điểm gây nhầm và nêu rõ căn cứ.',
    'Dừng một cuộc tranh luận công khai có thể làm dịu tình thế. Để lấy lại lòng tin, lời nói sau đó phải khớp với việc làm.',
  ],
  '5,12': [
    'Công dìu dắt thường chỉ rõ khi người được giúp đã đủ sức tự đứng ra gánh việc.',
    'Đứng ra bảo vệ một người có khi phải bắt đầu bằng việc để chính họ nói điều đã xảy ra.',
    'Sau khi can thiệp để người yếu thế được lên tiếng, cần lui dần để họ có thể tự bảo vệ quyền lợi của mình.',
  ],
  '6,8': [
    'Suy nghĩ kỹ giúp thấy những bất tiện người khác dễ bỏ qua, nhưng giữ kế hoạch trong lòng quá lâu khiến người cùng sống khó góp ý.',
    'Khi dự tính riêng bị đảo lộn, nên hỏi lại nhu cầu thật của từng người trước khi vạch phương án khác.',
    'Một thay đổi chỗ ở có thể phải quyết gấp. Hãy để những khoản mua sắm lớn chờ đến lúc hiểu nếp sống tại nơi mới.',
  ],
  '6,10': [
    'Thấy nhiều khả năng rồi bàn đi bàn lại có thể làm chậm lần thử đầu tiên. Nên chọn điều còn nghi nhất để kiểm chứng.',
    'Khi một giả định bị bác bỏ, cần sửa đúng bước dựa vào giả định ấy thay vì làm lại toàn bộ.',
    'Sau khi gác phương án gây tranh cãi, hai bên nên thống nhất trước dấu hiệu nào sẽ khiến mình đổi ý khi thử lại.',
  ],
  '6,12': [
    'Một kế hoạch tốt cho người khác chỉ thành việc khi họ cũng hiểu lý do và muốn tự làm.',
    'Nếu lời khuyên không còn hợp hoàn cảnh, người hướng dẫn cần chủ động sửa cách chỉ dẫn.',
    'Khi phải thay kế hoạch chăm nom, hãy để người nhận chăm sóc thử nếp mới rồi góp ý trước khi xếp lịch cố định.',
  ],
};

export function gatePair(p) {
  if (!p.tuan && !p.triet) return '';
  const refs = p.stars
    .filter((s) => s.type === 'major')
    .map((s) => s.ref)
    .sort((a, b) => a - b);
  const row = pairScenes[refs.join(',')];
  if (!row) return '';
  const flag = p.tuan && p.triet ? 2 : p.triet ? 1 : 0;
  return (
    refs.map((r) => names[r]).join(' và ') +
    ' đồng cung tại ' +
    vn(p.id) +
    ', gặp ' +
    ['Tuần', 'Triệt', 'cả Tuần và Triệt'][flag] +
    '. ' +
    row[flag]
  );
}
