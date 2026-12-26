import {names} from '../src/vn-tables.mjs';
export const BRANCH_VN='Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ');
export const STEM_VN='Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split(' ');
const pairs={...Object.fromEntries(names.map((v,i)=>['vn-'+i,v])),
'命宫':'Mệnh','兄弟':'Huynh Đệ','夫妻':'Phu Thê','子女':'Tử Tức','财帛':'Tài Bạch','疾厄':'Tật Ách','迁移':'Thiên Di','仆役':'Nô Bộc','官禄':'Quan Lộc','田宅':'Điền Trạch','福德':'Phúc Đức','父母':'Phụ Mẫu',
'紫微':'Tử Vi','天机':'Thiên Cơ','太阳':'Thái Dương','武曲':'Vũ Khúc','天同':'Thiên Đồng','廉贞':'Liêm Trinh','天府':'Thiên Phủ','太阴':'Thái Âm','贪狼':'Tham Lang','巨门':'Cự Môn','天相':'Thiên Tướng','天梁':'Thiên Lương','七杀':'Thất Sát','破军':'Phá Quân',
'左辅':'Tả Phù','右弼':'Hữu Bật','文昌':'Văn Xương','文曲':'Văn Khúc','天魁':'Thiên Khôi','天钺':'Thiên Việt','禄存':'Lộc Tồn','天马':'Thiên Mã','擎羊':'Kình Dương','陀罗':'Đà La','火星':'Hỏa Tinh','铃星':'Linh Tinh','地空':'Địa Không','地劫':'Địa Kiếp','天官':'Thiên Quan','截路':'Triệt Lộ','孤辰':'Cô Thần','阴煞':'Âm Sát',
'禄':'Lộc','权':'Quyền','科':'Khoa','忌':'Kỵ','庙':'Miếu','旺':'Vượng','得':'Đắc','利':'Lợi','平':'Bình','陷':'Hãm','不':'Bất','闲':'Nhàn','地':'Địa',
'水二局':'Thủy nhị cục','木三局':'Mộc tam cục','金四局':'Kim tứ cục','土五局':'Thổ ngũ cục','火六局':'Hỏa lục cục'};
export const vn=x=>x==null?'':pairs[x]??x+' (chưa duyệt dịch)';
