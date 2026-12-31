# R46 · Khi cung tháng trùng tiểu hạn năm

Tiếp nối [R45](R45-QA.md). Giữ tám phần của sách và bốn kết luận cơ bản. Các ví dụ dùng hồ sơ giả định. Nội dung tự biên soạn để chiêm nghiệm văn hóa, chờ thẩm định.

## Lời luận theo tuổi

Trong phần 6, mỗi lần cung tháng chính trùng tiểu hạn, sách đối chiếu tuổi mụ tại năm âm của tháng đó. Chọn một trong 48 tình huống theo 12 cung và bốn nhóm tuổi dưới 18, 18–34, 35–59, từ 60. Đây là cách chia để viết ví dụ, không phải mốc chuyển đại vận. Tháng nhuận cùng số giữ cung nhưng không kể lại tình huống như một tín hiệu mới. Ở sách chung, lời giống nhau được ghi một lần cùng tên những người liên quan. Các nhận xét cách cục chung cũng được gom theo tên.

Chẳng hạn ở Quan Lộc, người mới vào nghề có thể nhờ xem bản làm thử khi còn đủ thời gian sửa. Người đã chịu trách nhiệm cho cả nhóm cần biết mình có quyền quyết gì và ai thay khi vắng mặt. Với người truyền nghề, điều đáng kể cho lớp sau là dấu hiệu đã khiến mình dừng tay trước một sai sót.

[Xem cách tạo bảng đối chiếu](../scripts/month-stages-proof.mjs) và [kiểm tra bố cục](../evidence/r46/stages.log). Những tình huống trên dựa vào cung và tuổi. Chưa có dữ liệu thực tế về nghề, sức khỏe hay tình trạng hôn nhân để khẳng định sự kiện riêng.

## Năm bản in

| Hồ sơ | Trang A5 | Lần lặp R45 | Lần lặp R46 |
|---|---:|---:|---:|
| Trọn Đời | 73 | 10 | 7 |
| Duyên Phận | 86 | 0 | 0 |
| Gia Đình 3 người | 108 | 9 | 7 |
| Gia Đình 4 người | 131 | 18 | 11 |
| Gia Đình 5 người | 159 | 18 | 13 |

[Kiểm tra A5](../evidence/r46/newvol.log) không thấy trang trắng. [Thống kê](../evidence/r46/prose.csv) giảm từ 55 xuống 38 lần lặp. Phép đếm tách theo dấu câu trong văn bản trích từ PDF, chỉ xét câu trên 55 ký tự, bỏ câu có chữ “Căn cứ”. Thay đổi ngắt câu và phân trang có thể làm thay đổi chỉ số. Chưa đo được lặp ý. Còn phải biên tập các đoạn luận sao và giao vận. [So 45 cặp đại vận](../evidence/r46/ages.log).

## Sinh tháng nhuận

[Đối chiếu 336 đầu vào](../evidence/r46/leap-birth.log) từ 28 tháng nhuận trong [lịch Việt](../evidence/r46/months.log), ngày 15 và 16, ba giờ sinh và hai giới. Dùng [mã xuất tham chiếu](../scripts/reference-leap-birth.py) trên doanguyen/lasotuvi tại ace8379a3ea033674e8a9096f5b98a9e2041eace, nhập ngày dương trực tiếp, rồi dùng [mã so sánh](../scripts/check-leap-birth.mjs). Mỗi chính sách đều khớp 4.032 vị trí tiểu hạn. Cung Mệnh khớp 336/336 nếu giữ tháng gốc, 168/336 nếu chia đôi từ ngày 16 và 0/336 nếu luôn chuyển tháng kế. Đây là khác biệt quy ước. Giữ nguyên lựa chọn của người xem.

[Kiểm tra 3.456 tháng thường](../evidence/r46/seats.log) theo phép đếm R45. Kết quả tiểu hạn và cung Mệnh không đủ để xác nhận quy tắc an nguyệt hạn cho tháng nhuận. Chưa có nghiệm thu chuyên gia, thiết bị vật lý hay Supabase thật. Dữ liệu lớn và phần thương mại vẫn chờ duyệt.

## Bằng chứng kiểm thử
* [Mốc R45](../evidence/r46/baseline.log), [46 kiểm thử sách](../evidence/r46/focus.log), [338 kiểm thử ứng dụng, hai mô phỏng, dựng và ngoại tuyến](../evidence/r46/verification.log), [nguồn gốc](../evidence/r46/up.log), [mã băm](../evidence/r46/dist.log). Dùng Chromium cục bộ, tăng thời gian chờ và dùng các cổng localhost riêng cho QA.
* [Giao diện](../evidence/r46/ui.log), [hồi quy](../evidence/r46/older.log), [đối chiếu lịch](../evidence/r46/cal.log) và [kiểm nguồn](../evidence/r46/replay.log). Giữ các dị biệt Hỏa Linh, Khôi Việt, Thiên Phủ, Tứ Hóa Canh và Nhâm, giờ Tý và tháng nhuận chờ thẩm định.
* [Bộ gia đình](../evidence/r46/members.log) có bốn cuốn riêng và một cuốn chung. [Bộ giờ Hợi](../evidence/r46/companion.log) khác mẫu giờ Ngọ dùng để so sánh. Tổng luận, Bát Tự và lịch Đinh Mùi vẫn là bản mẫu cố định.
* [Máy bàn](../evidence/r46/kit.log) xác minh 4/66 tệp, 0/60 khối dữ liệu. [Dung lượng](../evidence/r46/storage.log) không đủ cho 38,58 GB. Chỉ cập nhật nhánh phát triển, giữ bản công khai R24. Không đổi giá, mở thanh toán, triển khai hoặc đặt lịch tự động.
