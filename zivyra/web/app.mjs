import {BRANCH_VN,STEM_VN,vn} from './labels.mjs';
const $=id=>document.getElementById(id), form=$('birth'), fields=form.elements;
let worker=null, timer=null;
const node=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;};
const fmt=d=>[d.day,d.month,d.year].join('/');

function showDetail(p){const detail=$('detail');detail.replaceChildren(node('h3',vn(p.id)+' · '+STEM_VN[p.stem]+' '+BRANCH_VN[p.branch]));
  for(const s of p.stars){detail.append(node('p',vn(s.id)+[vn(s.brightness),s.transformation?'Hóa '+vn(s.transformation):''].filter(Boolean).map(x=>' · '+x).join('')));}
  if(p.borrowedStars.length)detail.append(node('p','Mượn đối cung: '+p.borrowedStars.map(vn).join(', ')));
  detail.append(node('p','Đại hạn: '+p.decade.join('–')));}
function render(c){
  $('placeholder').hidden=true;$('result').hidden=false;$('clear').hidden=false;$('status').textContent='Đã tạo lá số tham chiếu.';
  const n=c.normalized;
  $('normalized').textContent='Dương '+fmt(n.solar)+' · Ngày an sao '+fmt(n.adjustedSolar)+' · Âm '+fmt(n.lunar)+(n.lunar.leapMonth?' (nhuận)':'')+' · Giờ '+BRANCH_VN[n.branch]+' · '+(n.calendarProfile==='CN_REFERENCE'?'Lịch Trung Quốc tham chiếu':'Lịch Việt UTC+7 thử nghiệm')+' · Quy tắc giờ Tý: '+(n.lateZi==='next-day'?'sang ngày':'giữ ngày')+(n.lunar.leapMonth?' · Tháng an sao '+n.effective.month+(n.effective.leapMonth?' nhuận':''):'');
  const board=$('board');board.replaceChildren();const center=node('div',undefined,'center');center.append(node('strong',STEM_VN[c.yearStem]+' '+BRANCH_VN[c.yearBranch]),node('p',vn(c.fiveElementsClass)),node('span','Mệnh chủ: '+vn(c.soul)),node('span','Thân chủ: '+vn(c.body)));board.append(center);
  for(const p of c.palaces){
    const b=node('button',undefined,'palace'+(p.isMenh?' menh':''));b.type='button';b.dataset.branch=p.branch;b.setAttribute('aria-pressed','false');
    b.append(node('span',vn(p.id)+(p.isThan?' · Thân':''),'palace-title'),node('span',STEM_VN[p.stem]+' '+BRANCH_VN[p.branch]+' · '+p.decade.join('–'),'palace-meta'));
    const majors=p.stars.filter(s=>s.type==='major');for(const s of majors)b.append(node('span',vn(s.id)+(s.transformation?' · '+vn(s.transformation):''),'star'));
    if(!majors.length)b.append(node('span','Vô chính diệu','palace-meta'));
    b.addEventListener('click',()=>{for(const x of board.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));showDetail(p);});board.append(b);
  }
  board.querySelector('.menh').click();
}
function stop(){if(worker)worker.terminate();worker=null;clearTimeout(timer);form.querySelector('button[type=submit]').disabled=false;}
function clearResult(){stop();$('result').hidden=true;$('clear').hidden=true;$('placeholder').hidden=false;$('board').replaceChildren();$('detail').replaceChildren();$('normalized').textContent='';$('status').textContent='Chưa có lá số. Điền thông tin để bắt đầu.';$('error').hidden=true;}
function fail(message){stop();$('error').textContent=message;$('error').hidden=false;$('status').textContent='Chưa lập được lá số.';}
fields.calendar.addEventListener('change',()=>{$('leap-row').hidden=fields.calendar.value==='solar';if(fields.calendar.value==='solar')fields.leapMonth.checked=false;fields.utcOffsetMinutes.value='';});
fields.unknownTime.addEventListener('change',()=>{for(const key of ['clockHour','clockMinute'])fields[key].disabled=fields.unknownTime.checked;});
$('clear').addEventListener('click',()=>{clearResult();form.reset();fields.calendar.dispatchEvent(new Event('change'));fields.unknownTime.dispatchEvent(new Event('change'));});
form.addEventListener('submit',e=>{e.preventDefault();clearResult();if(fields.unknownTime.checked){fail('Chưa biết giờ sinh: không thể lập một lá số duy nhất.');return;}
  const data={calendar:fields.calendar.value,year:Number(fields.year.value),month:Number(fields.month.value),day:Number(fields.day.value),clockHour:Number(fields.clockHour.value),clockMinute:Number(fields.clockMinute.value),genderForChart:fields.genderForChart.value,utcOffsetMinutes:Number(fields.utcOffsetMinutes.value),unknownTime:false,trueSolar:false,leapMonth:fields.leapMonth.checked,lateZi:fields.lateZi.value,leapPolicy:fields.leapPolicy.value};
  try{worker=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});form.querySelector('button[type=submit]').disabled=true;$('status').textContent='Đang an sao trên thiết bị…';worker.onmessage=({data})=>{stop();if(data.ok)render(data.chart);else fail(data.message);};worker.onerror=()=>fail('Engine không hoạt động. Hãy thử lại.');timer=setTimeout(()=>fail('Engine quá thời gian xử lý.'),15000);worker.postMessage(data);}catch{fail('Không thể khởi động engine.');}
});
