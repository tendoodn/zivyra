import { pairScenes } from '../web/gate-pairs.mjs';
import { names } from '../src/vn-tables.mjs';
const rows = Object.entries(pairScenes).map(([key, lines]) => ({
  title: key
    .split(',')
    .map((n) => names[n])
    .join(' · '),
  lines,
}));
console.log(`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>24 bộ đồng cung · ZIVYRA</title>
<style>
body{max-width:1100px;margin:auto;padding:4vw;color:#f8f1e6;background:#100e0d;font:17px/1.65 system-ui}
h1,h2{font:normal clamp(30px,4vw,46px)/1.2 Georgia,serif}h2{font-size:29px}
small,h3,a{color:#eac57a}small{letter-spacing:.12em}h3{font-size:18px;margin:0}
nav,article{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(225px,100%),1fr));margin:24px 0}
a,div{background:#191613;border:1px solid #493c2a;border-radius:9px}
a{text-decoration:none;padding:8px 12px;font-size:15px}div{padding:18px}
a:hover,a:focus{background:#4a361d}section:target h2{color:#eac57a}section{padding:18px 0 32px;border-top:1px solid #463723;break-inside:avoid}
@media print{nav,a{display:none}body,div,h3,small{background:white;color:black}}
</style><main id="top"><small>ZIVYRA　·　R50</small>
<h1>Hai chính tinh gặp Tuần, Triệt</h1>
Chọn một bộ sao để đọc ba cách luận. Tuần thường gợi điều cần thêm thời gian mới rõ. Triệt gợi một chỗ phải dừng hoặc đổi cách làm. Khi cùng án ngữ, cần xem điều gì phải sửa ngay và điều gì cần chờ. Các tình huống minh họa dùng để chiêm nghiệm. Chỉ áp dụng khi cả hai chính tinh cùng tọa thủ tại cung đang xét.
<nav>${rows.map(({ title }, i) => '<a href="#p' + i + '">' + title + '</a>').join('')}</nav>`);
rows.forEach(({ title, lines }, i) =>
  console.log(`<section id="p${i}"><small>BỘ ${String(i + 1).padStart(2, '0')} / 24</small>
<h2>${title}</h2><article>${lines.map((line, j) => '<div><h3>' + ['Tuần', 'Triệt', 'Tuần và Triệt'][j] + '</h3><p>' + line + '</p></div>').join('')}</article><a href="#top">Chọn bộ sao khác ↑</a></section>`),
);
console.log('</main></html>');
