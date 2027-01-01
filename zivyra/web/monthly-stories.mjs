import { monthCase } from './life-crossings.mjs';
// Editorial examples. These never change a seat, a date or a yearly mark.
import { ids } from './essays.mjs';
import { relation } from './month-relations.mjs';

const aim = [
  'mình đã thực sự được chọn những gì',
  'lúc nào cha mẹ cần mình có mặt',
  'điều gì giúp mình yên lòng khi về nhà',
  'nơi ở có thuận cho sinh hoạt hằng ngày hay chưa',
  'việc nào đáng theo đuổi lâu dài',
  'người nào giữ lời cả khi công việc gặp khó',
  'mình thích nghi ra sao khi đến một nơi lạ',
  'mình còn đủ sức cho những việc ngoài giờ làm hay không',
  'khoản nào có thể giữ lại sau khi đã trả đủ chi phí',
  'người mình chỉ dẫn đã tự làm được những gì',
  'hai người hiểu nhau đến đâu trong chuyện thường ngày',
  'anh chị em đã chia việc nhà với nhau ra sao',
];

const situations = [
  'Khi có hai lựa chọn đều vừa ý',
  'Trong một lần ngồi lại với cha mẹ',
  'Lúc về nhà mà lòng còn bận chuyện ở ngoài',
  'Trước khi đổi cách bố trí một căn phòng',
  'Nếu sắp nhận thêm một phần việc',
  'Khi được một người quen ngỏ lời cộng tác',
  'Lúc phải làm quen với một nơi mới',
  'Khi có nhiều việc dồn vào cùng một tuần',
  'Trước một khoản chi cần cân nhắc',
  'Khi người mình hướng dẫn gặp một việc khó',
  'Nếu hai người đang chờ nhau lên tiếng',
  'Khi anh chị em cùng phải lo một việc trong nhà',
];

const checks = [
  'Đến lúc chọn xong, hãy kể lý do bằng lời của mình. Nếu chỉ nhớ lời khuyên của từng người mà chưa nói được điều mình muốn giữ, vẫn nên cho mình thêm một đêm.',
  'Lần gặp sau, hãy để ý xem cha mẹ còn phải nhắc lại điều đã nhờ hay đã yên tâm chuyển sang kể chuyện khác. Đó là cách dễ nhận ra mình có đang giúp đúng việc.',
  'Hãy thử phân biệt nỗi lo đã có việc cụ thể để làm với nỗi lo cứ trở về dù chẳng còn gì phải giải quyết tối nay. Việc đầu có thể hẹn ngày, việc sau cần một quãng nghỉ.',
  'Cứ để người thường dùng căn phòng tự sắp xếp lại một lần. Đến cuối tuần, lối nào vẫn phải đi vòng và món nào vẫn phải nhờ người khác lấy hộ sẽ cho thấy chỗ đáng sửa.',
  'Một phần việc đáng nhận khi bạn biết mình sẽ học thêm được gì và có ai xem kết quả để góp ý. Nếu đến ngày giao vẫn chưa ai nói rõ thế nào là đạt, hãy xin một mẫu đã từng được chấp nhận.',
  'Hãy để ý cách người kia báo một tin không vui. Báo sớm dù chưa có cách sửa vẫn cho cả hai thời gian tìm đường khác. Biết tin vào phút cuối thường khiến một bên phải âm thầm gánh hết.',
  'Nếu hết tháng mà mỗi việc nhỏ vẫn phải nhờ một người duy nhất, hãy làm quen thêm một đầu mối. Tự tìm được thông tin cần dùng là bước đầu để thấy mình thuộc về nơi ấy.',
  'Một buổi sáng thức dậy thong thả có thể cho biết hôm trước mình đã bớt đúng việc. Nếu giờ nghỉ vừa có đã bị lấp kín bởi những lời nhờ mới, hãy báo trước thời gian mình có thể nhận việc.',
  'Chờ đến khi món hàng đã được dùng vài lần rồi hãy tính lại. Tiền thuê thêm dụng cụ, bảo quản và thay phụ kiện có thể làm hai món cùng giá ban đầu khác xa nhau.',
  'Lần kế tiếp, thử đổi một chi tiết so với bài cũ. Nếu người học tự điều chỉnh được cách làm, họ đã hiểu nguyên do. Nếu còn chờ gợi ý, hãy trở lại đúng bước vừa thay đổi.',
  'Một dấu hiệu dễ nhận ra là lần sau cả hai có thể nhắc lại chuyện vừa bàn mà chẳng ai phải dè chừng giọng người kia. Nếu vẫn còn ngại, hãy hẹn một lúc riêng để nói nốt điều đã bỏ dở.',
  'Sau khi xong việc, hãy nhắc đến cả người trông nhà, giữ trẻ hay lái xe đưa đón. Nhờ có họ những người đứng ra lo việc chính mới rảnh tay. Lần tới có thể đổi lượt từ chính những phần việc ít được kể tên ấy.',
];

