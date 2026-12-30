// Suggested readings of modern Vietnamese name sounds. No inference of family,
// original characters, personality, compatibility, sex, or chart placement.
const meanings = new Map();
for (const [words, idea] of [
  ['an yên bình', 'sự yên ổn trong lòng và trong nhà'],
  ['minh quang sáng', 'ánh sáng và sự tỏ tường'],
  ['trí tuệ', 'sự sáng suốt khi xét điều phải trái'],
  ['phúc phước', 'điều lành để lại cho người sau'],
  ['đức', 'nết tốt được gìn giữ qua từng việc làm'],
  ['nhân', 'lòng thương và cách đối đãi giữa người với người'],
  ['nghĩa', 'đạo nghĩa trước sau'],
  ['lễ', 'cách cư xử có trước có sau'],
  ['tín', 'sự đáng tin ở lời đã hứa'],
  ['tâm', 'tấm lòng và điều mình thực bụng muốn làm'],
  ['thiện hiền lành', 'lòng hiền hậu'],
  ['khang kiện', 'sức khỏe và sự an khang'],
  ['thịnh vượng', 'cảnh hưng thịnh'],
  ['phú', 'sự đầy đủ, phong phú'],
  ['tài', 'tài năng được vun bồi'],
  ['lộc', 'điều may lành hoặc chồi non đầu mùa'],
  ['thuận', 'sự thuận hòa'],
  ['hòa hoà', 'sự hòa hợp giữa những điều khác biệt'],
  ['thanh', 'nét trong trẻo, thanh nhã'],
  ['thảo', 'lòng hiếu thảo, cũng có thể gợi hình ảnh cỏ cây'],
  ['hương', 'mùi hương, cũng có thể gợi nhớ quê nhà'],
  ['lan', 'vẻ thanh nhã của hoa lan'],
  ['mai', 'hoa mai hoặc buổi sớm'],
  ['hoa', 'vẻ đẹp lúc cây nở hoa'],
  ['đào', 'sắc hoa đào'],
  ['cúc', 'hoa cúc của tiết thu'],
  ['liên sen', 'hình ảnh hoa sen'],
  ['chi', 'một cành non'],
  ['trúc', 'thân trúc dẻo mà ngay'],
  ['tùng bách', 'dáng cây xanh bền qua mùa lạnh'],
  ['sơn', 'núi, hình ảnh một chỗ tựa vững'],
  ['hải', 'biển rộng'],
  ['giang hà', 'dòng sông'],
  ['thủy thuỷ', 'nước, mềm mà có sức đi xa'],
  ['vân', 'áng mây'],
  ['phong', 'ngọn gió hoặc phong thái riêng'],
  ['thiên', 'bầu trời rộng'],
  ['nhật', 'mặt trời và ánh ban ngày'],
  ['nguyệt', 'vầng trăng'],
  ['ánh', 'tia sáng'],
  ['xuân', 'sức sống đầu năm'],
  ['hạ', 'mùa hạ'],
  ['thu', 'mùa thu'],
  ['đông', 'phương đông hoặc mùa đông'],
  ['kim', 'vàng, một vật quý'],
  ['bảo trân ngọc quý', 'điều được yêu quý và gìn giữ'],
  ['châu', 'viên ngọc nhỏ'],
  ['bích', 'sắc xanh của ngọc'],
  ['anh', 'vẻ tinh anh'],
  ['tuấn', 'tài năng và phong thái nổi bật'],
  ['kiệt', 'tài năng xuất chúng'],
  ['linh', 'sự lanh lợi, tinh tế'],
  ['khánh', 'niềm vui trong dịp đáng mừng'],
  ['hạnh', 'nết hạnh hoặc niềm hạnh phúc'],
  ['nhã', 'sự nhã nhặn'],
  ['duyên', 'mối gặp gỡ hoặc nét duyên dáng'],
  ['diệu', 'vẻ đẹp tinh tế, khó nói hết bằng lời'],
  ['trang', 'phong thái đoan trang'],
  ['thư', 'trang sách hoặc sự thư thái'],
  ['my mỹ', 'vẻ đẹp'],
  ['tú', 'vẻ thanh tú'],
  ['trinh', 'sự bền lòng với điều mình tin'],
  ['uyên', 'sự sâu rộng trong học vấn'],
  ['duy', 'sự suy xét'],
  ['văn', 'chữ nghĩa và nếp học'],
  ['khoa', 'đường học vấn'],
  ['gia', 'mái ấm và gia đình'],
  ['quốc', 'quê hương, đất nước'],
  ['hữu', 'tình bằng hữu'],
  ['hoàng', 'sắc vàng hoặc vẻ trang trọng'],
  ['long', 'hình tượng rồng'],
  ['phượng', 'hình tượng chim phượng'],
  ['nam', 'phương nam'],
  ['khôi', 'vẻ khôi ngô'],
  ['đăng', 'ngọn đèn hoặc việc bước lên'],
  ['đạt thành', 'sự nên việc sau một quá trình cố gắng'],
  ['cường mạnh hùng', 'sức mạnh và sự vững vàng'],
  ['dũng', 'lòng can đảm'],
  ['kiên', 'sự kiên định'],
  ['định', 'sự vững tâm'],
  ['huy', 'ánh rực rỡ'],
  ['vinh', 'niềm vinh dự'],
  ['hưng', 'sự khởi sắc'],
  ['đại', 'tầm vóc rộng lớn'],
  ['thắng', 'sự vượt qua thử thách'],
  ['tiến', 'bước tiến về phía trước'],
  ['tân', 'điều mới mẻ'],
  ['như', 'điều mong được như ý'],
  ['tường', 'điềm lành trong lời chúc cát tường'],
  ['nguyên', 'cội nguồn hoặc buổi ban đầu'],
  ['khải', 'sự mở đầu hoặc niềm vui chiến thắng'],
  ['du', 'bước đi xa để mở mang'],
  ['tĩnh', 'khoảng lặng để nhìn rõ lòng mình'],
  ['nhung', 'nét mềm mại của nhung'],
  ['lâm', 'rừng cây'],
  ['đan', 'sắc son'],
  ['hồng', 'sắc hồng'],
  ['vi', 'nét nhỏ nhắn, tinh tế'],
  ['thi', 'thi ca'],
  ['thùy thuỳ', 'vẻ thùy mị'],
  ['tuyết', 'tuyết trắng'],
  ['louis', 'truyền thống tên gọi châu Âu gắn với hình ảnh người chiến binh nổi danh'],
])
  for (const word of words.split(' ')) meanings.set(word, idea);

