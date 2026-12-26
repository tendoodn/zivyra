/** R01 policy boundary only. No calendar conversion or chart generation. */
export function validateBirth(input) {
  if (!input || typeof input !== 'object') throw new Error('Thiếu thông tin sinh');
  const {calendar,year,month,day,clockHour,clockMinute,unknownTime,genderForChart,utcOffsetMinutes,longitude,lateZi,leapPolicy,trueSolar,leapMonth} = input;
  const integer = (v,min,max) => Number.isInteger(v) && v>=min && v<=max;
  if (!['solar','lunar-vn','lunar-cn-reference'].includes(calendar)) throw new Error('Chưa xác định loại lịch');
  if (!integer(year,1900,2050)||!integer(month,1,12)||!integer(day,1,31)) throw new Error('Ngày ngoài phạm vi');
  if (calendar==='solar') {
    const date = new Date(Date.UTC(year,month-1,day));
    if (date.getUTCFullYear()!==year||date.getUTCMonth()!==month-1||date.getUTCDate()!==day) throw new Error('Ngày dương lịch không tồn tại');
    if (leapMonth===true) throw new Error('Tháng nhuận âm lịch không áp dụng cho dương lịch');
  } else if (day>30 || typeof leapMonth!=='boolean') throw new Error('Cần ngày âm và trạng thái tháng nhuận rõ ràng');
  if (!['male','female'].includes(genderForChart)) throw new Error('Thiếu tham số giới tính theo quy tắc');
  if (typeof unknownTime !== 'boolean' || unknownTime) throw new Error('Chưa biết giờ sinh: không lập lá số duy nhất');
  if (!integer(clockHour,0,23)||!integer(clockMinute,0,59)) throw new Error('Giờ sinh không hợp lệ');
  if (!integer(utcOffsetMinutes,-720,840)) throw new Error('Phải xác nhận múi giờ theo ngày sinh');
  if (typeof trueSolar !== 'boolean') throw new Error('Phải chọn quy tắc hiệu chỉnh giờ');
  if (longitude!==undefined && (!Number.isFinite(longitude)||longitude < -180 || longitude > 180)) throw new Error('Kinh độ không hợp lệ');
  if (trueSolar && longitude===undefined) throw new Error('Thiếu kinh độ để hiệu chỉnh');
  if (!['next-day','current-day'].includes(lateZi)||!['split','prev-month','next-month','origin-month'].includes(leapPolicy)) throw new Error('Phải chọn trường phái rõ ràng');
  return Object.freeze({calendar,year,month,day,clockHour,clockMinute,genderForChart,utcOffsetMinutes,longitude,lateZi,leapPolicy,trueSolar,leapMonth,
    engineStatus:'HOLD_UNVERIFIED',calendarStatus:calendar==='lunar-vn'?'HOLD_VN_CALENDAR':'HOLD_ENGINE_PARITY'});
}
