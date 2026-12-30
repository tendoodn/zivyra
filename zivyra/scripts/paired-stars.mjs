// Self-contained review copy. All charts are synthetic, on the same VN profile as the application.
import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { names } from '../src/vn-tables.mjs';
import { majors, proof } from '../web/reading.mjs';
import { jointReading, conjunctions, axisReading } from '../web/synthesis.mjs';
import { mainPoint, weighing } from '../web/essays.mjs';
const cases = new Map();
for (let day = 1; day <= 28; day++) {
  const c = generateChart({
    profile: 'vn',
    calendar: 'solar',
    year: 1994,
    month: 8,
    day,
    clockHour: 10,
    clockMinute: 30,
    genderForChart: 'female',
    unknownTime: false,
    utcOffsetMinutes: 420,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy: 'split',
  });
  for (const p of c.palaces) {
    const stars = majors(p);
    if (stars.length !== 2) continue;
    const key = stars
      .map((s) => s.ref)
      .sort((a, b) => a - b)
      .join(',');
    const opposite = c.palaces[p.oppositeBranch];
    const borrowed = !majors(opposite).length;
    if (!cases.has(key) || (!cases.get(key).borrowed && borrowed))
      cases.set(key, { c, p, opposite, day, borrowed });
  }
}
assert.equal(cases.size, 24);
const escape = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const say = (t) => console.log(escape(t));
console.log(`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hai sao cùng cung · ZIVYRA</title><style>
*{box-sizing:border-box}body{background:#100f0e;color:#f7f1e4;margin:0;font:17px/1.7 system-ui,sans-serif}main{width:min(100% - 32px,850px);margin:48px auto 16vh}header,section{border-top:1px solid #634a2b;padding:26px 0}small,nav a,a{color:#ecc784}small{font:600 .8rem/1.6 system-ui;letter-spacing:.15em;text-transform:uppercase}h1,h2,h3{margin:10px 0;letter-spacing:-.035em;line-height:1.25}h1{font-size:clamp(2.1rem,5vw,3.4rem)}nav{display:flex;flex-wrap:wrap;gap:8px}nav a{background:#201b13;border-radius:8px;padding:8px 16px;text-decoration:none;border:1px solid #665331}a:hover,summary:hover{color:#fff}details{overflow-wrap:anywhere;background:#191714;border:1px solid #473b2d;border-radius:12px;padding:18px;margin-block:14px}summary{cursor:pointer;font-weight:650}aside{color:#c8bfaf;font-size:.91rem}h3{color:#f3d58c;font-size:1.15rem;margin-top:20px}p{margin:.5rem 0 1rem}details>p:first-of-type{font:1.24rem/1.65 Georgia,serif}details[open]{border-color:#c79751}summary:focus-visible,a:focus-visible{outline:2px solid #ecc784;outline-offset:3px}
</style><main id="top"><header><small>✦ Zivyra　 /　 Tử Vi　 /　 R39</small>
<h1>Hai sao cùng cung</h1><p>Chọn một chính tinh rồi mở từng cặp. Đọc lời bàn chung trước, sau đó xem hai sao ấy ở cung nào trên lá số mẫu. Khi đối cung vô chính diệu, phần cuối giải thích ảnh hưởng chiếu về.</p>
<aside>24 cặp đồng cung · Hồ sơ giả định nữ sinh tháng 8/1994, lúc 10 giờ 30, UTC+7. Ngày dương lịch ghi ở mỗi ví dụ. Lời bàn do ZIVYRA biên soạn, dùng để tham khảo văn hóa.</aside></header><nav>`);
for (let ref = 1; ref <= 6; ref++) console.log('<a href="#s' + ref + '">' + names[ref] + '</a>');
console.log('</nav>');
for (let ref = 1; ref <= 6; ref++) {
  const keys = Object.keys(conjunctions).filter((k) => k.startsWith(ref + ','));
  console.log('<section id="s' + ref + '"><small>' + keys.length + ' cặp</small><h2>' + names[ref] + '</h2>');
  for (const key of keys) {
    const { c, p, opposite, day, borrowed } = cases.get(key);
    const pair = key
      .split(',')
      .map((n) => names[n])
      .join(' và ');
    console.log('<details' + (key === '1,7' ? ' open' : '') + '><summary>' + pair + '</summary><p>');
    say(conjunctions[key]);
    console.log(
      '</p><aside>Ngày ' +
        day +
        '/8/1994 · ' +
        escape(proof(p)) +
        '</aside><h3>Lời luận tại cung tọa thủ</h3><p>',
    );
    say(mainPoint(c, p) + ' ' + weighing(c, p));
    console.log('</p><p>');
    say(axisReading(c, p));
    console.log('</p>');
    if (borrowed) {
      console.log('<h3>Khi chiếu về đối cung</h3><p>');
      say(jointReading(c, opposite));
      console.log('</p>');
    }
    console.log('</details>');
  }
  console.log('<a href="#top">Về đầu trang ↑</a></section>');
}
console.log('</main></html>');
