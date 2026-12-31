import { ids } from '../web/essays.mjs';
import { vn } from '../web/labels.mjs';
import { meeting } from '../web/month-stages.mjs';

console.log(`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vận tháng theo tuổi · ZIVYRA</title>
<style>
body{background:#110f0e;color:#e9e2d6;max-width:1000px;margin:auto;padding:5vw;font:18px/1.65 system-ui}
small,span{color:#e1bf76;letter-spacing:.09em}h1,h2{font:normal clamp(32px,5vw,50px)/1.18 Georgia,serif;margin:.5em 0}
h2{font-size:32px}div{display:flex;flex-wrap:wrap;gap:8px;margin:30px 0}
a{padding:7px 13px;color:#e1bf76;border:1px solid #57442a;text-decoration:none;border-radius:6px}
a:hover,a:focus,section:target h2{color:white;background:#41331d}
article{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(330px,100%),1fr));gap:14px}
p{margin:0;padding:22px;background:#1d1915;border:1px solid #413626;border-radius:10px}
section{padding-top:30px}span{display:block;font-size:14px;margin-bottom:10px}
</style><main id="top"><small>ZIVYRA　 ·　 ĐỐI CHIẾU R48</small>
<h1>Khi cung tháng gặp tiểu hạn năm</h1>
Chọn một cung để đọc cùng một tình huống qua bốn lứa tuổi. Các ví dụ giả định dùng năm 2027 để minh họa cách viết. Tuổi mụ trong sách được tính từ năm sinh âm lịch của từng người.
<div>${ids.map((id,i)=>'<a href="#c'+i+'">'+vn(id)+'</a>').join('')}</div>`);
ids.forEach((id,i)=>console.log(`<section id="c${i}"><h2>${vn(id)}</h2><article>${[14,26,44,68].map((age,k)=>
  '<p><span>'+['Dưới 18','18 đến 34','35 đến 59','Từ 60'][k]+' tuổi mụ</span>'+meeting(id,age,2027)+'</p>').join('')}</article><div><a href="#top">Chọn cung khác ↑</a></div></section>`));
console.log('</main></html>');
