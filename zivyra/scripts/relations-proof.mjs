import { ids } from '../web/essays.mjs';
import { vn } from '../web/labels.mjs';
import { relation } from '../web/month-relations.mjs';

console.log(`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tháng và năm · ZIVYRA</title><style>
body{color:#f7f0df;background:#100e0d;margin:auto;max-width:920px;padding:5vw;font:17px/1.7 system-ui}
h1,h2{font:normal clamp(30px,5vw,46px)/1.2 Georgia,serif}h2{font-size:30px}small,summary,a{color:#efd190}
nav{display:flex;gap:9px;flex-wrap:wrap;margin:26px 0}a{padding:6px 12px;text-decoration:none;border:1px solid #644d30;border-radius:7px}
a:hover,a:focus{background:#4d371c}section{padding:8px 0 30px}section:target h2{color:#f7ce75}
details{padding:16px;margin:12px 0;border:1px solid #463823;border-radius:10px;background:#1b1814}summary{cursor:pointer;font-weight:600}
p{padding-top:14px;border-top:1px solid #41372b}section>a{display:inline-block;margin-top:9px}
</style><main id="top"><small>ZIVYRA　·　ĐỐI CHIẾU R48</small>
<h1>Đọc vận tháng trong vận năm</h1>
Chọn cung tiểu hạn năm rồi mở từng cung tháng. Hai cung tam hợp cách cung năm bốn vị trí về mỗi phía. Cung xung chiếu nằm đối diện, cách sáu vị trí. Mỗi mục dùng bốn tuổi mụ giả định để minh họa. Các đoạn cùng nhóm cung có thể dùng chung ví dụ.
<nav>${ids.map((id,i)=>'<a href="#c'+i+'">'+vn(id)+'</a>').join('')}</nav>`);
ids.forEach((id,i)=>{
  const annual = { id, branch:i };
  console.log('<section id="c'+i+'"><h2>Tiểu hạn tại '+vn(id)+'</h2>');
  for(const distance of [4,8,6]){
    const j=(i+distance)%12;
    const p={id:ids[j],branch:j,oppositeBranch:(j+6)%12,trine:[(j+4)%12,(j+8)%12]};
    console.log('<details'+(distance===4?' open':'')+'><summary>'+vn(p.id)+(distance===6?' · Xung chiếu':' · Tam hợp')+'</summary>');
    for(const age of [14,26,44,68]) console.log('<p>'+relation(p,annual,age,2027)+'</p>');
    console.log('</details>');
  }
  console.log('<a href="#top">Chọn cung khác ↑</a></section>');
});
console.log('</main></html>');
