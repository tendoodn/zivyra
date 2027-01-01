import { gatePair } from './gate-pairs.mjs';
import { names } from '../src/vn-tables.mjs';
import { vn } from './labels.mjs';

// Editorial distinctions, indexed by the Vietnamese principal star reference.
// The third column treats both flags as a separate reading, not twice the obstruction.
const readings = [
  null,
  ['Uy tín thường đến sau những lần giữ được lời hứa khi việc khó.', 'Trước khi đứng ra quyết thay cả nhóm, cần biết ai thực sự trao quyền cho mình.', 'Chức danh có thể đổi sớm, còn lòng người theo hay không lại tùy cách mình gánh trách nhiệm về sau.'],
  ['Cần thời gian để người khác hiểu nguyên tắc mình đang giữ.', 'Một ranh giới chưa nói rõ từ đầu dễ buộc hai bên phải bàn lại thỏa thuận.', 'Khi phải sửa một cam kết, hãy nói rõ điều nào có thể đổi và điều nào vẫn phải giữ để gây lại lòng tin.'],
  ['Sự hòa thuận có thể đến chậm vì ai cũng ngại nhắc chuyện khó nói.', 'Nhường cho qua lần đầu dễ thành lệ. Nên nói rõ phần mình có thể nhận.', 'Có việc cần thôi chiều theo ý người khác ngay, dù phải mất một thời gian đôi bên mới thấy thoải mái trở lại.'],
  ['Công sức bỏ ra thường dễ thấy hơn phần được đáp lại. Nên ghi nhận kết quả qua từng đợt.', 'Nếu nguồn lực bị thu hẹp, cần giữ phần thiết yếu trước khi theo đuổi chỉ tiêu cũ.', 'Sau khi thu gọn một kế hoạch, nên để kết quả của một đợt nhỏ làm căn cứ quyết định bước tiếp.'],
  ['Có khi đã gánh phần khó từ lâu mới được nhìn nhận đúng công.', 'Lúc không còn đứng ra lo thay mọi người, cần nói rõ ai sẽ tiếp nhận việc còn dở.', 'Một lần thôi đứng mũi chịu sào có thể giúp người khác dần hiểu giá trị của phần việc mình từng lặng lẽ làm.'],
  ['Tính được nhiều đường dễ khiến lúc bắt tay vào việc cứ lùi mãi. Một lần thử nhỏ sẽ cho thêm căn cứ.', 'Khi giả định ban đầu không còn đúng, nên đổi cách làm trước khi bỏ hẳn mục tiêu.', 'Lúc kế hoạch đổi đột ngột, chỉ nên đổi một khâu rồi chờ đủ kết quả để biết mình đã sửa đúng chỗ.'],
  ['Khả năng giữ gìn thường rõ dần qua nhiều lần biết dành lại một phần cho lúc cần.', 'Cách thu xếp cũ có thể phải đổi khi người giữ việc không còn đủ thời gian.', 'Đổi người quản lý chỉ là bước đầu. Cần vài lần đối chiếu mới biết những gì đã gây dựng được giữ gìn ra sao.'],
  ['Sự chăm chút kín đáo dễ bị xem là điều đương nhiên cho đến khi người khác tự tay làm thử.', 'Khi nếp sinh hoạt bị xáo trộn, nên giữ lại một khoảng riêng đủ yên để suy xét.', 'Phần việc âm thầm có thể phải chia lại ngay, còn cảm giác yên ổn chỉ trở về khi nếp mới thực sự quen.'],
  ['Qua vài lần gặp gỡ mới phân biệt được mối quen biết vui lúc đầu với người thật sự có thể cùng làm.', 'Một lời mời hấp dẫn cần được xem lại nếu điều kiện tham gia thay đổi giữa chừng.', 'Bớt theo đuổi nhiều cơ hội một lúc sẽ dành chỗ cho một mối hợp tác được thử thách qua thời gian.'],
  ['Điều đã nói có thể phải qua một lần đối chiếu mới được hiểu đúng.', 'Khi hai bên dùng cùng một chữ mà hiểu khác nhau, nên dừng tranh luận và lấy một việc cụ thể làm ví dụ.', 'Ngừng tranh hơn thua là bước đầu. Điều còn hiểu lầm cần được làm rõ từng điểm khi hai bên đã bình tâm.'],
  ['Người đứng giữa thường cần thời gian để nghe đủ phần mỗi bên chưa tiện nói.', 'Khi không đủ quyền giữ một lời hứa thay người khác, nên trả quyết định về đúng người chịu trách nhiệm.', 'Sau khi chia lại vai trò, sự phối hợp chỉ bền khi mỗi người đã có dịp tự giữ lời với bên kia.'],
  ['Lời khuyên có thể đúng mà chưa được đón nhận ngay. Người được giúp cần thời gian tự cân nhắc.', 'Khi sự che chở khiến người khác khó tự quyết, nên lùi lại và để họ tự làm phần vừa sức.', 'Bớt làm thay có thể khiến đôi bên ban đầu hụt hẫng. Hãy giữ một dịp để người kia chủ động tìm đến khi cần.'],
  ['Muốn tự quyết sớm nhưng còn phải đợi người cùng làm sẵn sàng là chỗ dễ sinh nóng ruột.', 'Khi đường tiến bị chặn, sự quyết đoán có ích nhất ở việc biết dừng trước khi tổn sức.', 'Sau một quyết định dứt khoát, nên cho người cùng cuộc đủ thời gian thích nghi trước khi thúc họ đi tiếp.'],
  ['Nhìn ra cái cũ cần sửa sớm hơn lúc có thể thay thế nó là điều dễ khiến mình sốt ruột.', 'Trước khi bỏ cách cũ, nên giữ lại một phần còn dùng được nếu cách mới chưa thành.', 'Việc tháo bỏ có thể rất nhanh nhưng dựng lại cần nhiều bước. Hãy giữ một phương án dùng tạm qua quãng chuyển tiếp.'],
];

