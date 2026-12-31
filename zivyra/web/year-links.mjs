import { period } from '../src/interpretation.mjs';
import { vn } from './labels.mjs';
import { ids, valid, expand } from './essays.mjs';
import { overlay } from './method.mjs';

const scenes = [
  'Lúc có hai lối đều đáng đi, hãy thử việc có thể quay lại trước. Sau lần thử ấy, điều mình còn muốn làm ngay cả khi chẳng ai thúc giục thường nói rõ sở trường hơn một lời khen.',
  'Một lời hứa với cha mẹ dễ thành gánh nặng nếu chỉ một người nhớ ngày phải làm. Nên ghi cả người thay mình lúc bận để lời hẹn vẫn được giữ.',
  'Khi trở về một nơi từng thân thuộc, đôi khi điều quý nhất là có thời gian ngồi nghe chuyện cũ. Hãy dành một buổi không phải chạy qua nhiều nhà.',
  'Trước khi sửa chỗ ở, nên để người dùng căn phòng nhiều nhất kể lại một ngày của họ. Có khi chỉ cần đổi lối đi là giải quyết được điều khiến cả nhà bất tiện.',
  'Nếu được giao thêm việc, hãy tính cả phần việc cũ sẽ giao lại cho ai. Nhận trách nhiệm mới mà vẫn phải âm thầm làm thay người kế nhiệm dễ khiến cả hai cùng khó tiến.',
  'Khi một người quen ngỏ lời cùng làm, nên thống nhất ngay cách chia công nếu việc phải dừng giữa chừng. Lúc đang thuận lòng thường là lúc dễ bàn nhất.',
  'Nếu phải đi xa nhiều đợt, nên thử giữ một ngày trở về cố định. Người ở lại cũng cần biết ngày nào mình có thể thu xếp việc riêng.',
  'Lúc lịch sinh hoạt đổi, giờ nghỉ thường là phần đầu tiên bị lấy đi. Hãy nhìn lại cả tuần, nhất là hôm sau một chuyến đi dài, trước khi nhận thêm việc.',
  'Một khoản tiền đã hẹn trả vẫn có thể về sau ngày cần dùng. Nên xếp những khoản phải thanh toán đúng hạn theo tiền thực có trong tay.',
  'Khi người mình dìu dắt làm hỏng một việc, hãy cho họ cơ hội báo tin và tự hẹn ngày sửa. Được đứng ra giữ lời lần thứ hai là một bước trưởng thành.',
  'Nếu hai người có giờ làm trái nhau, hãy dành một buổi cả hai còn tỉnh táo để bàn chuyện dài lâu. Một lời đáp vội cuối ngày dễ bị hiểu thành thái độ thờ ơ.',
  'Khi anh chị em chia việc, người ở xa có thể lo giấy tờ và các cuộc hẹn. Như vậy người ở gần bớt phải vừa có mặt vừa đứng ra liên lạc với từng người.',
];
export function linkYears(pages, c, start) {
  if (!Number.isInteger(start)) return;
  pages[5][1].forEach((row, i) => {
    const age = start + i - c.normalized.effective.year + 1;
    if (!valid(age)) return;
    const a = period(c, age),
      p = c.palaces[a.minor],
      k = ids.indexOf(p.id),
      source = pages[2][1][k];
    const hit = overlay(c, a.stem).find((h) => h.branch === p.branch);
    source.text += '\n\nNăm ' + a.year + ' · Tiểu hạn trở về cung ' + vn(p.id) + ' ở tuổi mụ ' + age + '.';
    source.jump = [5, i];
    row.jump = [2, k];
    const advice =
      age < 18
        ? [
            'Khi tập tự quyết, trẻ cần được thử một việc vừa sức rồi tự kể lại cách mình làm.',
            'Một buổi có người lớn lắng nghe trọn câu chuyện ở lớp giúp trẻ nói được cả điều còn ngại.',
            'Một trò chơi quen thuộc với người thân có thể giúp trẻ thấy yên lòng khi đổi trường.',
            'Hãy để trẻ tự sắp xếp một góc nhỏ khi đổi chỗ ở.',
            'Cho người trẻ theo dõi một công việc từ đầu tới cuối trước khi chọn hướng học.',
            'Nếu bạn cùng nhóm bỏ dở, người lớn nên giúp trẻ học cách chia lại phần việc.',
            'Lần đầu đi một tuyến đường mới, nên cùng trẻ thử cả chuyến về.',
            'Đừng để giờ học thêm lấy hết thời gian nghỉ sau buổi học chính.',
            'Một khoản nhỏ tự quản giúp trẻ tập phân biệt thứ cần mua ngay và thứ có thể đợi.',
            'Lúc chỉ lại bài cho bạn, trẻ cũng nhận ra phần mình chưa hiểu.',
            'Ở tuổi này, điều cần học là tôn trọng lời từ chối của bạn và giữ lời đã hẹn.',
            'Khi chia việc nhà, nên để mỗi em có một phần tự làm được.',
          ][k]
        : scenes[k];
    row.text +=
      '\n\n' +
      expand(
        'Từ phần 2 · Năm ' +
          a.year +
          ', tiểu hạn ở ' +
          vn(p.id) +
          (hit ? ', cùng nơi có ' + hit.text : '') +
          '.',
        advice,
      );
  });
}
export function pairYears(pages, windows, start) {
  if (!Number.isInteger(start)) return;
  const seen = new Set();
  for (const [i, row] of pages[5][1].entries()) {
    const entries = windows.filter((w) => w.y === start + i);
    if (!entries.length) continue;
    row.jump = [2, 0];
    const lines = entries.map(({ people }) => {
      const [a, b] = [...people].sort((u, v) => u.age - v.age);
      const key =
        a.age < 18
          ? 'school'
          : b.age >= 60
            ? 'care'
            : [a, b].some((x) => x.p.id === '迁移')
              ? 'away'
              : 'work';
      const lead = a.label + ' (' + vn(a.p.id) + ') và ' + b.label + ' (' + vn(b.p.id) + ')';
      if (seen.has(i + key)) return lead + '.';
      seen.add(i + key);
      return (
        lead +
        '. ' +
        {
          school:
            'Khi lịch học của ' +
            a.label +
            ' đổi, nên thử một tuần trước khi xếp thêm lớp. Nếu ở xa, ' +
            b.label +
            ' vẫn có thể cùng xem lại bài khó vào một giờ đã hẹn.',
          care:
            'Nếu ' +
            b.label +
            ' cần người đi cùng, nên hỏi trước phần muốn tự lo. ' +
            a.label +
            ' có thể giúp đặt lịch từ xa và báo lại một lần khi đã thu xếp xong.',
          away:
            'Nếu phải xa nhau, ' +
            a.label +
            ' và ' +
            b.label +
            ' nên chốt lần gặp tới trước khi chia tay. Một ngày đã định giúp cả hai giữ được những lời hẹn khác.',
          work:
            'Nếu một người đổi giờ làm, ' +
            a.label +
            ' và ' +
            b.label +
            ' nên thử sắp lại một việc từng cùng đảm đương. Sau một tháng, hãy tính lại cả thời gian đi lại và phần việc phát sinh.',
        }[key]
      );
    });
    row.text +=
      '\n\n' + expand('Cùng năm giao vận ' + (start + i) + ' · Xem đối chiếu từng cặp ở phần 2', ...lines);
  }
}
