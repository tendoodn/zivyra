import { topics, changes, meaning, source, pairs, trines, flanks, oppositions } from './knowledge.mjs';
import { names } from './vn-tables.mjs';
import { annual } from './vn-profile.mjs';

export function chapters(chart) {
  if (chart.engineVersion !== 'vn-lasotuvi-ace8379-r03') return null;
  const located = new Map(chart.palaces.flatMap((p) => p.stars.map((s) => [s.ref, p.branch])));
  return chart.palaces.map((p) => {
    const opposite = chart.palaces[p.oppositeBranch];
    const trine = p.trine.map((i) => chart.palaces[i]);
    const majors = p.stars.filter((s) => s.type === 'major');
    const lines = majors.map((s) => meaning(s.ref));
    if (!majors.length)
      lines.push(
        'Cung vô chính diệu. Có thể đọc thêm đối cung để tham khảo, các sao ở đó vẫn thuộc cung gốc.',
      );
    // Expose actual positions for every prompt. Borrowed stars never qualify.
    const groups = [];
    function match(kind, refs, text, allowed) {
      const members = refs.map((ref) => ({ ref, name: names[ref], branch: located.get(ref) }));
      if (members.every((s) => allowed.includes(s.branch))) {
        groups.push({ kind, members });
        lines.push(text);
      }
    }
    for (const [a, b, text] of pairs) match('Đồng cung', [a, b], text, [p.branch]);
    for (const [refs, text] of trines) match('Tam hợp', refs, text, [p.branch, ...p.trine]);
    for (const [a, b, text] of oppositions)
      if (located.get(a) !== located.get(b)) match('Xung chiếu', [a, b], text, [p.branch, p.oppositeBranch]);
    const neighbors = [(p.branch + 11) % 12, (p.branch + 1) % 12];
    for (const [a, b, text] of flanks)
      if (located.get(a) !== located.get(b)) match('Giáp cung', [a, b], text, neighbors);
    for (const s of p.stars) {
      if (s.transformation)
        lines.push(
          names[s.ref] + ' Hóa ' + names[s.marker].slice(4) + ' gợi ' + changes[s.transformation] + '.',
        );
    }
    return {
      source,
      groups,
      topic: topics[p.id],
      lines,
      trine: trine.map((x) => x.id),
      opposite: opposite.id,
    };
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
