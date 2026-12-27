// Original Vietnamese editorial prompts, not excerpts or translations from Ouranic.
import { names, bacSiCycle, thaiTueCycle } from './vn-tables.mjs';
export const source = 'ZIVYRA · Gợi ý tự biên soạn để chiêm nghiệm · chờ thẩm định';
const meanings = {
  1: 'Tử Vi gợi vai trò điều phối. Khi cùng làm một việc, bạn thường nhận phần nào và trao quyền cho ai?',
  2: 'Liêm Trinh gợi ý thức về nguyên tắc. Có giới hạn nào bạn cần nói rõ hơn?',
  3: 'Thiên Đồng gợi sự thích nghi. Bạn thấy dễ chịu nhất trong hoàn cảnh nào?',
  4: 'Vũ Khúc gợi tính thực tế và cách quản lý nguồn lực. Bạn dựa vào đâu để cân nhắc một khoản chi?',
  5: 'Thái Dương gợi sự chủ động và chia sẻ. Việc gì bạn sẵn lòng đứng ra đảm nhận?',
  6: 'Thiên Cơ gợi khả năng xoay xở. Khi kế hoạch đổi, điều gì giúp bạn chọn hướng mới?',
  7: 'Thiên Phủ gợi việc gìn giữ và tích lũy. Điều gì đáng dành công chăm chút lâu dài?',
  8: 'Thái Âm gợi khoảng riêng và sự chăm sóc. Bạn dành lúc nào cho mình?',
  9: 'Tham Lang gợi sự ham khám phá. Bạn muốn thử điều gì và sẽ đặt giới hạn nào?',
  10: 'Cự Môn gợi sức nặng của lời nói. Có điều gì bạn muốn hỏi lại trước khi kết luận?',
  11: 'Thiên Tướng gợi sự công bằng. Khi đứng giữa hai ý kiến, bạn lắng nghe mỗi bên thế nào?',
  12: 'Thiên Lương gợi sự dìu dắt. Bạn từng nhận được lời chỉ dẫn nào còn hữu ích đến hôm nay?',
  13: 'Thất Sát gợi tính quyết đoán. Trước một lựa chọn khó, bạn cần thêm thông tin gì?',
  14: 'Phá Quân gợi việc đổi mới. Thói quen nào bạn muốn thử thay đổi từng bước?',
  15: 'Thái Tuế gợi việc lên tiếng. Trong một cuộc họp, vấn đề nào bạn muốn được bàn cho rõ?',
  16: 'Thiếu Dương gợi một ý tưởng vừa lóe lên. Bạn có thể thử nó ở quy mô nào?',
  17: 'Tang Môn gợi khoảng lặng khi phải chia xa. Bạn muốn giữ lại kỷ niệm nào?',
  18: 'Thiếu Âm gợi sự quan tâm kín đáo. Ai đã âm thầm giúp bạn gần đây?',
  19: 'Quan Phù gợi chuyện phân xử. Bạn đã nghe đủ lời giải thích của các bên chưa?',
  20: 'Tử Phù gợi một việc còn vướng. Có lời hứa nhỏ nào bạn cần thu xếp cho trọn?',
  21: 'Tuế Phá gợi tiếng nói phản biện. Ý kiến trái chiều nào khiến bạn cân nhắc lại?',
  22: 'Long Đức gợi lòng rộng lượng. Khi nào bạn muốn dành cho ai đó thêm một cơ hội?',
  23: 'Bạch Hổ gợi sự cứng cỏi. Điều gì giúp bạn giữ bình tĩnh khi gặp sức ép?',
  24: 'Phúc Đức gợi việc tốt được tiếp nối. Bạn muốn duy trì nếp nào của gia đình?',
  25: 'Điếu Khách gợi cách dùng lời khi thăm hỏi. Người đối diện đang cần được nghe hay được lắng nghe?',
  26: 'Trực Phù gợi sự ngay thẳng. Bạn muốn nói điều khó nói nào một cách tôn trọng?',
  27: 'Lộc Tồn gợi cách giữ gìn những gì đang có.',
  28: 'Lực Sĩ gợi sức bền. Phần việc nào bạn có thể san sẻ để đi được đường dài?',
  29: 'Thanh Long gợi niềm vui khi việc tiến triển. Dấu hiệu nhỏ nào cho thấy bạn đã tiến bộ?',
  30: 'Tiểu Hao gợi những hao hụt lặt vặt. Mỗi ngày, việc nhỏ nào lấy nhiều thời gian nhất?',
  31: 'Tướng Quân gợi vai trò dẫn dắt. Khi nhận trách nhiệm, bạn cần làm rõ quyền hạn nào?',
  32: 'Tấu Thư gợi cách trình bày. Điều gì đáng viết xuống để người khác dễ theo dõi?',
  33: 'Phi Liêm gợi nhịp chuyển nhanh. Trước khi phản hồi một tin mới, bạn muốn kiểm tra điều gì?',
  34: 'Hỷ Thần gợi niềm vui chung. Bạn muốn chia sẻ một tin vui với ai đầu tiên?',
  35: 'Bệnh Phù gợi việc để ý nhịp sinh hoạt. Bạn muốn dành thêm thời gian nghỉ vào lúc nào?',
  36: 'Đại Hao gợi một khoản bỏ ra lớn. Bạn đã tính cả công sức và thời gian cần dành cho việc này chưa?',
  37: 'Phục Binh gợi điều chưa được nói ra. Bạn muốn hỏi lại giả định nào khi cùng làm việc?',
  38: 'Quan Phủ thuộc vòng Bác Sĩ, gợi thủ tục và trách nhiệm. Giấy tờ nào cần xem kỹ trước khi ký?',
  39: 'Tràng Sinh gợi một khởi đầu. Bạn sẽ làm gì để nuôi dưỡng thói quen mới trong tuần đầu?',
  40: 'Mộc Dục gợi việc làm mới mình. Bạn muốn thử thay đổi điều gì trong cách thể hiện bản thân?',
  41: 'Quan Đới gợi bước vào vai trò mới. Bạn cần chuẩn bị gì cho lần đầu đảm nhận công việc ấy?',
  42: 'Lâm Quan gợi lúc đem năng lực ra dùng. Bạn có thể thực hành kỹ năng vừa học ở đâu?',
  43: 'Đế Vượng gợi thời điểm sung sức. Bạn muốn dành phần năng lượng tốt nhất cho việc gì?',
  44: 'Suy gợi lúc cần giảm nhịp. Việc nào có thể giản lược mà vẫn giữ điều cốt yếu?',
  45: 'Bệnh trong vòng Tràng Sinh gợi khoảng nghỉ. Điều gì giúp bạn hồi sức sau một giai đoạn bận rộn?',
  46: 'Tử trong vòng Tràng Sinh gợi sự khép lại một giai đoạn. Bạn muốn hoàn tất việc gì để bước tiếp?',
  47: 'Mộ gợi sự cất giữ. Kinh nghiệm nào bạn muốn ghi lại cho lần sau?',
  48: 'Tuyệt gợi lúc dừng một lối cũ. Khi nào bạn biết mình cần thử cách khác?',
  49: 'Thai gợi một dự định đang hình thành. Phần nào còn cần thời gian trước khi chia sẻ?',
  50: 'Dưỡng gợi sự chăm chút đều đặn. Bạn có thể dành bao nhiêu thời gian mỗi tuần cho điều đang vun đắp?',
  51: 'Đà La gợi những trở ngại cần kiên nhẫn tháo gỡ.',
  52: 'Kình Dương gợi sự thẳng thắn và giới hạn khi tranh luận.',
  53: 'Địa Không gợi việc nhìn lại những kỳ vọng.',
  54: 'Địa Kiếp gợi sự dè dặt trước rủi ro.',
  55: 'Linh Tinh gợi cảm xúc còn giữ trong lòng.',
  56: 'Hỏa Tinh gợi nhịp phản ứng nhanh.',
  57: 'Văn Xương gợi việc học và ghi chép.',
  58: 'Văn Khúc gợi cách diễn đạt và cảm thụ.',
  59: 'Thiên Khôi gợi sự nâng đỡ từ người đi trước.',
  60: 'Thiên Việt gợi cơ hội nhận lời chỉ dẫn.',
  61: 'Tả Phù gợi sự hỗ trợ trong công việc chung.',
  62: 'Hữu Bật gợi sự tương trợ giữa những người đồng hành.',
  63: 'Long Trì gợi sự trang trọng. Bạn chăm chút điều gì khi đón một vị khách quý?',
  64: 'Phượng Các gợi óc thẩm mỹ. Chi tiết nào khiến một nơi quen thuộc trở nên dễ chịu hơn?',
  65: 'Tam Thai gợi những bước tiến có thứ tự. Việc trước mắt cần hoàn thành ở mức nào?',
  66: 'Bát Tọa gợi chỗ đứng vững vàng. Bạn đang dựa vào thói quen hay mối quan hệ nào?',
  67: 'Ân Quang gợi lòng biết ơn. Có lời cảm ơn nào bạn vẫn muốn gửi?',
  68: 'Thiên Quý gợi sự trân trọng người nâng đỡ mình. Bạn muốn tiếp nối sự giúp đỡ ấy ra sao?',
  69: 'Thiên Khốc gợi nhu cầu bộc lộ nỗi buồn. Với ai bạn có thể trò chuyện thật lòng?',
  70: 'Thiên Hư gợi cảm giác hụt hẫng. Điều gì trong kỳ vọng ban đầu cần được nhìn lại?',
  71: 'Thiên Đức gợi lòng nhân hậu. Một cử chỉ tử tế có thể làm dịu tình huống nào?',
  72: 'Nguyệt Đức gợi sự bao dung trong đời thường. Bạn có thể nhường nhau điều gì?',
  73: 'Thiên Hình gợi kỷ luật và ranh giới. Quy tắc nào giúp bạn làm việc cẩn trọng hơn?',
  74: 'Thiên Riêu gợi sức cuốn hút của cảm xúc. Bạn muốn dành bao lâu để hiểu rõ cảm giác ấy?',
  75: 'Thiên Y gợi việc chăm nom. Ai có thể hỗ trợ bạn duy trì nếp sinh hoạt phù hợp?',
  76: 'Quốc Ấn gợi sự ủy thác. Người giao việc kỳ vọng điều gì ở bạn?',
  77: 'Đường Phù gợi các bước chính thức. Bạn cần hoàn thành thủ tục nào để công việc tiến thêm?',
  78: 'Đào Hoa gợi nét duyên trong giao tiếp. Khi nào bạn thấy tự nhiên nhất giữa mọi người?',
  79: 'Hồng Loan gợi tình cảm và sự gắn kết. Bạn thường bày tỏ sự quý mến bằng cách nào?',
  80: 'Thiên Hỷ gợi niềm vui sum họp. Có dịp nào bạn muốn cùng người thân kỷ niệm?',
  81: 'Thiên Giải gợi cách tháo gỡ. Nếu tách vấn đề thành từng phần, bạn sẽ bắt đầu từ đâu?',
  82: 'Địa Giải gợi một thay đổi thiết thực. Sắp xếp lại điều gì quanh mình sẽ bớt bất tiện?',
  83: 'Giải Thần gợi việc hòa giải. Câu hỏi nào có thể mở lại một cuộc đối thoại?',
  84: 'Thai Phụ gợi người đứng sau hỗ trợ. Bạn muốn nhờ ai xem thử bản nháp đầu tiên?',
  85: 'Phong Cáo gợi sự ghi nhận công khai. Bạn muốn nhắc đến đóng góp của ai?',
  86: 'Thiên Tài gợi năng khiếu. Bạn học việc gì khá nhanh và muốn rèn thêm ra sao?',
  87: 'Thiên Thọ gợi sự bền lâu. Nếp sống nào bạn muốn giữ nhiều năm nữa?',
  88: 'Thiên Thương gợi sự nhạy cảm trước tổn thương. Bạn có thể hỏi thăm người khác thế nào cho tế nhị?',
  89: 'Thiên Sứ gợi bổn phận chăm sóc. Khi nhận việc giúp người khác, bạn muốn giữ giới hạn nào?',
  90: 'Thiên La gợi những mối ràng buộc. Cam kết nào cần được bàn lại?',
  91: 'Địa Võng gợi tình huống nhiều vướng mắc. Việc nào nằm trong tầm giải quyết của bạn hôm nay?',
  96: 'Cô Thần gợi khoảng riêng để tự quyết. Bạn cần suy nghĩ một mình về điều gì?',
  97: 'Quả Tú gợi cảm giác cách biệt. Bạn muốn nối lại liên lạc với ai?',
  98: 'Thiên Mã gợi sự dịch chuyển và thích ứng.',
  99: 'Phá Toái gợi những gián đoạn nhỏ. Bạn có thể sắp xếp một khoảng làm việc liền mạch ở đâu?',
  100: 'Thiên Quan gợi sự chỉ dẫn. Bạn muốn hỏi người có kinh nghiệm điều gì cụ thể?',
  101: 'Thiên Phúc gợi việc đón nhận lòng tốt. Lần gần nhất bạn được giúp đỡ là khi nào?',
  102: 'Lưu Hà gợi dòng cảm xúc và lời nói. Bạn cần dừng lại ở đâu để người kia có dịp trả lời?',
  103: 'Thiên Trù gợi sự chăm sóc qua bữa ăn. Bạn muốn ngồi ăn cùng ai khi có thời gian?',
  104: 'Kiếp Sát gợi sự thận trọng trước thay đổi bất ngờ. Bạn có phương án dự phòng nào?',
  105: 'Hoa Cái gợi sở thích nghệ thuật và suy tư. Bạn thường tìm cảm hứng ở đâu?',
  106: 'Văn Tinh gợi việc trau dồi chữ nghĩa. Ý nào bạn muốn diễn đạt rõ hơn?',
  107: 'Đẩu Quân gợi việc nhìn lại nhịp tháng. Bạn muốn dành thời điểm nào để rà soát kế hoạch?',
  108: 'Thiên Không gợi việc buông một hình dung cũ. Điều gì bạn sẵn lòng xem xét lại?',
  109: 'Bác Sĩ gợi tinh thần học hỏi. Bạn muốn tìm hiểu kỹ hơn điều gì trước khi hướng dẫn người khác?',
};

