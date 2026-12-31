import {SearchMoonPhase, SearchSunLongitude, SunPosition} from 'astronomy-engine';
import lunar from 'lunar-javascript';
const {Solar,Lunar}=lunar;
const DAY=86400000;
export const CALENDAR_VERSION='astronomy-engine-2.1.19-vn07-civil-v1';
export const RANGE=Object.freeze([1976,2050]);
const mod=(x,n)=>((x%n)+n)%n;
const serial=(y,m,d)=>Date.UTC(y,m-1,d)/DAY;
const dateFromSerial=n=>{const d=new Date(n*DAY);return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate()};};
const localDay=(t,offset)=>Math.floor((t.date.getTime()+offset*60000)/DAY);
const validSolar=({year,month,day})=>Number.isInteger(year)&&Number.isInteger(month)&&Number.isInteger(day)&&month>=1&&month<=12&&day>=1&&day<=31&&Object.entries(dateFromSerial(serial(year,month,day))).every(([k,v])=>({year,month,day})[k]===v);
const requireRange=y=>{if(y<RANGE[0]||y>RANGE[1])throw new Error('HOLD: lịch Việt R02 chỉ hỗ trợ năm 1976–2050 theo quy ước UTC+7; lịch lịch sử chưa kiểm chứng.');};
export function shiftDay(d,delta){if(!validSolar(d)||!Number.isInteger(delta))throw new Error('Ngày không hợp lệ');return dateFromSerial(serial(d.year,d.month,d.day)+delta);}
const cache=new Map();
function cycle(year) {
  if(cache.has(year))return cache.get(year);
  const offset=420;
  const solstice=y=>localDay(SearchSunLongitude(270,new Date(Date.UTC(y,11,1)),31),offset);
  const firstSol=solstice(year), lastSol=solstice(year+1);
  const moons=[];
  let t=new Date(Date.UTC(year,10,1));
  for(let i=0;i<16;i++){
    const moon=SearchMoonPhase(0,t,35);
    if(!moon)throw new Error('HOLD: không tìm thấy sóc');
    moons.push(localDay(moon,offset)); t=new Date(moon.date.getTime()+DAY);
  }
  const indexAt=d=>moons.findIndex((s,i)=>s<=d&&moons[i+1]>d);
  const a=indexAt(firstSol),b=indexAt(lastSol);
  if(a<0||b<0||![12,13].includes(b-a))throw new Error('HOLD: chu kỳ tháng âm bất thường');
  const sector=d=>Math.floor(mod(SunPosition(new Date(d*DAY-offset*60000)).elon,360)/30);
  let leap=-1;
  if(b-a===13) {
    for(let i=a+1;i<b;i++)if(sector(moons[i])===sector(moons[i+1])){leap=i;break;}
    if(leap<0)throw new Error('HOLD: không xác định tháng nhuận');
  }
  let m=11,y=year;
  const months=[];
  for(let i=a;i<b;i++){
    if(i!==a&&i!==leap){m=m%12+1;if(m===1)y++;}
    const length=moons[i+1]-moons[i];
    if(length!==29&&length!==30)throw new Error('HOLD: độ dài tháng âm bất thường');
    months.push(Object.freeze({year:y,month:m,leapMonth:i===leap,start:moons[i],length}));
  }
  const result=Object.freeze(months);
  cache.set(year,result);
  return result;
}
export function solarToVn(d){
  if(!validSolar(d))throw new Error('Ngày dương không tồn tại');requireRange(d.year);
  const s=serial(d.year,d.month,d.day);
  const m=[...cycle(d.year-1),...cycle(d.year)].find(x=>s>=x.start&&s<x.start+x.length);
  if(!m)throw new Error('HOLD: không xác định ngày âm');
  return {year:m.year,month:m.month,day:s-m.start+1,leapMonth:m.leapMonth};
}
export function vnToSolar(d){
  if(!Number.isInteger(d.year)||!Number.isInteger(d.month)||!Number.isInteger(d.day)||typeof d.leapMonth!=='boolean')throw new Error('Ngày âm không hợp lệ');
  if(d.year<RANGE[0]-1||d.year>RANGE[1])throw new Error("HOLD: ngoài phạm vi lịch Việt");
  const m=[...cycle(d.year-1),...cycle(d.year)].find(x=>x.year===d.year&&x.month===d.month&&x.leapMonth===d.leapMonth);
  if(!m||d.day<1||d.day>m.length)throw new Error('Ngày hoặc tháng nhuận không tồn tại trong lịch Việt');
  const s=dateFromSerial(m.start+d.day-1);requireRange(s.year);return s;
}
export function solarToCn(d){
  if(!validSolar(d))throw new Error('Ngày dương không tồn tại');
  const l=Solar.fromYmd(d.year,d.month,d.day).getLunar();
  return {year:l.getYear(),month:Math.abs(l.getMonth()),day:l.getDay(),leapMonth:l.getMonth()<0};
}
export function cnToSolar(d){
  const l=Lunar.fromYmd(d.year,d.leapMonth?-d.month:d.month,d.day), s=l.getSolar();
  const result={year:s.getYear(),month:s.getMonth(),day:s.getDay()};
  if(JSON.stringify(solarToCn(result))!==JSON.stringify({year:d.year,month:d.month,day:d.day,leapMonth:d.leapMonth}))throw new Error('Ngày âm tham chiếu không tồn tại');
  return result;
}

export function lunarMonthsOfYear(year){
  requireRange(year);
  return [...cycle(year-1),...cycle(year)]
    .filter(m=>m.year===year&&m.start<=serial(RANGE[1],12,31))
    .map(({month,leapMonth})=>({year,month,leapMonth}));
}