const contexts = {
  命宫: 'cách mình tự quyết khi chưa có người đồng tình',
  父母: 'điều có thể nhờ cậy ở bậc sinh thành',
  福德: 'khả năng buông việc xuống để lòng được yên',
  田宅: 'sự ổn định của chỗ ở và nếp sinh hoạt',
  官禄: 'phần trách nhiệm được trao trong công việc',
  仆役: 'lòng tin giữa những người cùng làm',
  迁移: 'cách thích nghi khi rời môi trường quen thuộc',
  疾厄: 'giới hạn sức lực trong sinh hoạt hằng ngày',
  财帛: 'khoảng cách giữa khoản dự tính và tiền thực có',
  子女: 'sự kiên nhẫn khi dìu dắt người trẻ',
  夫妻: 'điều hai bên đã hứa và có thể làm cho nhau',
  兄弟: 'cách anh em chia nhau phần việc trong nhà',
};

export function gateStars(p, opposite, history) {
  if (!p.tuan && !p.triet) return '';
  const local = p.stars.filter(s => s.type === 'major');
  if (!local.length) {
    const reflected = opposite?.stars.filter(s => s.type === 'major') || [];
    if (!reflected.length) return '';
    return vn(p.id) + ' vô chính diệu. ' + reflected.map(s => names[s.ref]).join(' và ') +
      ' chiếu từ ' + vn(opposite.id) + ', giúp soi thêm ' + contexts[opposite.id] +
      '. ' + (p.tuan && p.triet ? 'Cả hai dấu cùng án, cần xét lại ' : p.triet ? 'Triệt gợi chỗ phải thu xếp lại về ' : 'Tuần khiến điều này cần thêm thời gian để rõ, nhất là ' ) + contexts[p.id] + '.';
  }
  const flag = p.tuan && p.triet ? 'Tuần và Triệt' : p.triet ? 'Triệt' : 'Tuần';
  const column = p.tuan && p.triet ? 2 : p.triet ? 1 : 0;
  const individual = local.map(s => {
    const head = names[s.ref] + (s.brightness ? ' (' + vn(s.brightness).toLowerCase() + ')' : '') + ' gặp ' + flag;
    const key = s.ref + '/' + column;
    const first = history?.get(key);
    if (first && first !== p.id)
      return head + ' cũng đã được xét ở ' + vn(first) + ' về ' + contexts[first] +
        '. Tại ' + vn(p.id) + ', điều ' +
        ['cần thời gian để nhận rõ là ', 'có thể phải tính lại ngay từ đầu là ', 'cần xem lại sau lần thay đổi đầu tiên là '][column] +
        contexts[p.id] + '.';
    history?.set(key, p.id);
    return head + '. ' + readings[s.ref][column];
  }).join(' ');
  return [individual, gatePair(p)].filter(Boolean).join(' ');
}
