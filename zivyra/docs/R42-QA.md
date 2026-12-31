# R42 · Khi một người đổi vận, người kia đang ở đâu

Tiếp nối [R41](R41-QA.md). Giữ tám mục chính và bốn kết luận cơ bản. Sách mẫu dùng dữ liệu giả lập. Các tình huống chỉ để chiêm nghiệm, không xác nhận biến cố.

## Đọc thử

Trong phần 2 của Duyên Phận, tìm “Đối chiếu năm 2026”. Người A 44 tuổi mụ đang ở vận Tử Tức, người B 42 tuổi mụ vừa vào vận Quan Lộc. Nếu một người đi làm xa, sách bàn cả quãng thời gian người ấy vắng nhà và phần việc với thế hệ sau mà hai người phải thu xếp. Các câu về nơi ở đều là giả định.

Trong Gia Đình, mỗi cặp có một mốc riêng. [Cách chọn](../web/turning-points.mjs) lấy năm đầu của vận thứ hai đến thứ chín ở một trong hai lá số, chỉ giữ năm cả hai cùng có dữ liệu. Ưu tiên mốc từ năm xem trở đi, nếu hết thì dùng mốc chung gần nhất về trước. Sách tách Kỵ của vận khỏi Hóa của năm. Cùng một người gặp lại cùng vận hoặc năm thì chi tiết đã giải được lược đi. Hãy đọc từ cặp đầu khi tra một thành viên. Bảng này không khẳng định hai người đã quen nhau vào năm đó.

Trọn Đời bổ sung tình huống ở Quan Lộc, Phu Thê, Điền Trạch và Phúc Đức. Chuyện nhận chức gắn với quyền chọn người cùng làm. Chuyện an cư tính cả thời gian đi lại. Phần hậu vận bàn đến những cuộc gặp khiến người đã nghỉ việc vẫn thấy mình được mong đợi. Khi có cung tương ứng trong chín vận, phần 2 dẫn về khoảng năm ở phần 3.

## In A5 và đo lặp

| Mẫu | Trang R41 → R42 | Lần lặp R41 → nháp → cuối |
| --- | --- | --- |
| Trọn Đời | 69 → 69 | 10 → 11 → 10 |
| Duyên Phận | 82 → 83 | 1 → 1 → 1 |
| Gia Đình ba người | 105 → 106 | 8 → 9 → 8 |
| Gia Đình bốn người | 129 → 131 | 17 → 30 → 17 |
| Gia Đình năm người | 153 → 156 | 17 → 40 → 16 |

[Nháp](../evidence/r42/draft.csv) và [bản cuối](../evidence/r42/prose.csv) đo câu trên 55 ký tự lặp sau lần đầu trong mỗi PDF, bỏ câu chứa “Căn cứ”. Tổng giảm nhẹ từ 53 ở R41 xuống 52. Phép đo không phát hiện mọi ý giống nhau. Chưa có lời luận mới riêng cho từng năm của từng cặp. [Năm bản in](../evidence/r42/newvol.log) qua kiểm tra văn bản, không phát hiện trang trắng. [Thư phòng](../evidence/r42/reader.log) kiểm 85 liên kết ở 360, 768 và 1440 px.

## QA và bàn giao

* [Kiểm ứng dụng](../evidence/r42/verification.log) đạt 328 kiểm thử, 2 mô phỏng, kiểm ngoại tuyến và dựng hai lần. [Mã băm](../evidence/r42/dist.log) khớp bản xuất sách cuối. [Nguồn gốc](../evidence/r42/up.log) đạt typecheck và 27 lệnh. [36 kiểm thử sách](../evidence/r42/focus.log) gồm đảo thứ tự hai người, năm sinh âm lịch và mười cặp.
* [Kiểm chuyển vận](../evidence/r42/boundaries.log) đủ 120 ranh, [đối chiếu](../evidence/r42/ages.log) đủ 45 cặp chặng. [Giao diện cũ](../evidence/r42/ui.log) chạy trên bản nháp trước khi gộp lời lặp. Bản cuối kiểm lại riêng các PDF và thư phòng. Đã sửa cấu hình cổng thử cục bộ khiến lượt in thành viên bị dừng và chạy lại [bốn bản cá nhân](../evidence/r42/members.log) cùng [bộ giờ Hợi](../evidence/r42/companion.log).
* Ba quyển bổ sung Tổng luận, Bát Tự và lịch 354 ngày vẫn là mẫu cố định. Trọn Đời giờ Ngọ dùng để so R41. Bộ bốn quyển dùng giờ Hợi.
* [Kiểm nguồn](../evidence/r42/replay.log) và [lịch](../evidence/r42/cal.log) giữ nguyên phương pháp. Các dị biệt Hỏa Linh, Khôi Việt, độ sáng Thiên Phủ, Tứ Hóa Canh và Nhâm, giờ Tý, tháng nhuận và nguyệt hạn vẫn chờ thẩm định độc lập.
* [Bộ máy bàn](../evidence/r42/kit.log) xác minh 4/66 tệp, 0/60 khối. [Dung lượng](../evidence/r42/storage.log) chưa đủ cho 38,58 GB. Giữ R24 công khai, không đổi giá, không triển khai hay mở thanh toán.