export const topics = {
  命宫: 'Cách bạn nhìn mình và chọn điều ưu tiên',
  父母: 'Những điều học từ cha mẹ hoặc người nuôi dưỡng',
  福德: 'Điều giúp bạn thấy an lòng và gắn bó với gia đình',
  田宅: 'Không gian sống và cảm giác thuộc về',
  官禄: 'Công việc và trách nhiệm bạn muốn nhận',
  仆役: 'Sự tin cậy giữa bạn bè và cộng sự',
  迁移: 'Cách bạn thích nghi khi ra khỏi môi trường quen thuộc',
  疾厄: 'Thói quen nghỉ ngơi và chăm sóc bản thân',
  财帛: 'Cách bạn cân đối nguồn lực',
  子女: 'Việc nuôi dưỡng và chia sẻ với thế hệ sau',
  夫妻: 'Sự lắng nghe trong quan hệ đôi lứa',
  兄弟: 'Mối liên hệ với anh chị em và người thân cùng thế hệ',
};
export const changes = {
  禄: 'điều được bồi đắp',
  权: 'quyền quyết định và trách nhiệm',
  科: 'việc học và sự ghi nhận',
  忌: 'điều còn vướng mắc',
};

const markers = { 92: '科', 93: '权', 94: '禄', 95: '忌' };
export function meaning(ref) {
  if (Object.hasOwn(markers, ref))
    return names[ref] + ' gợi ' + changes[markers[ref]] + '. Đây là dấu hóa đi cùng sao trên bàn số.';
  return Object.hasOwn(meanings, ref) ? meanings[ref] : null;
}
function fold(text) {
  return text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('đ', 'd')
    .replace(/\s+/g, ' ');
}
const dictionary = names.slice(1).map((name, index) => {
  const ref = index + 1;
  return {
    ref,
    name,
    key: fold(name),
    kind: ref <= 14 ? 'Chính tinh' : Object.hasOwn(markers, ref) ? 'Tứ hóa' : 'Phụ tinh',
  };
});
const alias = new Map([
  ['bác sỹ', 'bác sĩ'],
  ['bac sy', 'bac si'],
  ['hỉ thần', 'hỷ thần'],
  ['hi than', 'hy than'],
]);
export function lookup(query = '', kind = '') {
  const normalized = query.normalize('NFC').toLowerCase().trim().replace(/\s+/g, ' ');
  const typed = alias.get(normalized) ?? normalized;
  const key = fold(typed);
  const matches = (entry) =>
    typed === key ? entry.key.includes(key) : entry.name.toLowerCase().includes(typed);
  if (kind === 'Vòng Bác Sĩ' || kind === 'Vòng Thái Tuế') {
    const cycle = kind === 'Vòng Thái Tuế' ? thaiTueCycle : bacSiCycle;
    return (cycle === bacSiCycle ? [27, ...cycle] : cycle)
      .map((id) => dictionary[id - 1])
      .filter((entry) => matches(entry) || (entry.ref === 20 && typed === 'tử phủ'))
      .map((entry) => ({
        ref: entry.ref,
        name: entry.name,
        kind: entry.ref === 27 ? 'Sao định vị' : kind + ' · ' + (cycle.indexOf(entry.ref) + 1) + '/12',
        text:
          meaning(entry.ref) +
          (entry.ref === 20 ? ' Nguồn horoscope ghi “Tử Phủ” ở vị trí thứ sáu của vòng.' : ''),
      }));
  }
  if (kind === 'Xung chiếu' || kind === 'Đồng cung' || kind === 'Tam hợp' || kind === 'Giáp cung')
    return combinations.filter((entry) => entry.kind === kind && matches(entry));
  return dictionary
    .filter((entry) => (!kind || kind === entry.kind) && matches(entry))
    .map(({ ref, name, kind }) => ({ ref, name, kind, text: meaning(ref) }));
}

