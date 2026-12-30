# R35 · Khi một lời hẹn trở lại

Tiếp từ [R34](R34-QA.md), chỉ làm trên nhánh phát triển. Không đổi giá, không triển khai, không gọi dịch vụ trả phí. Bản công khai giữ R24 theo bàn giao trước.

## Đọc lại Duyên Phận

Trong mẫu cũ, bốn lần sách nhắc người trễ hẹn phải báo sớm. Có một tình huống đáng viết tiếp. Tin nhắn đến đúng lúc người kia đã ngồi chờ trước mâm cơm nguội. Lần tới, liệu hai người có thể hẹn một giờ mà qua đó ai cũng được tự do đổi kế hoạch? Nếu đã phải bỏ trống cả một tối, ai sẽ chủ động thu xếp buổi gặp bù?

R35 giữ căn cứ từng năm và dùng câu hỏi tiếp nối khi một cung trở lại. Có 12 chủ đề, mỗi chủ đề thêm một câu hỏi và hai lời gợi ý. Khi hết ba lời thực hành, sách dừng nhắc việc đó. Đây là tình huống minh họa, không mặc định người đọc từng thất hẹn. Lời dẫn đầu sách cũng thay đổi theo lượt người nói.

| PDF mẫu | Trang A5 | Câu dài lặp R34 | R35 |
|---|---:|---:|---:|
| Duyên Phận | 29 | 19 | 3 |
| Gia Đình ba người | 40 | 37 | 11 |
| Gia Đình bốn người | 45 | 46 | 25 |
| Gia Đình năm người | 54 | 63 | 38 |
| Trọn Đời | 63 | 82 | 82 |
| Tổng | 231 | 247 | 159 |

[Đối chiếu](../evidence/r35/prose.csv) bằng scripts/book-repetition.py với hai thư mục PDF cùng hồ sơ giả lập. Đếm số lần lặp sau lần đầu trong từng quyển với câu trên 55 ký tự sau chuẩn hóa khoảng trắng, tách theo dấu chấm, hỏi, cảm và bỏ câu chứa “Căn cứ”. Giảm 35,6% trên năm mẫu. Chưa đo lặp ý hay sức hấp dẫn với người đọc thật. Duyên Phận còn lặp hai đoạn tả Người A và lời khuyên đem điều khó nói ra bàn sớm. Trọn Đời chưa sửa nội dung trong đợt này, trang 6 vẫn ngắn.

[In sách](../evidence/r35/last.log) · [Gia đình](../evidence/r35/family.log) · [Rà trang](../evidence/r35/lastvol.log) · [PDF](../evidence/r35/pdf.log).

## Ba thế hệ và hai người trùng tên

Chuẩn hóa dấu tiếng Việt theo NFC. Khi tên trùng, sách chung thêm số hồ sơ theo thứ tự nhập. Đổi thứ tự có thể đổi số. Thử ba năm sinh 1976, 1998, 2020 với hai cách gõ tên Hà. Lần thử 1950 bị chặn đúng giới hạn lịch Việt 1976–2050. Bộ thử cũ vẫn kiểm 120 hoán vị năm người có tên riêng. Chưa kiểm mọi cách đặt tên hay khẳng định quan hệ huyết thống.

## Ân Quang và Thiên Quý

Mùng hai, Ân Quang ở Văn Xương, Thiên Quý ở Văn Khúc. Thêm một ngày, sao thứ nhất đi thuận một cung, sao thứ hai đi nghịch một cung. Mùng một làm ngược lại. Với Tý đánh số 0, tổng vị trí hai sao chia 12 dư 2, tương ứng đối xứng qua Sửu – Mùi.

- doanguyen/lasotuvi MIT ace8379a3ea033674e8a9096f5b98a9e2041eace, App.py 291–295 dùng phép đối xứng.
- littleduckcoding/horoscope Apache 2.0 16b26221bd385c970f6dc17b55841da202c69216, core/tuvi/stars/sao.py 1267 và 1773 đếm từ Văn Khúc và Văn Xương.

[Thử công thức](../evidence/r35/focus.log) trên 215 dòng, 12 giờ chi và các dãy có sẵn. [Tái tạo dữ liệu](../evidence/r35/pair.log). Chỉ giải thích trong bảng đối chiếu, chưa suy diễn cát hung.

## Ranh tháng tiết khí

Chạy node scripts/audit-month-turn.mjs để dựng [900 mốc](../evidence/r35/months.csv). Đối chiếu trụ tháng ở giây trước và giây đầu sau giao tiết theo bảng R31. Can và chi tiến một bậc, năm tiết khí chỉ đổi ở Lập Xuân. Kiểm cảnh báo tại phút đầu của từng nguồn. Vẫn có 188 lần các nguồn khác phút. Đã tái tạo 375 dòng Lập Xuân R34 với UTC và America/New_York. Đây là kiểm tra hồi quy, chưa phải xác nhận thiên văn độc lập. [Bảng tra](../evidence/r35/cal.log).

## Nghiệm thu kỹ thuật

[300 kiểm thử ứng dụng và 2 mô phỏng](../evidence/r35/verification.log) · [27 lệnh upstream](../evidence/r35/up.log) · [Nguồn](../evidence/r35/replay.log) · [Giao diện](../evidence/r35/ui.log) · [Hồi quy](../evidence/r35/older.log) · [SHA-256](../evidence/r35/dist.log).

[Ổ đĩa](../evidence/r35/storage.log) còn 3,50 GB khi đo, thiếu 35,08 GB để thêm một bản nén. [Máy bàn](../evidence/r35/kit.log) xác minh được 4/66 tệp, chưa tải 60 phần nội dung. Giữ ghi công Ouranic và 王多鱼AI. Chờ máy bàn, quyền dùng dữ liệu, chuyên gia, kiểm thử thiết bị thật và đối chiếu 929 ngày lệch. Chưa nghiệm thu sản xuất.