const compounds = new Map(
  Object.entries({
    'minh an':
      'Có lúc lòng chưa yên vì một điều còn khuất tất. Làm sáng tỏ được điều ấy rồi mới tìm lại sự an ổn. Theo cách đọc này, chữ Minh đi trước chữ An có cái thú riêng của nó.',
    'bình an':
      'Bình an không chỉ là một lời chúc lúc lên đường. Đó còn là niềm vui giản dị khi biết có người đợi mình trở về.',
    'an nhiên': 'Hai tiếng An Nhiên gợi dáng người giữa việc bận vẫn còn biết dừng cho lòng lắng xuống.',
    'minh châu':
      'Minh Châu gợi viên ngọc sáng. Có thứ quý vì hiếm, có thứ quý bởi người trao đã lựa chọn cho riêng một người.',
    'gia bảo':
      'Gia Bảo thường được gọi với ý báu vật trong nhà. Đọc như một lời đón đứa trẻ vào gia đình thì tên ấy đã trọn nghĩa ngay từ ngày đầu.',
    'minh anh': 'Minh Anh gợi sự sáng dạ. Cái sáng đáng quý hơn cả có khi là nhận ra chỗ mình còn chưa hiểu.',
    'tuấn anh':
      'Tuấn Anh thường gửi gắm niềm mong con nên người tài giỏi. Cái tài dùng vào việc đỡ đần người khác thì càng có chỗ đứng lâu bền.',
    'quang minh':
      'Quang Minh gợi cảnh sáng rõ. Đem hai chữ ấy vào việc xử thế, có thể hiểu là lòng mình nghĩ sao thì lời nói và việc làm cũng thuận theo như vậy.',
    'hải đăng':
      'Hải Đăng là ngọn đèn biển. Đèn đứng yên một chỗ mà giúp người đi xa biết đâu là bờ. Đó là một hình ảnh đẹp về sự đáng tin.',
    'như ý':
      'Như Ý là lời chúc cho điều ước được thành. Mỗi lần gọi tên, cũng như nhắc lại một ước nguyện thuở ban đầu.',
    'ngọc lan':
      'Ngọc Lan gợi loài hoa trắng thơm. Trong cách đặt tên theo hoa, có khi một kỷ niệm về khu vườn cũ đã đủ để người nhà chọn tên ấy.',
  }),
);
export const cleanName = (value) =>
  String(value ?? '')
    .normalize('NFC')
    .trim()
    .replace(/\s+/gu, ' ');
export function nameReading(full, story = '') {
  const name = cleanName(full);
  if (!name) return [];
  const words = name.split(' '),
    last = words.at(-1),
    key = (s) => s.toLocaleLowerCase('vi');
  const given = key(last),
    idea = meanings.get(given);
  const end = words.slice(-2).join(' '),
    pair = compounds.get(key(end));
  const middle = words.length >= 3 ? words.at(-2) : null;
  const other = middle && meanings.get(key(middle));
  const parts = [];
  if (story.trim())
    parts.push({
      title: 'Lời gửi gắm của gia đình',
      text: '“' + cleanName(story) + '”',
      note: 'Lời người nhập ghi lại. Ưu tiên ý này khi có nhiều cách hiểu.',
    });
  let text = idea
    ? 'Tiếng “' + last + '” có thể gợi ' + idea + '.'
    : 'Riêng tiếng “' +
      last +
      '”, chỉ nghe âm chưa đủ để định nghĩa. Có tên được chọn vì một kỷ niệm, một miền quê hay một người mà gia đình vẫn nhớ.';
  if (given === 'dương')
    text =
      'Dương có thể gợi ánh mặt trời, cũng có thể chỉ biển rộng trong hai chữ đại dương. Cần biết ý người đặt tên để chọn cách hiểu.';
  if (other && !pair) text += ' Tiếng “' + middle + '” đứng trước có thể gợi ' + other + '.';
  parts.push({
    title: 'Ý tên ' + name,
    text,
    note: 'Đọc theo âm gọi, giữ nguyên dấu. Tên không tham gia an sao.',
  });
  if (pair)
    parts.push({
      title: 'Hai tiếng ' + end,
      text: pair,
      note: 'Một cách liên tưởng theo hai tiếng cuối, chưa xác định chữ gốc.',
    });
  else if (idea || other)
    parts.push({
      title: 'Một lời để nhớ',
      text:
        'Thử đọc tên như lời chúc người nhà đã gửi theo mình. Nghĩ đến ' +
        (idea || other) +
        ', hãy nhớ một lần mình từng nhận điều ấy từ người khác. Khi có người cần đến, một lần tận tình chỉ dẫn cũng là cách giữ gìn ý nghĩa ấy.',
      note: 'Lời chiêm nghiệm của ZIVYRA, không suy tính tình hay vận hạn từ họ tên.',
    });
  return parts;
}
