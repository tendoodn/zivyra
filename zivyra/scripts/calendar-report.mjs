import { solarGate } from '../src/solar-gate.mjs';
import { solarClock } from '../src/solar-clock.mjs';
// Build a self-contained aid for QA, outside web/ and dist/. No data fetches.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const rows = (name) =>
  readFileSync(new URL('../evidence/r28/' + name + '.csv', import.meta.url), 'utf8')
    .trim()
    .split('\n')
    .slice(1)
    .map((row) => row.split(','));
const changes = readFileSync(new URL('../evidence/r32/midnight.csv',import.meta.url),'utf8').trim().split('\n').slice(1).map(line=>line.split(','));
assert.equal(changes.length,80);
const spring = readFileSync(new URL('../evidence/r34/spring.csv',import.meta.url),'utf8').trim().split('\n').slice(1).map(line=>line.split(','));
assert.equal(spring.length,375);
const spans = rows('gaps');
const years = rows('calendar').filter(([p, m, y]) => p === 'VN' && m === 'split' && y !== 'TOTAL');
const audit = new Map();
const start = '1976-01-01',
  end = '2050-12-31';
const day = 86400000;
assert.equal(years.length, 75);
assert.equal(spans.length, 61);
let prev = '';
for (const [a, b, size, flags] of spans) {
  assert.match(flags, /^(?:jiazi|month|day)(?:\+(?:month|day))*$/);
  assert.ok(a > prev && a >= start && b >= a && b <= end);
  for (const iso of [a, b]) assert.equal(new Date(iso).toISOString().slice(0, 10), iso);
  assert.equal((Date.parse(b) - Date.parse(a)) / day + 1, Number(size));
  prev = b;
  for (let t = Date.parse(a); t <= Date.parse(b); t += day) {
    const y = new Date(t).getUTCFullYear();
    const counts = audit.get(y) || [0, 0, 0, 0];
    counts[0]++;
    ['jiazi', 'month', 'day'].forEach((key, i) => {
      if (flags.split('+').includes(key)) counts[i + 1]++;
    });
    audit.set(y, counts);
  }
}
const data = years.map((row, i) => {
  const [y, days, same, different, ...rest] = row.slice(2).map(Number);
  assert.equal(y, i + 1976);
  assert.equal(days, (Date.UTC(y + 1, 0) - Date.UTC(y, 0)) / day);
  assert.equal(days, same + different);
  assert.deepEqual([different, ...rest.slice(0, 3)], audit.get(y) || [0, 0, 0, 0]);
  return different;
});
assert.equal(
  data.reduce((a, b) => a + b),
  929,
);
const gates = readFileSync(new URL('../evidence/r31/gates.csv',import.meta.url),'utf8').trim().split('\n').slice(1).map((line,i)=>{
  const [y,m,name,...fields]=line.split(',');
  assert.equal((+y-1976)*12 + Number(m)-1,i);
  assert.ok(fields.every(f=>Number.isInteger(Number(f))));
  return [+y,+m,name,...fields.slice(0,5).map(Number)];
});
assert.equal(gates.length,900);
const payload = JSON.stringify({ spans, data, gates }).replaceAll('<', '\\u003c');
console.log(`<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><title>Đối chiếu lịch Việt · ZIVYRA R47</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';script-src 'unsafe-inline';base-uri 'none';form-action 'none'">
<style>
*{box-sizing:border-box}body{background:radial-gradient(ellipse at 90% 0,#30261966,transparent 53%),#0e0d0c;color:#f3ecdb;font:16px/1.55 system-ui,sans-serif;margin:0;color-scheme:dark}
main{width:min(950px,92%);margin:4vh auto}header{display:flex;justify-content:space-between;color:#dfbf7e;font:13px monospace;letter-spacing:.14em;border-bottom:1px solid #5c4c35;padding:15px 0}
h1,h2{font-family:Georgia,serif;line-height:1.18;margin-bottom:12px}h1{font-size:clamp(32px,5vw,52px)}h2{font-size:26px;margin-top:36px}p,footer{color:#c6bba9;max-width:78ch}
section{background:#191610;border:1px solid #645237;border-radius:12px;padding:20px;display:grid;grid-template-columns:1fr 2fr;gap:18px;align-items:center;margin:26px 0}
select{display:block;width:100%;margin-top:6px;font-size:15px!important}input,button,select{background:#141311;border:1px solid #756342;border-radius:7px;color:inherit;font:inherit;padding:10px;max-width:100%}
input{display:block;width:100%;margin-top:6px}button,select{cursor:pointer}button:hover,button:focus,button[aria-pressed=true]{border-color:#ffe1a1;outline:2px solid #ffe1a1}
output strong{display:block;color:#efbc7b}output.good strong{color:#9ed8c5}
#grid{display:grid;grid-template-columns:repeat(15,1fr);gap:5px;margin:12px 0}
#grid button{font-size:14px;padding:7px 0;color:#fff6e9;border:1px solid #ffffff1c}
#grid button b{display:block;font-size:16px}#grid button[aria-pressed=true]{outline:2px solid #ffdc89}
table{width:100%;border-collapse:collapse;text-align:left}th,td{padding:10px 2px;border-bottom:1px solid #433b2e}th{color:#dabc85}
footer{font-size:14px;margin:30px 0 60px}label{color:#e0c893}
@media(max-width:780px){#grid{grid-template-columns:repeat(8,1fr)}section{grid-template-columns:1fr}}
@media(max-width:520px){#grid{grid-template-columns:repeat(5,1fr)}table{font-size:13px}th,td{padding:9px 1px}header{letter-spacing:.07em}}
</style></head>
<body><main><header><span>✦ ZIVYRA</span><span>R47 · KIỂM TRA LỊCH</span></header>
<h1>Khi nào hai lịch khác nhau?</h1>
<p>Trong 27.394 ngày từ 1976 đến 2050, có <b>929 ngày</b> mà năm can chi, tháng hoặc ngày âm của lịch Việt khác chỉ mục Ouranic. Cả hai bên đều chuyển sang tháng kế tiếp từ ngày 16 của tháng nhuận.</p>
<section><div><label for="date">Chọn ngày dương lịch<input type="date" id="date" autocomplete="off" min="${start}" max="${end}" value="1985-01-21"></label>
<label for="zi">Cách xác định ngày<select id="zi">
<option value="day">Trước 23 giờ</option>
<option value="keep">23 giờ · giữ ngày</option>
<option value="next">23 giờ · sang hôm sau</option>
<option value="sun">Thử giờ mặt trời</option>
</select></label>
<div id="solar" hidden>
<label for="time">Giờ đồng hồ · UTC+7<input id="time" type="time" value="00:05" autocomplete="off"></label>
<label for="lon">Kinh độ mẫu · độ Đông<select id="lon"><option>102</option><option selected>105</option><option>110</option></select></label>
<label for="rule">Nếu giờ mặt trời từ 23 giờ<select id="rule"><option value="keep">Giữ ngày</option><option value="next">Sang hôm sau</option></select></label>
</div></div>
<output id="answer" for="date zi" aria-live="polite"></output></section>
<h2>Giờ mặt trời lúc chuyển tiết</h2>
<p>Chọn một trong 900 mốc tiết từ 1976 đến 2050. So giờ ở ba kinh độ vào cùng một phút. Giờ mặt trời không làm thay đổi thời điểm chuyển tiết.</p>
<section id="term"><div>
<label for="tyear">Năm dương lịch</label><select id="tyear"></select>
<label for="tmonth">Tiết mở tháng</label><select id="tmonth"></select>
<label for="toffset">So với phút đầu của ZIVYRA</label><select id="toffset"><option value="-2">Trước 2 phút</option><option value="-1">Trước 1 phút</option><option selected value="0">Phút đầu</option><option value="1">Sau 1 phút</option><option value="2">Sau 2 phút</option></select>
</div><output id="tresult" aria-live="polite"></output></section>
<label for="change">80 lượt qua nửa đêm ở kinh độ mẫu</label>
<select id="change" style="width:100%"><option value="">Chọn một lần đổi ngày</option></select>
<p>Thử đổi ngày lúc 0 giờ và lúc 23 giờ. Trong 80 lượt này, hiệu chỉnh làm đổi ngày âm ở quy ước 0 giờ. Nếu tính sang ngày mới từ 23 giờ, cả hai phía nửa đêm đều thuộc cùng một ngày an sao. Thời điểm giao tiết vẫn giữ nguyên.</p>
<h2>Số ngày khác nhau theo năm</h2>
<p>Ô càng đậm màu hổ phách, số ngày lệch càng nhiều. Chọn năm để lọc các khoảng bên dưới. Chọn lại để xem toàn bộ.</p>
<div id="grid"></div>
<h2 id="count"></h2>
<button id="reset" type="button">Xem cả 61 khoảng</button>
<table><thead><tr><th>Từ ngày</th><th>Đến hết</th><th>Số ngày</th><th>Phần lệch</th></tr></thead><tbody id="rows"></tbody></table>
<footer>Bản kiểm tra ngoại tuyến · Không gửi hoặc lưu ngày nhập. Chế độ giờ mặt trời dùng xấp xỉ NOAA với kinh độ mẫu tại UTC+7. Dừng trong vòng hai phút quanh ranh giờ chi hoặc ngày. Bảng năm và danh sách bên trên luôn theo ngày lịch dùng để tra. Trùng lịch chưa đủ để kết luận trùng lá số hay lời luận. Nguồn đối chiếu gồm lịch Việt UTC+7, Hồ Ngọc Đức và chỉ mục Ouranic · 王多鱼AI · final-edition.</footer>
</main><script>
${solarClock.toString()}
${solarGate.toString()}
const {spans,data,gates}=${payload};
const byId=id=>document.getElementById(id);
const fmt=s=>s.split('-').reverse().join('/');
const names=s=>s.split('+').map(k=>({jiazi:'năm can chi',month:'tháng',day:'ngày'})[k]).join(', ');
const make=(name,txt)=>{const el=document.createElement(name);el.textContent=txt;return el};
const input=byId('date'), answer=byId('answer');
function inspect(){
 let d=input.value;
 let mode=byId('zi').value;
 byId('solar').hidden=mode!=='sun';
 let summary='';
 answer.className='';
 if(!d||!input.validity.valid){answer.textContent='Chọn ngày hợp lệ trong giai đoạn 1976–2050.';return}
 if(mode==='sun'){
  if(!byId('time').value||!byId('time').validity.valid){answer.textContent='Nhập giờ và phút hợp lệ.';return}
  const [year,month,day]=d.split('-').map(Number);
  const [clockHour,clockMinute]=byId('time').value.split(':').map(Number);
  let c;
  try{c=solarClock({year,month,day},{clockHour,clockMinute,longitude:Number(byId('lon').value),utcOffsetMinutes:420})}
  catch(e){answer.textContent=e.message.replace('HOLD: ','Dừng tra cứu · ');return}
  d=new Date(Date.parse(d)+c.dayOffset*86400000).toISOString().slice(0,10);
  if(d<'1976-01-01'||d>endDate){answer.textContent='Ngày sau hiệu chỉnh ngoài phạm vi 1976–2050. Dừng tra cứu.';return}
  summary='Giờ mặt trời xấp xỉ '+[c.hour,c.minute,c.second].map(n=>String(n).padStart(2,'0')).join(':')+' · '+fmt(d);
  mode=c.hour===23?byId('rule').value:'day';
 }
 const localDate=d;
 if(mode==='next'){
  if(d===endDate){answer.textContent='Đổi ngày sẽ sang 01/01/2051, ngoài phạm vi đã kiểm. Dừng tra cứu.';return}
  d=new Date(Date.parse(d)+86400000).toISOString().slice(0,10);
 }
 const match=spans.find(([a,b])=>a<=d&&d<=b);
 if(match)answer.replaceChildren(make('strong','Khác '+names(match[3])),'Từ '+fmt(match[0])+' đến hết '+fmt(match[1])+'. Cần đối chiếu lịch trước khi tra cứu.');
 else{answer.className='good';answer.replaceChildren(make('strong','Trùng cả ba thành phần lịch'),'Chưa so vị trí sao hoặc nội dung luận giải.')}
 if(summary)answer.prepend(make('div',summary));
 if(mode!=='day'){
  const prefix=make('div','Ngày tra '+fmt(d));
  answer.prepend(prefix);
  if(localDate!==endDate){
   const other=mode==='keep'?new Date(Date.parse(d)+86400000).toISOString().slice(0,10):localDate;
   const alt=spans.find(([a,b])=>a<=other&&other<=b);
   answer.append(make('div',(mode==='keep'?'Nếu sang hôm sau':'Nếu giữ ngày')+' ('+fmt(other)+') · '+(alt?'khác '+names(alt[3]):'trùng cả ba thành phần')+'.'));
  } else answer.append(make('div','Nếu sang hôm sau, ngày tra sẽ vượt phạm vi đã kiểm.'));
 }
}
const endDate='2050-12-31';for(const key of ['zi','rule','lon','time'])byId(key).addEventListener('input',inspect);input.addEventListener('input',inspect);inspect();
let active=0;
function show(y){
 active=y;
 const table=byId('rows');table.replaceChildren();
 let count=0;
 for(const [lo,hi,,fields] of spans){
  if(y&&(+hi.slice(0,4)<y||+lo.slice(0,4)>y))continue;
  const a=y&&lo<y+'-01-01'?y+'-01-01':lo;
  const b=y&&hi>y+'-12-31'?y+'-12-31':hi;
  const days=(Date.parse(b)-Date.parse(a))/86400000+1;
  const tr=document.createElement('tr');
  for(const v of [fmt(a),fmt(b),days,names(fields)])tr.append(make('td',v));
  table.append(tr);count+=days;
 }
 byId('count').textContent=(y?'Năm '+y:'1976–2050')+' · '+count+' ngày khác nhau';
 for(const el of byId('grid').children)el.setAttribute('aria-pressed',String(+el.dataset.year===y));
}
data.forEach((n,i)=>{
 const y=1976+i,b=make('button',y);
 b.append(make('b',n));b.dataset.year=y;
 b.style.background=n?'rgba(187,113,34,'+(.19+.66*n/94)+')':'#1b1b19';
 b.setAttribute('aria-label','Năm '+y+' có '+n+' ngày lệch');
 b.onclick=()=>show(y===active?0:y);byId('grid').append(b)
});
byId('reset').onclick=()=>show(0);show(0);
const springRows=${JSON.stringify(spring)};
const yearBox=byId('tyear'),monthBox=byId('tmonth'),offsetBox=byId('toffset');
for(let y=1976;y<=2050;y++)yearBox.add(new Option(y,y));
for(const [,m,name] of gates.slice(0,12))monthBox.add(new Option(name,m));
yearBox.value='2014';monthBox.value='3';
function showTerm(){
 const [year,month,name,a,b,c,near,split]=gates[(+yearBox.value-1976)*12+Number(monthBox.value)-1];
 const clock=(Math.ceil(a/60)+Number(offsetBox.value))*60;
 const time=t=>new Date(t*1000).toISOString().slice(11,19);
 const stamp=t=>Math.floor(t/86400)+1+'/'+month+' · '+time(t);
 const result=byId('tresult');
 result.replaceChildren(make('strong',name+' · '+stamp(clock)+' UTC+7'));
 if(month===2){
   const [,tet,,,lunarYear,solarYear]=springRows.find(([y,,s])=>+y===year && +s===clock);
   result.append(make('p','Tết '+tet+'/'+year+' · Năm âm lịch '+lunarYear+' · Năm theo Lập Xuân '+solarYear+'. '+(lunarYear===solarYear?'Hai mốc đang cho cùng năm.':'Hai năm khác nhau vì Tết đổi lúc 0 giờ, còn trụ năm đổi lúc giao tiết.')));
 }
 [a,b,c].forEach((t,i)=>result.append(make('div',['ZIVYRA','Lunar JS','ERFA'][i]+' · '+stamp(t)+(t<=clock?' · đã qua':' · chưa qua'))));
 result.append(make('p',(split?'Khác phút đầu. ':'Cùng phút đầu. ')+(near?'Có mốc cách ranh giờ chi không quá 5 phút.':'')),make('strong','Giờ mặt trời xấp xỉ'));
 for(const r of solarGate({year,month},clock)){
  const text=r.branch===null?'Sát ranh ±2 phút, tạm dừng':time(clock+r.shift)+(r.dayOffset<0?' hôm trước':r.dayOffset>0?' hôm sau':'')+' · giờ '+'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ')[r.branch];
  result.append(make('div',r.longitude+'° Đông · '+text));
  if(r.dayOffset){
   const match=changes.find(([y,m,,s,l])=>+y===year && +m===month && +s===60*Number(offsetBox.value) && +l===r.longitude);
   const lunarDate=t=>{const [y,m,d,leap]=t.split('/');return d+'/'+m+'/'+y+(+leap?' nhuận':'')};
   result.append(make('p','Ngày âm sau hiệu chỉnh nếu đổi lúc 0 giờ là '+lunarDate(match[9])+', nếu đổi lúc 23 giờ là '+lunarDate(match[10])+'.'));
  }
 }
}
const changes=${JSON.stringify(changes)}, choice=byId('change');
changes.forEach(([y,m,t,s,l],i)=>choice.add(new Option(t+' '+y+' · '+s/60+' phút · '+l+'°Đ',i)));
choice.onchange=()=>{
 if(choice.value==='')return;
 const [y,m,,s]=changes[choice.value];
 yearBox.value=y;monthBox.value=m;offsetBox.value=s/60;showTerm();
 byId('term').scrollIntoView({block:'center'});
};
for(const el of [yearBox,monthBox,offsetBox])el.onchange=()=>{choice.value='';showTerm()};
showTerm();
</script></body></html>`);
