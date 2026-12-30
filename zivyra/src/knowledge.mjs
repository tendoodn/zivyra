// Original Vietnamese editorial prompts, not excerpts or translations from Ouranic.
import { names, bacSiCycle, thaiTueCycle } from './vn-tables.mjs';
export const source = 'ZIVYRA · Luận giải tự biên soạn · chờ thẩm định';
const meanings = {
  1: 'Tử Vi thuộc Thổ, chủ quyền điều hành, lòng tự trọng và khả năng quy tụ người. Được Tả Hữu trợ thì dễ phân việc và giữ kỷ cương.',
  2: 'Liêm Trinh thuộc Hỏa, chủ nguyên tắc, sức hút và sự tự chế. Gặp Kỵ dễ vướng ràng buộc về danh dự hoặc thủ tục.',
  3: 'Thiên Đồng thuộc Thủy, chủ phúc khí, sự mềm dẻo và thích nghi. Mặt yếu là ngại va chạm, dễ bằng lòng sớm.',
  4: 'Vũ Khúc thuộc Kim, chủ tài chính, tính quyết đoán và thực hành. Giỏi tính hiệu quả nhưng dễ cứng trong tình cảm.',
  5: 'Thái Dương thuộc Hỏa, chủ danh tiếng, sự công khai và tinh thần gánh vác. Khi hãm dễ hao sức vì trách nhiệm.',
  6: 'Thiên Cơ thuộc Mộc, chủ trí tuệ, mưu lược, kỹ thuật và sự ứng biến. Khi bị cản dễ đổi kế hoạch nhiều lần.',
  7: 'Thiên Phủ thuộc Thổ, chủ kho tàng, tích lũy và quản trị. Sở trường là bảo toàn và phân phối nguồn lực.',
  8: 'Thái Âm thuộc Thủy, chủ điền sản, tích lũy và nội tâm. Thế yếu dễ lo xa, khó bộc lộ điều bất mãn.',
  9: 'Tham Lang chủ giao tế, tài nghệ, ham học và lòng ham muốn. Thuận tìm cơ hội qua quan hệ, dễ phân tán vì theo nhiều mục tiêu.',
  10: 'Cự Môn thuộc Thủy, chủ ngôn ngữ, lý lẽ và sự hoài nghi. Lời nói có thể tạo uy tín hoặc sinh tranh chấp.',
  11: 'Thiên Tướng chủ ấn tín, sự công bằng và khả năng phối hợp. Hợp vai trò đại diện, kiểm soát và bảo vệ quyền lợi.',
  12: 'Thiên Lương chủ che chở, đạo lý và kinh nghiệm. Có sức dìu dắt, dễ thành nghiêm khắc khi áp chuẩn của mình lên người khác.',
  13: 'Thất Sát thuộc Kim, chủ quyết đoán, tự lập và sức chịu áp lực. Dễ đơn độc khi tự nhận toàn quyền.',
  14: 'Phá Quân thuộc Thủy, chủ cải tổ, thay cũ đổi mới. Thường phải bỏ công hoặc vốn ban đầu mới dựng được nền khác.',
  15: 'Thái Tuế chủ tiếng nói và lập trường. Gặp nhiều sao tranh biện dễ phải đứng ra giải trình.',
  16: 'Thiếu Dương chủ sự sáng ý, nhanh nhận biết thời cơ và dễ tiếp thu cách làm mới.',
  17: 'Tang Môn chủ ưu tư, việc phải gánh và sự bận lòng vì gia đình. Không dùng riêng sao này để đoán tang sự.',
  18: 'Thiếu Âm thuộc vòng Thái Tuế, chủ sự tinh tế và trợ giúp kín đáo. Ở Quan Lộc thường ứng với người chỉ việc phía sau, ở Phúc Đức thiên về tình thân biết chăm lo nhau.',
  19: 'Quan Phù chủ biện luận và việc phân định đúng sai. Gặp Kỵ nên thận trọng về chứng từ.',
  20: 'Tử Phù chủ sự ràng buộc, dễ chịu phần thiệt vì trách nhiệm liên đới.',
  21: 'Tuế Phá chủ bất đồng và xu hướng chống lại lệ cũ. Thuận phản biện, bất lợi khi đối đầu kéo dài.',
  22: 'Long Đức chủ đức độ, nhường nhịn, có tác dụng hòa giải khi đôi bên trái ý.',
  23: 'Bạch Hổ chủ sức mạnh và tính cương quyết, dễ nóng nảy khi bị thúc ép.',
  24: 'Phúc Đức là sao thuộc vòng Thái Tuế, chủ thiện tâm và sự khoan hòa, khác với cung Phúc Đức.',
  25: 'Điếu Khách chủ giao tiếp và việc qua lại, dễ sinh phiền vì lời bàn bên ngoài.',
  26: 'Trực Phù chủ tính thẳng và sự tận tâm, dễ chịu thiệt khi nhận việc thay người.',
  27: 'Lộc Tồn chủ lộc bền, tích lũy từng phần và giữ của. Đi cùng Thiên Mã mới xét thêm lộc do di chuyển.',
  28: 'Lực Sĩ chủ sức bền và khả năng đảm nhận phần việc nặng.',
  29: 'Thanh Long chủ sự hanh thông, thuận cho tin tức và giao dịch.',
  30: 'Tiểu Hao chủ hao nhỏ nhưng thường xuyên, nhất là khoản phát sinh ngoài dự tính.',
  31: 'Tướng Quân chủ chủ động, khả năng chỉ huy, dễ tranh quyền nếu nhiệm vụ chồng chéo.',
  32: 'Tấu Thư chủ văn bản, trình bày và thuyết phục bằng lý lẽ.',
  33: 'Phi Liêm chủ tốc độ, tin tức và những thay đổi đến nhanh.',
  34: 'Hỷ Thần chủ niềm vui, thuận hòa và tin mừng trong giao tiếp.',
  35: 'Bệnh Phù chủ sự hao sức, nhắc giữ nhịp làm việc vừa phải. Không dùng để chẩn đoán.',
  36: 'Đại Hao chủ biến động tài sản, có khoản chi lớn hoặc phải xoay vòng vốn nhiều.',
  37: 'Phục Binh chủ việc ngầm, thông tin thiếu minh bạch và sự dè chừng giữa người cộng tác.',
  38: 'Quan Phủ thuộc vòng Bác Sĩ, chủ vướng mắc hành chính và trách nhiệm giấy tờ, khác với Quan Phù.',
  39: 'Tràng Sinh là lúc sinh khí mới khởi, thuận gây dựng nền và học nghề.',
  40: 'Mộc Dục là thời kỳ làm quen, nhạy với môi trường và dễ đổi sở thích.',
  41: 'Quan Đới chỉ giai đoạn hình thành tư cách, chú trọng danh dự và vị trí.',
  42: 'Lâm Quan chỉ lúc năng lực được đem ra đảm trách công việc.',
  43: 'Đế Vượng là lúc sức phát triển mạnh, dễ chủ động nhưng cũng dễ quá sức.',
  44: 'Suy chỉ lúc đà phát triển giảm, hợp củng cố hơn mở rộng.',
  45: 'Bệnh là giai đoạn suy giảm trong vòng Tràng Sinh, thiên về chỉnh đốn và hồi phục.',
  46: 'Tử chỉ lúc kết thúc một chu kỳ, không dùng để suy đoán tuổi thọ.',
  47: 'Mộ là thế thu lại, tích trữ, kín đáo, kết quả thường bộc lộ chậm.',
  48: 'Tuyệt là chỗ ngắt của một chu kỳ, cách làm cũ khó tiếp tục nguyên vẹn.',
  49: 'Thai là lúc ý định mới thành hình, còn cần điều kiện để phát triển.',
  50: 'Dưỡng chỉ thời kỳ nuôi dưỡng, tích lũy kỹ năng và nhận sự hỗ trợ.',
  51: 'Đà La thuộc Kim, chủ trì trệ, khó dứt điểm, thường phải tháo gỡ từng vướng mắc.',
  52: 'Kình Dương thuộc Kim, chủ cương mạnh và cạnh tranh trực diện. Đắc địa có sức đột phá, hãm dễ xung đột.',
  53: 'Địa Không chủ biến động bất ngờ, dự định dễ hụt so với thực tế.',
  54: 'Địa Kiếp chủ hao tổn và rủi ro khi nguồn lực tập trung vào một mối.',
  55: 'Linh Tinh chủ áp lực âm ỉ, bất mãn tích lâu dễ phát ra đột ngột.',
  56: 'Hỏa Tinh chủ hành động nhanh, bộc phát, có sức thúc đẩy nhưng dễ quyết vội.',
  57: 'Văn Xương chủ học vấn, chữ nghĩa, thi cử và sự lịch lãm. Gặp Văn Khúc tăng khả năng diễn đạt.',
  58: 'Văn Khúc chủ tài nghệ, óc thẩm mỹ và sự khéo léo trong lời nói.',
  59: 'Thiên Khôi chủ quý nhân, thường là thầy hoặc người có vị trí mở đường.',
  60: 'Thiên Việt chủ sự đề cử, nâng đỡ và tháo gỡ khi gặp trở ngại.',
  61: 'Tả Phù chủ trợ lực trong tổ chức, có người cùng làm và chia trách nhiệm.',
  62: 'Hữu Bật chủ phối hợp, bổ khuyết và giúp sức khi công việc bề bộn.',
  63: 'Long Trì chủ tư cách, sự trọng thị và nề nếp.',
  64: 'Phượng Các chủ phẩm hạnh, vẻ thanh nhã và tiếng tốt.',
  65: 'Tam Thai chủ nền tảng, thứ bậc và cơ hội được giao trọng trách.',
  66: 'Bát Tọa chủ vị thế ổn định, thường được tín nhiệm qua thời gian.',
  67: 'Ân Quang chủ ân nghĩa, sự giúp đỡ từ người có tình cũ và khả năng giải khó.',
  68: 'Thiên Quý chủ lòng biết ơn và sự nâng đỡ, hội Ân Quang thành bộ Quang Quý.',
  69: 'Thiên Khốc chủ nỗi lo, dễ bị tác động bởi chuyện tình cảm và nghĩa vụ.',
  70: 'Thiên Hư chủ sự hụt hẫng, lời hứa chậm thành hoặc lợi ích thấp hơn kỳ vọng.',
  71: 'Thiên Đức chủ khoan hậu, giúp giảm căng thẳng nhờ biết nhường.',
  72: 'Nguyệt Đức chủ hòa thuận, dễ nhận được sự cảm thông khi gặp khó.',
  73: 'Thiên Hình chủ kỷ luật và sự phân xử. Thuận việc cần khuôn phép, bất lợi nếu quá cứng.',
  74: 'Thiên Riêu chủ sức thu hút và tính nhạy cảm, dễ vướng nghi ngờ khi quan hệ thiếu rõ ràng.',
  75: 'Thiên Y chủ chăm sóc, tính cẩn thận và duyên với công việc phục vụ sức khỏe.',
  76: 'Quốc Ấn chủ quyền hạn chính thức và trách nhiệm đại diện.',
  77: 'Đường Phù chủ giấy tờ, thủ tục và công việc có quy chế.',
  78: 'Đào Hoa chủ sức thu hút, thuận giao tế nhưng dễ sinh hiểu lầm về tình ý.',
  79: 'Hồng Loan chủ duyên gặp gỡ, tình cảm và tin vui, không tự quyết định năm kết hôn.',
  80: 'Thiên Hỷ chủ hỷ sự và niềm vui chung của gia đình.',
  81: 'Thiên Giải chủ tháo gỡ trở ngại và giảm căng thẳng.',
  82: 'Địa Giải chủ giải khó qua thu xếp thực tế và sự giúp đỡ tại chỗ.',
  83: 'Giải Thần chủ hóa giải, giúp tìm lối xử lý khi việc bế tắc.',
  84: 'Thai Phụ chủ sự trợ giúp về chuyên môn và văn thư.',
  85: 'Phong Cáo chủ sự công nhận, khen thưởng và danh vị.',
  86: 'Thiên Tài chủ năng khiếu và khả năng học nhanh.',
  87: 'Thiên Thọ chủ sự bền bỉ và gìn giữ, không dùng để ấn định tuổi thọ.',
  88: 'Thiên Thương chủ nỗi bận tâm vì bạn bè, người làm cùng hoặc người mình trông nom.',
  89: 'Thiên Sứ chủ sự vướng bận trong sinh hoạt, không dùng riêng để đoán bệnh.',
  90: 'Thiên La chủ ràng buộc khó gỡ, dễ bị giới hạn bởi hoàn cảnh.',
  91: 'Địa Võng chủ thế mắc kẹt giữa các nghĩa vụ hoặc cam kết.',
  96: 'Cô Thần chủ tự lập, ít nhờ cậy và khó bộc lộ tâm tình.',
  97: 'Quả Tú chủ kín đáo, dễ cảm thấy lẻ loi dù vẫn có người bên cạnh.',
  98: 'Thiên Mã chủ dịch chuyển, đổi môi trường và cơ hội từ đường xa.',
  99: 'Phá Toái chủ sự gián đoạn do nhiều chi tiết nhỏ, dễ phải làm lại.',
  100: 'Thiên Quan chủ sự nâng đỡ của cấp trên và người có uy tín.',
  101: 'Thiên Phúc chủ phúc thiện, thường được giúp nhờ quan hệ có trước.',
  102: 'Lưu Hà chủ sự trôi chảy trong lời nói nhưng dễ để việc vượt khỏi dự tính.',
  103: 'Thiên Trù chủ lộc ăn uống, tiếp đãi và sự chăm lo đời sống thường nhật.',
  104: 'Kiếp Sát chủ cạnh tranh gấp, cần đề phòng hao tổn bởi quyết định nóng.',
  105: 'Hoa Cái chủ sự thanh cao, tay nghề tinh xảo và hứng thú nghệ thuật.',
  106: 'Văn Tinh chủ sự thông hiểu chữ nghĩa, thuận học hành và thi cử.',
  107: 'Đẩu Quân là mốc tham khảo khi xét tháng, thiên về cân nhắc và quản lý chặt chẽ.',
  108: 'Thiên Không chủ sự thay đổi ngoài dự tính, dễ phải bỏ một kỳ vọng cũ.',
  109: 'Bác Sĩ thuộc vòng Lộc Tồn, chủ học hỏi, suy xét kỹ và năng lực chuyên môn.',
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

export const pairs = [
  [
    27,
    109,
    'Lộc Tồn chủ lộc bền, tích lũy từng phần và giữ của. Bác Sĩ thuộc vòng Lộc Tồn, chủ học hỏi, suy xét kỹ và năng lực chuyên môn.',
  ],
  [
    1,
    9,
    'Tử Vi muốn quy tụ, Tham Lang ưa mở rộng. Chung quanh đông người lui tới, nên nhìn ai còn ở lại cùng mình khi cuộc vui đã tàn.',
  ],
  [
    1,
    11,
    'Tử Vi định đường lối, Thiên Tướng giữ phép thi hành. Trước khi trách người dưới chậm tay, nên xét lời giao việc của mình đã rành mạch chưa.',
  ],
  [
    1,
    13,
    'Tử Vi đứng chủ, Thất Sát dám quyết. Đủ sức đương đầu với việc khó lại càng cần bên cạnh một người dám nói lời trái ý.',
  ],
  [
    1,
    14,
    'Tử Vi muốn gây dựng trật tự, Phá Quân lại muốn sửa nếp cũ. Đổi được cách làm mà vẫn giữ được lòng người mới là chỗ khó của bộ sao này.',
  ],
  [
    2,
    7,
    'Liêm Trinh giữ phép, Thiên Phủ giữ của. Của chung dù giao người nhà coi sóc cũng nên có lệ bàn giao rõ ràng.',
  ],
  [
    2,
    9,
    'Liêm Trinh trọng khuôn phép, Tham Lang lại ham trải nghiệm. Càng có nhiều lời mời càng nên tự định trước điều mình sẽ từ chối.',
  ],
  [
    2,
    11,
    'Liêm Trinh xét điều phải trái, Thiên Tướng xét phận sự mỗi bên. Lúc phân xử việc thân quen, nên nói rõ phép chung ngay từ đầu.',
  ],
  [
    2,
    13,
    'Liêm Trinh trọng kỷ cương, Thất Sát chuộng quyết đoán. Có lý trong tay vẫn nên dành cho người kia một lần phân trần.',
  ],
  [
    2,
    14,
    'Liêm Trinh muốn giữ điều đã cam kết, Phá Quân thấy lệ cũ bất tiện thì muốn bỏ. Hai sao cùng cung, mối giằng co nằm giữa chữ tín với người và ý muốn làm lại từ đầu. Có thể đổi cách làm, miễn là bàn lại lời hẹn trước khi đổi.',
  ],
  [
    3,
    8,
    'Thiên Đồng biết chiều người, Thái Âm hay để ý điều thầm kín. Đôi bên đều nhường thì bữa cơm dễ yên, nhưng việc cần quyết lại dễ để sang hôm sau.',
  ],
  [
    3,
    10,
    'Thiên Đồng muốn thuận hòa, Cự Môn cần hỏi cho ra lẽ. Nên chọn lúc lòng đã nguôi mà nói cho đến nơi.',
  ],
  [
    3,
    12,
    'Thiên Đồng dễ gần, Thiên Lương muốn che chở. Duyên giúp người bền hơn khi người được giúp học được cách tự lo.',
  ],
  [
    4,
    7,
    'Vũ Khúc giỏi liệu thu chi, Thiên Phủ biết giữ nền. Khoản nào để phòng lúc khó và khoản nào được phép xoay xở nên có sổ riêng.',
  ],
  [
    4,
    9,
    'Vũ Khúc cân nhắc cái giá phải trả, Tham Lang trông thấy cái lợi của cuộc thử sức. Có thể cho cái mới một cơ hội nhỏ, rồi lấy kết quả thực mà định bước sau.',
  ],
  [
    4,
    11,
    'Vũ Khúc coi phần thực, Thiên Tướng coi lẽ công bằng. Khi chia phần hãy kể cả công đứng sau thu xếp, vốn ít khi có tên trong sổ.',
  ],
  [
    4,
    13,
    'Vũ Khúc biết tính toán, Thất Sát dám cắt bỏ. Một khi đã định giới hạn hao tổn, đừng vì tiếc công cũ mà dời giới hạn mãi.',
  ],
  [
    4,
    14,
    'Vũ Khúc biết quý công tích lũy, Phá Quân lại muốn dỡ ra làm mới. Nên kiểm xem phần nào còn dùng được trước khi thay cả nền.',
  ],
  [
    5,
    10,
    'Thái Dương thích nói điều công khai, Cự Môn chuộng biện giải. Đứng ra nói thay người khác thì phải để họ xem lại lời mình nói.',
  ],
  [
    5,
    12,
    'Thái Dương soi sáng, Thiên Lương dìu dắt. Đạo truyền nghề ở đây là tự tay làm mẫu một lượt rồi lùi lại nhìn người sau làm.',
  ],
  [
    6,
    8,
    'Thiên Cơ nghĩ cách, Thái Âm xét kín từng điều. Khi đã nhìn ra chỗ bất tiện, một bản phác thảo sẽ giúp người khác theo kịp điều mình đang nghĩ.',
  ],
  [
    6,
    10,
    'Thiên Cơ giỏi xoay trở, Cự Môn giỏi tìm kẽ hở trong lý lẽ. Đem cái khó ra bàn trước lúc bắt tay làm thì lời phản biện thành một phần của kế sách.',
  ],
  [
    6,
    12,
    'Thiên Cơ trù liệu việc sắp đến, Thiên Lương biết đem chuyện cũ ra soi. Hợp lối học từ người có nghề rồi tự sửa phương pháp cho vừa hoàn cảnh.',
  ],
  [
    1,
    7,
    'Tử Vi cầm quyền định đoạt, Thiên Phủ coi việc giữ gìn. Người đứng chủ có trong tay cả chìa khóa kho, càng cần sổ sách để người sau có thể tiếp quản.',
  ],
  [
    5,
    8,
    'Nhật Nguyệt đồng cung, một bên hướng ra ngoài, một bên chăm vào trong. Có khi người gánh việc trước mặt mọi người cũng chính là người thức khuya lo những chuyện không ai biết.',
  ],
  [
    53,
    54,
    'Không Kiếp đồng cung báo hiệu lúc phải thay đổi gấp. Điều nên giữ là một phần dự phòng để tránh phải bỏ dở cả việc khi thiếu phương tiện.',
  ],
  [
    56,
    55,
    'Hỏa Linh đồng cung làm tính quyết liệt thêm rõ. Dễ giải quyết nhanh việc cấp bách, cũng dễ vì nóng lòng mà đẩy một bất đồng đi quá xa.',
  ],
  [
    57,
    58,
    'Xương Khúc đồng cung kết hợp học lực với tài diễn đạt. Có lợi khi phải tự viết, trình bày và bảo vệ ý kiến trước người khác.',
  ],
  [
    61,
    62,
    'Tả Hữu đồng cung giúp quy tụ người cùng làm. Muốn được giúp lâu dài cần giao cả quyền xử lý lẫn phần việc cụ thể.',
  ],
  [
    63,
    64,
    'Long Phượng đồng cung thiên về lễ nghĩa và sự trọng thị, thuận khi hai bên cần gặp mặt, thưa gửi cho đúng phép.',
  ],
  [
    67,
    68,
    'Quang Quý đồng cung chủ ân nghĩa. Lúc vướng việc thường có người biết hoàn cảnh đứng ra giúp tháo gỡ.',
  ],
  [
    65,
    66,
    'Thai Tọa đồng cung thiên về gây dựng chỗ đứng qua nhiều năm, thuận khi nhận trọng trách đã có thời gian chuẩn bị.',
  ],
];
export const trines = [
  [
    [13, 14, 9],
    'Thất Sát thuộc Kim, chủ quyết đoán, tự lập và sức chịu áp lực. Phá Quân thuộc Thủy, chủ cải tổ, thay cũ đổi mới. Tham Lang chủ giao tế, tài nghệ, ham học và lòng ham muốn.',
  ],
  [
    [6, 8, 3, 12],
    'Thiên Cơ thuộc Mộc, chủ trí tuệ, mưu lược, kỹ thuật và sự ứng biến. Thái Âm thuộc Thủy, chủ điền sản, tích lũy và nội tâm. Thiên Đồng thuộc Thủy, chủ phúc khí, sự mềm dẻo và thích nghi. Thiên Lương chủ che chở, đạo lý và kinh nghiệm.',
  ],
  [
    [1, 7, 4, 11],
    'Tử Vi thuộc Thổ, chủ quyền điều hành, lòng tự trọng và khả năng quy tụ người. Thiên Phủ thuộc Thổ, chủ kho tàng, tích lũy và quản trị. Vũ Khúc thuộc Kim, chủ tài chính, tính quyết đoán và thực hành. Thiên Tướng chủ ấn tín, sự công bằng và khả năng phối hợp.',
  ],
  [
    [15, 19, 23],
    'Thái Tuế chủ tiếng nói và lập trường. Quan Phù chủ biện luận và việc phân định đúng sai. Bạch Hổ chủ sức mạnh và tính cương quyết, dễ nóng nảy khi bị thúc ép.',
  ],
  [
    [16, 20, 24],
    'Thiếu Dương chủ sự sáng ý, nhanh nhận biết thời cơ và dễ tiếp thu cách làm mới. Tử Phù chủ sự ràng buộc, dễ chịu phần thiệt vì trách nhiệm liên đới. Phúc Đức là sao thuộc vòng Thái Tuế, chủ thiện tâm và sự khoan hòa, khác với cung Phúc Đức.',
  ],
  [
    [17, 21, 25],
    'Tang Môn chủ ưu tư, việc phải gánh và sự bận lòng vì gia đình. Tuế Phá chủ bất đồng và xu hướng chống lại lệ cũ. Điếu Khách chủ giao tiếp và việc qua lại, dễ sinh phiền vì lời bàn bên ngoài.',
  ],
  [
    [18, 22, 26],
    'Thiếu Âm thuộc vòng Thái Tuế, chủ sự tinh tế và trợ giúp kín đáo. Long Đức chủ đức độ, nhường nhịn, có tác dụng hòa giải khi đôi bên trái ý. Trực Phù chủ tính thẳng và sự tận tâm, dễ chịu thiệt khi nhận việc thay người.',
  ],
];
export const flanks = [
  [
    61,
    62,
    'Tả Phù chủ trợ lực trong tổ chức, có người cùng làm và chia trách nhiệm. Hữu Bật chủ phối hợp, bổ khuyết và giúp sức khi công việc bề bộn.',
  ],
  [
    57,
    58,
    'Văn Xương chủ học vấn, chữ nghĩa, thi cử và sự lịch lãm. Văn Khúc chủ tài nghệ, óc thẩm mỹ và sự khéo léo trong lời nói.',
  ],
  [
    59,
    60,
    'Thiên Khôi chủ quý nhân, thường là thầy hoặc người có vị trí mở đường. Thiên Việt chủ sự đề cử, nâng đỡ và tháo gỡ khi gặp trở ngại.',
  ],
  [
    63,
    64,
    'Long Trì chủ tư cách, sự trọng thị và nề nếp. Phượng Các chủ phẩm hạnh, vẻ thanh nhã và tiếng tốt.',
  ],
  [
    65,
    66,
    'Tam Thai chủ nền tảng, thứ bậc và cơ hội được giao trọng trách. Bát Tọa chủ vị thế ổn định, thường được tín nhiệm qua thời gian.',
  ],
  [
    52,
    51,
    'Kình Dương thuộc Kim, chủ cương mạnh và cạnh tranh trực diện. Đà La thuộc Kim, chủ trì trệ, khó dứt điểm, thường phải tháo gỡ từng vướng mắc.',
  ],
  [
    67,
    68,
    'Ân Quang chủ ân nghĩa, sự giúp đỡ từ người có tình cũ và khả năng giải khó. Thiên Quý chủ lòng biết ơn và sự nâng đỡ, hội Ân Quang thành bộ Quang Quý.',
  ],
];
export const oppositions = [
  [
    27,
    33,
    'Lộc Tồn chủ lộc bền, tích lũy từng phần và giữ của. Phi Liêm chủ tốc độ, tin tức và những thay đổi đến nhanh.',
  ],
  [
    109,
    33,
    'Bác Sĩ thuộc vòng Lộc Tồn, chủ học hỏi, suy xét kỹ và năng lực chuyên môn. Phi Liêm chủ tốc độ, tin tức và những thay đổi đến nhanh.',
  ],
  [
    28,
    34,
    'Lực Sĩ chủ sức bền và khả năng đảm nhận phần việc nặng. Hỷ Thần chủ niềm vui, thuận hòa và tin mừng trong giao tiếp.',
  ],
  [
    29,
    35,
    'Thanh Long chủ sự hanh thông, thuận cho tin tức và giao dịch. Bệnh Phù chủ sự hao sức, nhắc giữ nhịp làm việc vừa phải.',
  ],
  [
    30,
    36,
    'Tiểu Hao chủ hao nhỏ nhưng thường xuyên, nhất là khoản phát sinh ngoài dự tính. Đại Hao chủ biến động tài sản, có khoản chi lớn hoặc phải xoay vòng vốn nhiều.',
  ],
  [
    31,
    37,
    'Tướng Quân chủ chủ động, khả năng chỉ huy, dễ tranh quyền nếu nhiệm vụ chồng chéo. Phục Binh chủ việc ngầm, thông tin thiếu minh bạch và sự dè chừng giữa người cộng tác.',
  ],
  [
    32,
    38,
    'Tấu Thư chủ văn bản, trình bày và thuyết phục bằng lý lẽ. Quan Phủ thuộc vòng Bác Sĩ, chủ vướng mắc hành chính và trách nhiệm giấy tờ, khác với Quan Phù.',
  ],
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
