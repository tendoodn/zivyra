// See scripts/zhou-lines.py and evidence/r25/zhou.csv. Quoted text is
// separated from ZIVYRA's Vietnamese reading, never injected as HTML.
import text from '../src/zhou-lines.json' with { type: 'json' };
import alt from '../src/zhou-zhengyi.json' with { type: 'json' };
import { zhouNotes } from '../src/zhou-notes.mjs';

function lineTitle(number, quote) {
  if (number === 0) return 'Lời quẻ';
  if (number === 7) return quote.startsWith('用九') ? 'Dụng Cửu' : 'Dụng Lục';
  const rank = ['', 'Sơ', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Thượng'][number];
  const sign = quote.slice(0, 2).includes('九') ? 'Cửu' : 'Lục';
  return 'Hào ' + number + ' · ' + ([1, 6].includes(number) ? rank + ' ' + sign : sign + ' ' + rank);
}
export function passage(id, number) {
  const source = text[id - 1];
  const quote = number === 0 ? source.statement : source?.lines[number - 1];
  if (!quote) throw RangeError('Không có lời hào này.');
  return {
    title: lineTitle(number, quote),
    quote,
    image: number === 0 ? source.image : null,
    note: zhouNotes[id]?.[number] ?? null,
  };
}

// First entry is the recommended starting point. Zero means judgment,
// seven is the exceptional text for all-changing Càn or Khôn.
export function selectedPassages({ moving, main, next }) {
  const still = [1, 2, 3, 4, 5, 6].filter((n) => !moving.includes(n));
  const pick = (which, number = 0) => ({ which, number, figure: which === 'chủ' ? main : next });
  switch (moving.length) {
    case 0:
      return [pick('chủ')];
    case 1:
      return [pick('chủ', moving[0])];
    case 2:
      return [pick('chủ', moving[1]), pick('chủ', moving[0])];
    case 3:
      return [pick('chủ'), pick('biến')];
    case 4:
      return still.map((n) => pick('biến', n));
    case 5:
      return [pick('biến', still[0])];
    case 6:
      return main.id <= 2 ? [pick('chủ', 7)] : [pick('biến')];
  }
}
export function compareLine(id, n) {
  if (!n || !alt[id]) return null;
  const first = passage(id, n).quote;
  const { chapter, lines } = alt[id];
  const second = lines[n - 1];
  const strip = (s) => Array.from(s.replace(/[，。：、！？；]/gu, ''));
  const a = strip(first),
    b = strip(second);
  if (a.length !== b.length) throw Error('Cần đối chiếu lại độ dài lời hào.');
  const pairs = [...new Set(a.flatMap((ch, i) => (ch === b[i] ? [] : [ch + ' / ' + b[i]])))];
  return { chapter, second, pairs, kind: first === second ? 'same' : pairs.length ? 'chars' : 'punct' };
}
function display(node, q, number) {
  const { title, quote, image, note } = passage(q.id, number);
  const box = node('article', undefined, 'zhou-excerpt');
  box.dataset.hexagram = q.id;
  box.dataset.line = number;
  box.append(node('h4', title));
  function original(words) {
    const block = node('blockquote', words);
    block.lang = 'zh-Hant';
    return block;
  }
  box.append(original(quote));
  if (image) box.append(node('small', 'Đại Tượng', 'rubric'), original(image));
  const altLine = compareLine(q.id, number);
  if (altLine) {
    const { chapter, second, pairs, kind } = altLine;
    const more = node('details', undefined, 'zhou-compare');
    const caption = kind === 'chars' ? 'Khác chữ' : kind === 'same' ? 'Trùng nguyên văn' : 'Khác dấu câu';
    const printed = node('p', second, 'zhou-original');
    printed.lang = 'zh-Hant';
    const link = node('a', 'Chu Dịch Chính Nghĩa · ' + chapter + ' ↗');
    link.target = '_blank';
    link.rel = 'noreferrer noopener';
    link.href =
      'https://zh.wikisource.org/wiki/' + encodeURIComponent('周易正義') + '/' + encodeURIComponent(chapter);
    more.append(node('summary', 'So hai bản · ' + caption), printed);
    if (pairs.length) more.append(node('p', 'Chữ ở bản trên / bản đối chiếu · ' + pairs.join(' · ')));
    more.append(link);
    box.append(more);
  }
  if (note) box.append(node('small', 'Lời bàn của ZIVYRA', 'rubric'), node('p', note));
  return box;
}
export function readingPanel(node, data, citation) {
  const box = node('details', undefined, 'zhou-box');
  box.id = 'zhou-reading';
  const picks = selectedPassages(data);
  const first = picks[0];
  const title = passage(first.figure.id, first.number).title;
  box.append(node('summary', 'Tra lời kinh · ' + first.figure.title + ' · ' + title));
  for (const [i, { which, figure, number }] of picks.entries()) {
    const item = display(node, figure, number);
    const tag = picks.length === 1 ? '' : i === 0 ? 'Đọc trước · ' : 'Đọc tiếp · ';
    item.prepend(node('small', tag + 'Quẻ ' + which + ' · ' + figure.title, 'rubric'));
    item.append(citation(figure));
    box.append(item);
  }
  return box;
}
export function referencePanel(node, q) {
  const wrap = node('div', undefined, 'zhou-box');
  wrap.id = 'zhou-study';
  const choices = node('div', undefined, 'zhou-tabs');
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', 'Chọn lời quẻ hoặc hào từ dưới lên');
  const viewer = node('div');
  viewer.setAttribute('aria-live', 'polite');
  const count = text[q.id - 1].lines.length;
  function select(n) {
    Array.from(choices.children).forEach((btn, i) => btn.setAttribute('aria-pressed', String(n === i)));
    viewer.replaceChildren(display(node, q, n));
  }
  for (let n = 0; n <= count; n++) {
    const button = node('button', n > 0 && n <= 6 ? 'Hào ' + n : passage(q.id, n).title);
    button.type = 'button';
    button.onclick = () => select(n);
    choices.append(button);
  }
  wrap.append(
    node('p', 'Đọc từ hào 1 ở dưới cùng. Chọn từng hào để xem nguyên văn.', 'hint'),
    choices,
    viewer,
  );
  select(0);
  return wrap;
}
