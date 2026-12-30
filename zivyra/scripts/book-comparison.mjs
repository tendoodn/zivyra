import { generateChart } from '../src/engine.mjs';
import { chapters } from '../src/interpretation.mjs';
import { life } from '../web/books.mjs';
const years = [1984, 1985, 2007, 1992, 1998];
const charts = years.map((year, i) =>
  generateChart({
    profile: 'vn',
    calendar: 'solar',
    year,
    month: 2,
    day: 17,
    clockHour: 12,
    clockMinute: 0,
    unknownTime: false,
    genderForChart: i ? 'female' : 'male',
    utcOffsetMinutes: 420,
    trueSolar: false,
    lateZi: 'next-day',
    leapPolicy: 'split',
  }),
);
// Offline editorial proof, exclusively artificial data. Highlight the shared text.
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const books = charts.map(c=>life(c,chapters(c),36)[2][1]);
const topics = [[0,'Tâm tính'],[4,'Công việc'],[8,'Tiền bạc'],[10,'Tình cảm']];
console.log(`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Một tình huống, năm lá số · Zivyra</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#100f10;color:#efe8da;font:18px/1.65 Georgia,serif}
main{max-width:780px;padding:5vw 5% 12vh;margin:auto}h1,h2{line-height:1.2;font-weight:normal}
h1{font-size:clamp(33px,6vw,52px)}h2{margin:3rem 0 1rem}
small,summary,nav,aside{font:15px/1.6 system-ui,sans-serif}small,a,summary{color:#edca80}nav{display:flex;flex-wrap:wrap;gap:1em}
details{border-top:1px solid #534635;padding:1rem 0}summary{cursor:pointer;font-weight:bold}
aside{color:#c8bead}p.shared{color:#b8afa5}p:not(.shared){border-left:2px solid #e4b66a;padding-left:1em}
@media print{body,p.shared,aside,small,summary,a{color:black;background:white}nav{display:none}}
</style><main id="top"><small>ZIVYRA　✦　SÁCH TRỌN ĐỜI　·　R37</small>
<h1>Một tình huống, năm lá số</h1>
<aside>Năm hồ sơ giả định cùng sinh ngày 17 tháng 2 dương lịch lúc 12 giờ tại Việt Nam. Mở từng mục để so sánh. Vạch vàng đánh dấu đoạn có câu chữ khác nhau giữa các mẫu. Một phần trong đoạn vẫn có thể dùng chung.</aside>
<nav>${topics.map(([i,name])=>'<a href="#s'+i+'">'+name+'</a>').join('')}</nav>`);
for(const [i,name] of topics){
  const parts=books.map(b=>b[i].text.split('\n\n'));
  console.log('<section id="s'+i+'"><h2>'+name+'</h2>');
  books.forEach((b,k)=>{
    const row=b[i];
    console.log('<details'+(k===0?' open':'')+'><summary>'+years[k]+(k?' · Nữ':' · Nam')+'　'+esc(row.title)+'</summary>');
    for(const para of parts[k]){
      const common=parts.every(arr=>arr.includes(para));
      console.log('<p class="'+(common?'shared':'variant')+'">'+esc(para)+'</p>');
    }
    console.log('<aside>Căn cứ · '+esc(row.note)+'</aside></details>');
  });
  console.log('<small><a href="#top">Về đầu trang ↑</a></small></section>');
}
console.log('</main></html>');