// Structural matches in the pinned Python boards. Prompts are ZIVYRA's own,
// not predictions or assertions of a traditional named configuration.
const same = (a, b, question) => [a, b, names[a] + ' và ' + names[b] + ' đồng cung. ' + question];
export const pairs = [
  same(27, 109, 'Có kỹ năng nào giúp bạn gìn giữ và sử dụng tốt hơn những gì mình đang có?'),
  same(1, 9, 'Khi dẫn dắt một nhóm, bạn dành chỗ cho ý tưởng mới bằng cách nào?'),
  same(1, 11, 'Bạn có thể mời ai cùng cân nhắc trước một quyết định ảnh hưởng đến cả nhóm?'),
  same(1, 13, 'Việc nào cần bạn quyết định ngay và việc nào nên hỏi thêm ý kiến?'),
  same(1, 14, 'Nếu đổi cách làm, bạn sẽ giải thích mục đích cho những người cùng làm ra sao?'),
  same(2, 7, 'Quy tắc nào giúp bạn giữ gìn những gì đã tích lũy?'),
  same(2, 9, 'Khi thử điều mới, bạn muốn đặt giới hạn nào từ đầu?'),
  same(2, 11, 'Bạn sẽ vận dụng một nguyên tắc chung thế nào khi hoàn cảnh mỗi người khác nhau?'),
  same(2, 13, 'Trước khi từ chối một đề nghị, bạn muốn làm rõ điều gì?'),
  same(2, 14, 'Quy ước cũ nào còn hữu ích và quy ước nào cần bàn lại?'),
  same(3, 8, 'Khoảng riêng nào giúp bạn làm quen với một thay đổi gần đây?'),
  same(3, 10, 'Một câu hỏi nhẹ nhàng nào có thể giúp hai bên hiểu nhau hơn?'),
  same(3, 12, 'Khi bước vào môi trường lạ, bạn thường tìm lời chỉ dẫn từ ai?'),
  same(4, 7, 'Bạn muốn dành riêng nguồn lực nào cho một mục tiêu dài hạn?'),
  same(4, 9, 'Bạn có thể dành bao nhiêu thời gian để thử một sở thích mới?'),
  same(4, 11, 'Bạn dựa vào tiêu chí nào để chia việc và chi phí chung?'),
  same(4, 13, 'Đâu là dữ kiện tối thiểu bạn cần trước khi chốt một khoản chi?'),
  same(4, 14, 'Bạn có thể thử một cách làm khác ở quy mô nhỏ đến đâu?'),
  same(5, 10, 'Khi phát biểu trước mọi người, bạn muốn người nghe nhớ điều gì?'),
  same(5, 12, 'Bạn có thể chia sẻ kinh nghiệm nào với người mới bắt đầu?'),
  same(6, 8, 'Kế hoạch nào sẽ rõ ràng hơn nếu bạn dành một buổi yên tĩnh để xem lại?'),
  same(6, 10, 'Giả định nào trong kế hoạch của bạn cần được hỏi lại?'),
  same(6, 12, 'Lời khuyên nào từng giúp bạn tìm ra một lối đi khác?'),
  [1, 7, 'Tử Phủ đồng cung gợi câu hỏi về cách vừa dẫn dắt vừa giữ gìn nguồn lực.'],
  [5, 8, 'Nhật Nguyệt đồng cung gợi sự cân bằng giữa hoạt động bên ngoài và khoảng riêng.'],
  [
    53,
    54,
    'Địa Không và Địa Kiếp đồng cung. Nếu kế hoạch đổi hướng, bạn muốn giữ lại điều gì và chuẩn bị phương án nào khác?',
  ],
  [
    56,
    55,
    'Hỏa Tinh và Linh Tinh đồng cung. Khi cảm xúc dâng lên, bạn có thể tạm dừng bao lâu trước khi trả lời?',
  ],
  [57, 58, 'Xương Khúc đồng cung gợi dịp kết hợp việc học với khả năng diễn đạt.'],
  [61, 62, 'Tả Phù và Hữu Bật đồng cung. Khi làm việc nhóm, bạn cần hỗ trợ gì và có thể giúp lại điều gì?'],
  [63, 64, 'Long Trì và Phượng Các đồng cung. Chi tiết nào giúp một buổi gặp vừa trang trọng vừa gần gũi?'],
  [
    67,
    68,
    'Ân Quang và Thiên Quý đồng cung. Bài học nào từ người từng giúp bạn có thể chia sẻ với người khác?',
  ],
  [65, 66, 'Tam Thai và Bát Tọa đồng cung. Nền tảng nào bạn cần củng cố trước khi tiến thêm một bước?'],
];

