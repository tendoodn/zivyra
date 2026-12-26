import {generateChart} from '../src/engine.mjs';
self.onmessage=({data})=>{try{self.postMessage({ok:true,chart:generateChart(data)});}catch(e){self.postMessage({ok:false,message:typeof e?.message==='string'&&e.message.startsWith('HOLD:')?e.message:'Không thể lập lá số với thông tin đã nhập. Kiểm tra ngày và quy tắc lịch.'});}};
