import assert from 'node:assert/strict';
import { generateChart } from '../src/engine.mjs';
import { chapters } from '../src/interpretation.mjs';
import { life } from '../web/books.mjs';
const charts = [1984, 1985, 2007, 1992, 1998].map((year, i) =>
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
import {nextMonths} from '../src/almanac.mjs';
const dates=nextMonths(Date.UTC(2025,4,29));
const c=charts[0], book=life(c,chapters(c),2026-c.normalized.effective.year,dates);
const rows=book[6][1];
assert.equal(rows.length,12);
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;');
console.log(`<!doctype html><html lang="vi"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Qua tháng nhuận · Zivyra</title><style>
body{max-width:740px;margin:auto;padding:6vw 5vw 25vh;background:#100e0d;color:#ede6d8;font:18px/1.68 Georgia,serif}small,a,summary{color:#eecb83;font:600 15px/1.5 system-ui}h1{font-size:clamp(32px,6vw,50px);line-height:1.15}nav{display:flex;gap:8px;flex-wrap:wrap}a{display:inline-block;padding:9px 12px;background:#322819;border-radius:6px;text-decoration:none}article,details{padding:20px;margin-top:22px;border:1px solid #493c29;background:#191613;border-radius:12px}article:target,details:target{border-color:#e8b655}p{white-space:pre-line}summary{cursor:pointer}h2{font-size:23px;line-height:1.4}aside{font:14px/1.6 system-ui;color:#c4b8a7;margin-bottom:1rem}</style>
<small id="top">ZIVYRA · R48 · LỊCH VIỆT</small><h1>Qua tháng Sáu nhuận đến Tết Bính Ngọ</h1>
<p>Mẫu nam sinh 17/02/1984, 12 giờ tại Việt Nam. Lấy ngày 29/05/2025 làm mốc để xem 12 tháng âm kế tiếp. Tháng Sáu chính và tháng Sáu nhuận đi cùng một cung. Qua Tết, tuổi mụ và tiểu hạn đổi theo năm mới.</p><aside>Phép an nguyệt hạn đang thử nghiệm. Các đoạn dưới trích từ sách mẫu, dùng để chiêm nghiệm.</aside>
<nav>${dates.map((d,i)=>'<a href="#m'+i+'">'+d.month+'/'+d.year+(d.leapMonth?' nhuận':'')+'</a>').join('')}</nav>`);
rows.forEach((r,i)=>{
 const d=dates[i],j=d.year-2025;
 assert.deepEqual(r.jump,[5,j]);
 console.log(`<article id="m${i}"><small>${d.year-1983} tuổi mụ</small><h2>${esc(r.title)}</h2><p>${esc(r.text)}</p><aside>${esc(r.note)}</aside><a href="#y${j}">Xem năm ${d.year} ↓</a> <a href="#top">Mục lục ↑</a></article>`);
});
for(const [j,r] of book[5][1].slice(0,2).entries())console.log(`<details open id="y${j}"><summary>${esc(r.title)}</summary><p>${esc(r.text)}</p><a href="#top">Về mục lục ↑</a></details>`);
const full=life(c,chapters(c),2026-c.normalized.effective.year)[6][1];
assert.equal(full.length,13);
console.log("<h2>Chọn riêng năm 2025 · 13 tháng âm lịch</h2>"+full.map(r=>"<details><summary>"+esc(r.title)+"</summary><p>"+esc(r.text)+"</p><aside>"+esc(r.note)+"</aside></details>").join(""));
console.log('</html>');
