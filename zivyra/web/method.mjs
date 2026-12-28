// Reading aids follow the supplied examples. Keep annual overlays outside the natal star arrays.
import { BRANCH_VN as chi, STEM_VN as can, vn } from './labels.mjs';
import { house, block, proof, marker, at, grade, core, title, starName } from './reading.mjs';
import { domains } from '../src/editorial.mjs';
import { names } from '../src/vn-tables.mjs';
import { transformHosts } from '../src/vn-profile.mjs';
import { period } from '../src/interpretation.mjs';
const direction = (c) => ((c.polarity === 'Dương') === (c.normalized.genderForChart === 'male') ? 1 : -1);
export function yearlySeat(c, a) {
  if (a.decade === null) return null;
  const year = a.age - c.palaces[a.decade].decade[0];
  // First year at origin, second opposite, third back one from opposite, fourth opposite again.
  const steps = [0, 6, 5, 6, 7, 8, 9, 10, 11, 12];
  return (a.decade + 12 + direction(c) * steps[year]) % 12;
}
export function overlay(c, stem) {
  const labels = ['Lộc', 'Quyền', 'Khoa', 'Kỵ'];
  return transformHosts(stem).map((ref, i) => {
    const p = c.palaces.find((p) => p.stars.some((s) => s.ref === ref));
    return {
      ref,
      branch: p.branch,
      label: labels[i],
      text: names[ref] + ' hóa ' + labels[i] + ' ở ' + vn(p.id),
    };
  });
}
export function yearLines(c, a) {
  const d = c.palaces[a.decade],
    index = yearlySeat(c, a);
  const lines = [];
  if (d) {
    const n = a.age - d.decade[0] + 1;
    lines.push(
      'Năm thứ ' +
        n +
        ' trong đại hạn ' +
        d.decade.join('–') +
        ' tuổi. Theo cách đếm lưu niên đại hạn đang thử, LN.Mệnh về ' +
        title(c.palaces[index]) +
        '. Đây là vị trí trong chặng mười năm, cần phân biệt với tiểu hạn tại ' +
        chi[a.minor] +
        '.',
    );
    lines.push(
      'Tứ Hóa đại hạn · Can ' +
        can[d.stem] +
        ' của cung ' +
        vn(d.id) +
        ' · ' +
        overlay(c, d.stem)
          .map((x) => x.text)
          .join(', ') +
        '.',
    );
  }
  const annual = overlay(c, a.stem);
  lines.push(
    'Tứ Hóa năm ' + a.year + ' · Can ' + can[a.stem] + ' · ' + annual.map((x) => x.text).join(', ') + '.',
  );
  const held = annual[3],
    p = c.palaces[held.branch];
  const star = p.stars.find((s) => s.ref === held.ref);
  if (star.marker && star.marker !== 95) {
    lines.push(
      names[held.ref] +
        ' vốn hóa ' +
        vn(star.transformation) +
        ' ở ' +
        vn(p.id) +
        ', năm nay lại gặp lưu Kỵ. Trong chuyện ' +
        domains[p.id].subject +
        ', điều quen tay đôi khi cũng là chỗ ta dễ bỏ qua chi tiết. ' +
        domains[p.id].practice,
    );
  }
  return lines;
}
export function guide(c, age) {
  const m = house(c, '命宫'),
    body = c.palaces.find((p) => p.isThan),
    axis = [m, ...m.trine.map((b) => c.palaces[b]), c.palaces[m.oppositeBranch]];
  const pair = (key) =>
    c.palaces
      .filter((p) => p[key])
      .map(title)
      .join(' và ');
  const co = c.palaces.some((p) => p.tuan && p.triet);
  const sex = c.normalized.genderForChart === 'male' ? 'Nam' : 'Nữ';
  const valid = Number.isInteger(age) && age >= 1 && age <= 120;
  const a = valid ? period(c, age) : null;
  const helpers = m.stars.filter((s) => [53, 54, 55, 56, 57, 58, 59, 60, 61, 62].includes(s.ref));
  const sources =
    'Hồ sơ Việt lasotuvi · Tứ Hóa từng lớp dùng cùng bảng theo can. Lưu niên đại hạn là phép đọc thử, chưa xác minh ấn bản gốc.';
  return [
    block(
      '1 · Xét thiên bàn',
      c.polarity +
        ' ' +
        sex +
        ', bản mệnh ' +
        c.natalElement +
        ', ' +
        vn(c.fiveElementsClass) +
        '. Đếm ' +
        (direction(c) > 0 ? 'thuận từ Mệnh sang Phụ Mẫu' : 'nghịch từ Mệnh sang Huynh Đệ') +
        ', khởi đại hạn ở tuổi mụ ' +
        m.decade[0] +
        '. Sang Tết mới thêm một tuổi mụ.',
      can[c.yearStem] + ' ' + chi[c.yearBranch] + ' · ' + title(m) + ' · Đại hạn đầu ' + m.decade.join('–'),
    ),
    block('2 · Lấy Mệnh làm gốc', core(c, m), proof(m)),
    block(
      '3 · Xem Thân cư đâu',
      body === m
        ? 'Thân và Mệnh đồng cung. Thử đối chiếu một việc từng đắn đo với việc mình đã thật sự làm. Chỗ giống nhau cho thấy điều mình giữ được, chỗ khác nhau giúp hiểu thêm về hoàn cảnh.'
        : 'Thân cư ' +
            vn(body.id) +
            '. Có thể nhìn những lựa chọn lâu dài qua chuyện ' +
            domains[body.id].subject +
            '. ' +
            domains[body.id].practice,
      proof(body),
    ),
    block(
      '4 · Đặt Mệnh trong tam phương tứ chính',
      'Muốn biết cái tài ở Mệnh dùng được đến đâu, hãy xét đường làm việc ở Quan Lộc và cách thu xếp tiền của ở Tài Bạch. Đối diện là Thiên Di, nơi đem sở trường ra thử giữa người chưa quen. ' +
        axis
          .slice(1)
          .map((p) => proof(p) + '.')
          .join(' '),
      axis.map(title).join(' · '),
    ),
    block(
      '5 · Xét thế sao và các sao cùng cung',
      [
        grade(m),
        helpers.length ? 'Cùng ở Mệnh có ' + helpers.map(starName).join(', ') + '.' : '',
        'Miếu, vượng, đắc, bình và hãm chỉ thế của sao tại cung. Chỗ trống trong bảng độ sáng cần để ngỏ.',
      ]
        .filter(Boolean)
        .join(' '),
      proof(m),
    ),
    block(
      '6 · Đọc Tứ Hóa rồi xét Tuần, Triệt',
      [94, 93, 92, 95].map((ref) => at(...marker(c, ref))).join('. ') +
        '.\n\nTuần phủ ' +
        pair('tuan') +
        '. Triệt phủ ' +
        pair('triet') +
        '. ' +
        (co
          ? 'Hai dấu cùng phủ một cặp cung. Không cộng đôi mức cản hay coi hai dấu tự triệt tiêu nhau.'
          : 'Khi gặp Tuần, có thể ngẫm đến việc cần thêm thời gian. Gặp Triệt, hãy nghĩ thêm một lối khác nếu đường cũ bị ngăn.') +
        ' Dù có chính tinh hay vô chính diệu, vẫn cần đọc cả đối cung.',
      'Tuần theo tuần Giáp · Triệt theo can ' +
        can[c.yearStem] +
        (c.yearStem === 6
          ? ' · Riêng can Canh, ví dụ đối chiếu dùng Thái Âm hóa Khoa và Thiên Đồng hóa Kỵ, ngược với bảng đang dùng.'
          : ''),
    ),
    block(
      '7 · Từ đại hạn đến năm xem',
      a
        ? [
            'Năm ' +
              a.year +
              ' · ' +
              age +
              ' tuổi mụ. ' +
              (a.decade === null
                ? 'Chưa đến tuổi khởi đại hạn.'
                : 'Đại hạn ở ' + title(c.palaces[a.decade]) + '.') +
              ' Tiểu hạn ở ' +
              title(c.palaces[a.minor]) +
              '. Lưu Thái Tuế ở ' +
              title(c.palaces[a.branch]) +
              '.',
            ...yearLines(c, a),
          ].join('\n\n')
        : 'Chọn tuổi mụ từ 1 đến 120 để đọc hạn năm.',
      sources,
    ),
  ];
}
