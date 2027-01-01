import { names } from '../src/vn-tables.mjs';
import { gateStars } from '../web/gate-stars.mjs';
const ids = names.slice(1,15);
console.log(`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tuần và Triệt · ZIVYRA</title><style>
body{color:#f7f0df;background:#100e0d;margin:auto;max-width:920px;padding:5vw;font:17px/1.7 system-ui}
h1,h2{font:normal clamp(30px,5vw,46px)/1.2 Georgia,serif}h2{font-size:30px}small,summary,a{color:#efd190}
nav{display:flex;gap:9px;flex-wrap:wrap;margin:26px 0}a{padding:6px 12px;text-decoration:none;border:1px solid #644d30;border-radius:7px}
a:hover,a:focus{background:#4d371c}section{padding:8px 0 30px}section:target h2{color:#f7ce75}
details{padding:16px;margin:12px 0;border:1px solid #463823;border-radius:10px;background:#1b1814}summary{cursor:pointer;font-weight:600}
p{padding-top:14px;border-top:1px solid #41372b}section>a{display:inline-block;margin-top:9px}
</style><main id="top"><small>ZIVYRA　·　ĐỐI CHIẾU R50</small>
<h1>14 chính tinh gặp Tuần và Triệt</h1>
Chọn sao để đọc ba thế án ngữ. Theo lối luận đang thử, Tuần thiên về sự chậm tỏ, Triệt thiên về chỗ phải đổi cách. Cần xem cùng chính tinh, các sao hội chiếu và hoàn cảnh thực. Đây là ví dụ tham khảo văn hóa.
<nav>${ids.map((id,i)=>'<a href="#c'+i+'">'+id+'</a>').join('')}</nav>`);
ids.forEach((id,i)=>{
  console.log('<section id="c'+i+'"><h2>'+id+'</h2>');
  for(const [tuan,triet,label] of [[true,false,'Tuần'],[false,true,'Triệt'],[true,true,'Cùng án ngữ']]){
    console.log('<details open><summary>'+label+'</summary><p>'+gateStars({stars:[{ref:i+1,type:'major'}],tuan,triet})+'</p></details>');
  }
  console.log('<a href="#top">Chọn sao khác ↑</a></section>');
});
console.log('</main></html>');