const review = [
  'giữ điều mình đã tự chọn dù có người đổi ý',
  'hỏi lại cha mẹ xem lần giúp trước có hợp ý hay chưa',
  'nhìn xem nỗi lo cũ đã dịu đi vào những hôm nào',
  'thử lại chỗ vừa sắp xếp khi cả nhà đều có mặt',
  'xem lại việc đã giao sau khi người nhận dùng thử',
  'đổi lượt để hai bên cùng hiểu chỗ khó của nhau',
  'thử tự đi lại trên con đường lần trước còn phải hỏi',
  'kiểm lại giờ nghỉ trong một tuần có việc bất ngờ',
  'đối chiếu con số đã dự tính với khoản thực trả',
  'để người đã học tự làm lại mà không cần nhắc',
  'xem điều hai người đã hứa có giữ được khi bận hay không',
  'trả lại phần đã ứng và thống nhất người giữ giấy tờ',
];

export function monthStory(c, position, date, opening, task, illustrate) {
  const { a, p } = position;
  const yearly = c.palaces[a.minor];
  const index = ids.indexOf(p.id);
  const child = a.age < 18;
  const lines = [];
  if (opening && !child)
    lines.push('Trong năm ' + date.year + ', hãy để ý xem ' + aim[ids.indexOf(yearly.id)] + '.');
  if (date.leapMonth) {
    lines.push(
      child
        ? 'Tháng nhuận cho em thêm một lần tập ' +
            task +
            '. Lần này, hãy để em tự chọn lúc cần người lớn giúp.'
        : 'Tháng nhuận trở lại việc của tháng ' +
            date.month +
            '. Nếu đã bắt đầu từ tháng trước, đây là dịp ' +
            review[index] +
            '. Nếu chưa, có thể bắt đầu từ việc ' +
            task +
            '.',
    );
    return lines.join(' ');
  }
  if (index === 9 && !child && ids.indexOf(yearly.id) === 2) {
    const story = illustrate('Nếu có dịp chỉ một người trẻ làm điều bạn yêu thích, hãy để họ tự làm phần cuối. Lần sau, khi họ đủ tự tin chỉ lại cho người khác, bạn sẽ hiểu vì sao một buổi cùng nhau làm việc nhỏ có thể khiến mình vui lâu đến thế.');
    if (story) return [...lines, story].join(' ');
  }
  if (index === 5 && a.age >= 16 && a.age < 21) {
    const study = illustrate('Khi chọn bạn học cùng, hãy thử đổi bài cho nhau xem. Người biết chỉ đúng chỗ em còn lúng túng và chịu nghe em góp ý sẽ giúp em đi xa hơn người chỉ đưa sẵn đáp án.');
    if (study) return [...lines, study].join(' ');
  }
  const example = monthCase(index, ids.indexOf(yearly.id), a.age);
  if (example && illustrate(example)) return [...lines, example].join(' ');
  if (child) {
    lines.push('Việc vừa sức với em tháng này là ' + task + '.');
  } else if (yearly === p) {
    lines.push('Điều bận tâm suốt năm hiện rõ trong tháng này. Việc có thể làm ngay là ' + task + '.');
  } else {
    const first = illustrate(situations[index] + ', hãy thử ' + task + '.');
    // Shared household, same action. Give the next reader the follow-up.
    lines.push(first || 'Nếu gia đình đã bàn việc này, bạn có thể ' + review[index] + '.');
  }
  const bridge = relation(p, yearly, a.age, date.year, true);
  if (bridge) lines.push(illustrate(bridge));
  if (!child) lines.push(illustrate(checks[index]));
  return lines.filter(Boolean).join(' ');
}