export const trines = [
  [[13, 14, 9], 'Bộ Sát Phá Tham hội tam hợp. Khi muốn đổi mới, bạn cần chuẩn bị gì trước khi hành động?'],
  [
    [6, 8, 3, 12],
    'Thiên Cơ, Thái Âm, Thiên Đồng và Thiên Lương trong nhóm tam hợp. Khi đổi kế hoạch, bạn cần thời gian suy nghĩ riêng hay một cuộc trò chuyện với người có kinh nghiệm?',
  ],
  [
    [1, 7, 4, 11],
    'Tử Vi, Thiên Phủ, Vũ Khúc và Thiên Tướng trong nhóm tam hợp. Khi phụ trách việc chung, bạn sẽ chia trách nhiệm và nguồn lực sao cho mọi người cùng hiểu?',
  ],
  [
    [15, 19, 23],
    'Thái Tuế, Quan Phù và Bạch Hổ nằm trên ba cung tam hợp. Khi cần lên tiếng, bạn sẽ kiểm chứng sự việc và giữ bình tĩnh ra sao?',
  ],
  [
    [16, 20, 24],
    'Thiếu Dương, Tử Phù và Phúc Đức nằm trên ba cung tam hợp. Trước khi nhận việc mới, bạn muốn hoàn tất lời hứa nào với gia đình?',
  ],
  [
    [17, 21, 25],
    'Tang Môn, Tuế Phá và Điếu Khách nằm trên ba cung tam hợp. Khi bất đồng với người đang buồn, bạn có thể lắng nghe điều gì trước khi trả lời?',
  ],
  [
    [18, 22, 26],
    'Thiếu Âm, Long Đức và Trực Phù nằm trên ba cung tam hợp. Bạn sẽ nói thẳng mà vẫn giữ sự tế nhị bằng cách nào?',
  ],
];
// Only geometry from the primary chart. No ranking or claim of thành cách.
export const flanks = [
  [
    61,
    62,
    'Tả Phù và Hữu Bật giáp cung. Trong việc này, ai có thể phối hợp với bạn và phần nào bạn muốn tự đảm nhận?',
  ],
  [57, 58, 'Văn Xương và Văn Khúc giáp cung. Bạn muốn học thêm điều gì và sẽ diễn đạt lại bằng cách nào?'],
  [
    59,
    60,
    'Thiên Khôi và Thiên Việt giáp cung. Bạn sẽ hỏi ai để nghe hai góc nhìn khác nhau trước khi quyết định?',
  ],
  [
    63,
    64,
    'Long Trì và Phượng Các giáp cung. Cách đón tiếp và lời cảm ơn có thể giúp buổi gặp gỡ thêm ý nghĩa ra sao?',
  ],
  [
    65,
    66,
    'Tam Thai và Bát Tọa giáp cung. Việc nào cần một nếp sinh hoạt đều đặn và một nơi làm việc phù hợp?',
  ],
  [
    52,
    51,
    'Kình Dương và Đà La giáp cung. Điều gì cần quyết định sớm và điều gì cần thêm thời gian cân nhắc?',
  ],
  [67, 68, 'Ân Quang và Thiên Quý giáp cung. Bạn muốn đáp lại sự giúp đỡ đã nhận bằng việc cụ thể nào?'],
];
// Opposing pairs use actual natal branches at both ends of the axis.
const across = (a, b, question) => [a, b, names[a] + ' và ' + names[b] + ' ở hai cung đối nhau. ' + question];
export const oppositions = [
  across(27, 33, 'Khi hoàn cảnh thay đổi nhanh, bạn cần giữ lại nguồn lực nào?'),
  across(109, 33, 'Bạn muốn kiểm chứng tin mới bằng kiến thức hay trải nghiệm nào?'),
  across(28, 34, 'Điều gì giúp bạn giữ được niềm vui khi phải cố gắng lâu dài?'),
  across(29, 35, 'Bạn có thể sắp xếp thời gian nghỉ thế nào khi bắt đầu việc mới?'),
  across(30, 36, 'Khoản nhỏ nào lặp lại nhiều lần và khoản lớn nào cần được dự trù riêng?'),
  across(31, 37, 'Trước khi phân công, bạn muốn làm rõ điều gì để mọi người hiểu nhau?'),
  across(32, 38, 'Khi viết một cam kết, bạn sẽ kiểm lại trách nhiệm của mỗi bên ra sao?'),
];
function combination(ids, kind, text) {
  const name = ids.map((id) => names[id]).join(' · ');
  return { name, key: fold(name), kind, text };
}
const combinations = [
  ...oppositions.map(([a, b, text]) => combination([a, b], 'Xung chiếu', text)),
  ...pairs.map(([a, b, text]) => combination([a, b], 'Đồng cung', text)),
  ...flanks.map(([a, b, text]) => combination([a, b], 'Giáp cung', text)),
  ...trines.map(([ids, text]) => combination(ids, 'Tam hợp', text)),
];
