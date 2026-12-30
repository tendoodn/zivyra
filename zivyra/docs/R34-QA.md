# R34 · Đọc liền mạch qua những năm đổi vận

Tiếp từ [R33](R33-QA.md). Chỉ làm việc trên nhánh dev. Giữ bản công khai R24 và giá hiện hành. Không triển khai, không mở dịch vụ trả phí.

## Một nhà, nhiều người đọc

Năm nào người đọc cũng cần biết điều gì vừa đổi. Trọn Đời nêu nền Tứ Hóa đại hạn lúc mở chặng và khi chuyển hạn. Lời dẫn này giảm từ 15 xuống 4 lần trong mẫu. Giữ riêng lời luận từng năm. Khi nhiều người cùng gặp một chủ đề Hóa Kỵ, phần chung được kể một lần, rồi trở về từng người với câu hỏi cuối năm. Đổi thứ tự nhập năm người qua đủ 120 hoán vị để kiểm tra tính ổn định. Việc đổi tên hoặc thêm người vẫn có thể đổi thứ tự phân chủ đề.

[Đối chiếu PDF](../evidence/r34/prose.csv) bằng scripts/book-repetition.py trên cùng hồ sơ giả lập. Đếm số lần lặp sau lần đầu trong từng cuốn, chuẩn hóa khoảng trắng, tách câu theo dấu chấm, hỏi, cảm, bỏ câu chứa “Căn cứ” và câu dài tối đa 55 ký tự. Tổng giảm 317 xuống 247, khoảng 22,1%. Duyên Phận giữ 19, Gia Đình ba người 43 xuống 37, bốn người 70 xuống 46, năm người 96 xuống 63, Trọn Đời 89 xuống 82. Chỉ số chưa đo lặp ý, độ hay hay mức phù hợp với người thật. R35 cần đọc kỹ câu thực hành và chuyển đoạn, ưu tiên Duyên Phận.

[Kiểm sách](../evidence/r34/last.log) · [Chuyển vận](../evidence/r34/lastvol.log) · [Gia đình](../evidence/r34/family.log) · [PDF](../evidence/r34/pdf.log). Năm bản A5 tổng 230 trang, có trang ngắn như trang 6 Trọn Đời. Sau khi in mẫu đã bổ sung chú thích ngũ hành trên giao diện tra cứu, kiểm lại bản dựng cuối.

## Tam Thai và Bát Tọa

Từ Tả Phù đếm thuận đến ngày sinh âm lịch, từ Hữu Bật đếm nghịch. Ngày mồng một ở nguyên cung gốc. So theo vòng 12 cung trên 215 dòng và 12 giờ chi mỗi dòng. [Kiểm tập trung](../evidence/r34/focus.log) · [Tái chạy nguồn](../evidence/r34/replay.log).

- doanguyen/lasotuvi, MIT, ace8379a3ea033674e8a9096f5b98a9e2041eace, App.py 268–272 và Sao.py 161–162 ghi Tam Thai Mộc, Bát Tọa Thủy.
- littleduckcoding/horoscope, Apache 2.0, 16b26221bd385c970f6dc17b55841da202c69216, core/tuvi/stars/sao.py 2204 và 2222 ghi Thủy và Mộc theo cùng thứ tự.

Giữ cả hai cách ghi để thẩm định. Chưa dùng khác biệt này để chấm điểm hay đổi lá số chính.

## Ranh Lập Xuân

Chạy node scripts/audit-spring.mjs với dữ liệu R31, lưu đầu ra thành [375 dòng](../evidence/r34/spring.csv) và luồng lỗi chuẩn thành [tổng hợp](../evidence/r34/spring.json). Chạy lại với TZ=America/New_York cho kết quả trùng từng byte. Kiểm giây trước và đúng mốc, năm phút quanh phút đầu tiên từ mốc, lịch Việt UTC+7 từ 1976 đến 2050. Năm âm đổi lúc đầu ngày Tết, năm tiết khí đổi tại Lập Xuân.

Trong 75 năm, 37 lần Tết đã bắt đầu khi đến Lập Xuân, trong đó hai lần cùng ngày dân sự. 38 lần Tết đến sau. Có 18 năm lệch phút đầu giữa các phép tính. Ở ba kinh độ mẫu có 6 lượt đổi ngày, 49 lượt cần giữ lại để thẩm định. Đây là lượt kiểm, có thể nhiều lượt trong cùng năm. [Bảng tra ngoại tuyến](../evidence/r34/cal.log).

## Kiểm thử và giới hạn

[Ứng dụng và mô phỏng](../evidence/r34/verification.log) · [Upstream](../evidence/r34/up.log) · [Giao diện](../evidence/r34/ui.log) · [Hồi quy](../evidence/r34/older.log) · [SHA-256](../evidence/r34/dist.log). 298 kiểm thử ứng dụng, 2 mô phỏng, 27 lệnh upstream. Hai lần audit không báo lỗ hổng trong phạm vi đã kiểm.

[Ổ đĩa](../evidence/r34/storage.log) · [Bộ máy bàn](../evidence/r34/kit.log). Tại lần đo còn 3,65 GB, thiếu khoảng 34,93 GB cho một bản nén mới. Giữ 4/66 tệp, chưa có phần nào trong 60 phần nội dung. Bảo lưu ghi công Ouranic và 王多鱼AI. Giữ 929 ngày lệch khi đối chiếu từ đợt trước, các mục chờ chuyên gia và kiểm tra trên thiết bị thật. Chưa đủ điều kiện phát hành.
