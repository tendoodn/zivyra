// Reproducible example from the Vietnamese reading guide. No user record is used.
import { generateChart } from '../src/engine.mjs';
import { chapters, period } from '../src/interpretation.mjs';
import { meaning } from '../src/knowledge.mjs';
import { life } from '../web/books.mjs';
import { basic, bond, category, heading, ids, money } from '../web/essays.mjs';
import { house, starName, proof } from '../web/reading.mjs';
import { overlay } from '../web/method.mjs';
import { vn } from '../web/labels.mjs';
const c = generateChart({
  profile: 'vn',
  calendar: 'solar',
  year: 1994,
  month: 8,
  day: 12,
  clockHour: 10,
  clockMinute: 30,
  unknownTime: false,
  genderForChart: 'female',
  utcOffsetMinutes: 420,
  trueSolar: false,
  lateZi: 'next-day',
  leapPolicy: 'split',
});
const age = 33;
const book = life(c, chapters(c), age);
const held = money(c, age);
const year = period(c, age);
const emit = console.log;
const text = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const paragraphs = (s) =>
  s
    .split('\n\n')
    .map((p) => '<p>' + text(p) + '</p>')
    .join('');
emit(`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Những gì lá số cho thấy · ZIVYRA</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#0e0d0c;color:#f6f1e7;font:17px/1.68 system-ui,sans-serif}
main{width:min(94%,900px);margin:auto;padding:36px 8px 10vh;overflow-wrap:anywhere}
header,footer,nav{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:space-between}
header{padding-bottom:20px;border-bottom:1px solid #423926;color:#c3b6a4;font-size:.86rem}
header b,small{letter-spacing:.16em;color:#ecc570;text-transform:uppercase;font-size:.8rem}
nav{justify-content:flex-start;margin:16px 0}
h1,h2,h3{line-height:1.24;letter-spacing:-.02em;margin:10px 0}h1{font-size:clamp(2rem,5vw,3rem)}h2{font-size:1.5rem}
section{margin-top:2.25rem;scroll-margin-top:24px}p{margin:.6rem 0}a{color:#f6d590;text-underline-offset:4px}
article,details{background:linear-gradient(120deg,#201b13,#151311);border:1px solid #80652e;border-radius:10px;padding:clamp(14px,3vw,26px);margin:1rem 0}
summary{font-weight:650;cursor:pointer;color:#f2d48b}
article div+div,details section{border-top:1px solid #443b2b;padding-top:14px;margin-top:18px}
aside,footer{font-size:.94rem;color:#c9bdac}b{color:#f0cc87}footer{margin-top:3rem}
@media print{body{background:white;color:#111}article,details{background:none}small,b,a,summary,aside,header,footer,header b{color:#65461f}}
</style><main id="dau"><header><b>✦ Zivyra　 /　 Thiên Thư</b><span>Hồ sơ mẫu · Nữ · 12/08/1994 · 10 giờ 30 · UTC+7</span></header>
<section><small>Luận giải cơ bản</small><h1>Những gì lá số cho thấy</h1>
<p>Mỗi mặt đời một kết luận, xét cả điểm mạnh và điều cần giữ trên lá số.</p>
<article><p><b>Năm cần giữ tiền</b>　${heading(held.a)} · ${held.k.text}　<a href="#nam">Chương 5</a></p>
<p><b>Khung tuổi dễ thành hôn</b>　${bond(c)
  .map((x) => x.age + ' tuổi mụ (' + x.year + ')')
  .join(', ')}　<a href="#duyen">Chương 2</a></p>
<aside>Mốc để tham khảo theo lưu Hóa Kỵ và tiểu hạn Phu Thê. Không khẳng định mất tiền hay năm cưới.</aside></article></section>`);
for (const [title, sub, items] of basic(c)) {
  emit('<section><h2>' + title + '</h2><aside>' + sub + '</aside><article><small>Kết luận</small>');
  for (const item of items)
    emit(
      '<div><p><b>' +
        item.title +
        ' · </b>' +
        text(item.text) +
        '</p><aside>' +
        text(item.note) +
        '</aside></div>',
    );
  emit('</article></section>');
}
emit('<section><small>Chương 2</small><h2>' + book[2][0] + '</h2><nav>');
for (const [i, key] of ids.entries())
  emit('<a href="#' + (i === 10 ? 'duyen' : 'c' + i) + '">' + vn(key) + '</a>');
emit('</nav></section>');
for (const [i, item] of book[2][1].entries()) {
  const p = house(c, ids[i]);
  emit(
    '<section id="' +
      (i === 10 ? 'duyen' : 'c' + i) +
      '"><h3>' +
      item.title +
      '</h3>' +
      paragraphs(item.text) +
      '<details><summary>Tra sao và tam phương tứ chính</summary>',
  );
  for (const label of [
    'Chính tinh',
    'Cát tinh',
    'Sát tinh · Hung tinh',
    'Phụ tinh khác',
    'Vòng Tràng Sinh',
  ]) {
    const stars = p.stars.filter((s) => category(s) === label);
    if (!stars.length) continue;
    emit('<section><small>' + label + ' (' + stars.length + ')</small>');
    for (const s of stars)
      emit(
        '<p><b>' +
          starName(s) +
          (s.marker ? ' · Hóa ' + vn(s.transformation) : '') +
          '</b></p><aside>' +
          text(meaning(s.ref)) +
          '</aside>',
      );
    emit('</section>');
  }
  const marks = overlay(c, year.stem).filter((x) => x.branch === p.branch);
  emit(
    '<section><small>Lưu Tứ Hóa · ' +
      year.year +
      '</small><p>' +
      (marks.map((x) => x.text).join(', ') || 'Không có Tứ Hóa lưu niên tại cung này.') +
      '</p></section>',
  );
  emit('<section><small>Tam phương tứ chính</small>');
  for (const j of [...p.trine, p.oppositeBranch])
    emit('<p>' + (j === p.oppositeBranch ? 'Xung chiếu' : 'Tam hợp') + ' · ' + proof(c.palaces[j]) + '</p>');
  emit('</section></details><a href="#dau">Về đầu trang ↑</a></section>');
}
const annual = book[5][1][held.a.age - age];
emit(
  '<section id="nam"><small>Chương 5 · Trích đoạn</small><h2>' +
    annual.title +
    '</h2><article>' +
    paragraphs(book[5][2]) +
    paragraphs(annual.text) +
    '<aside>Căn cứ · ' +
    annual.note +
    '</aside></article></section>',
);
emit(
  '<footer><span>ZIVYRA · R43 · Bản thử tham khảo văn hóa, chưa thẩm định.</span><a href="#dau">Về đầu trang ↑</a></footer></main></html>',
);
