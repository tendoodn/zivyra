import { topics, changes, meaning, source, pairs } from './knowledge.mjs';
import { names } from './vn-tables.mjs';
import { annual } from './vn-profile.mjs';

export function chapters(chart) {
  if (chart.engineVersion !== 'vn-lasotuvi-ace8379-r03') return null;
  return chart.palaces.map((p) => {
    const opposite = chart.palaces[p.oppositeBranch];
    const trine = p.trine.map((i) => chart.palaces[i]);
    const majors = p.stars.filter((s) => s.type === 'major');
    const lines = majors.map((s) => meaning(s.ref));
    if (!majors.length)
      lines.push(
        'Cung vô chính diệu. Có thể đọc thêm đối cung để tham khảo, các sao ở đó vẫn thuộc cung gốc.',
      );
    const ids = p.stars.map((s) => s.ref);
    for (const [a, b, text] of pairs) if (ids.includes(a) && ids.includes(b)) lines.push(text);
    const triad = [p, ...trine].flatMap((x) => x.stars.map((s) => s.ref));
    if ([13, 14, 9].every((id) => triad.includes(id)))
      lines.push('Bộ Sát Phá Tham hội tam hợp. Khi muốn đổi mới, bạn cần chuẩn bị gì trước khi hành động?');
    for (const s of p.stars) {
      if (s.transformation)
        lines.push(
          names[s.ref] + ' Hóa ' + names[s.marker].slice(4) + ' gợi ' + changes[s.transformation] + '.',
        );
    }
    return { source, topic: topics[p.id], lines, trine: trine.map((x) => x.id), opposite: opposite.id };
  });
}
export function period(chart, age) {
  const a = annual(chart, age);
  const focus = (i) => topics[chart.palaces[i].id];
  return {
    ...a,
    decadeTopic: a.decade === null ? null : focus(a.decade),
    minorTopic: focus(a.minor),
    annualTopic: focus(a.branch),
  };
}
