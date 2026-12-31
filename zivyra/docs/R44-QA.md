# R44 · Từ tháng âm đến năm tiểu hạn

Tiếp nối [R43](R43-QA.md). Giữ tám mục, bốn kết luận cơ bản, phương pháp an sao và các giới hạn cũ. Sách kiểm thử dùng hồ sơ giả định. Lời bàn dùng để chiêm nghiệm, không xác nhận biến cố.

## Cách đọc

Phần 6 dẫn từ từng tháng về đúng năm âm lịch ở phần 5. Năm có tháng trùng tiểu hạn, đại vận hoặc gặp Tứ Hóa năm có thêm danh sách đối chiếu với phần 6. Danh sách này ghi mốc bằng chữ. Liên kết có sẵn từ năm về cung ở phần 2 vẫn giữ nguyên. Không gán đường dẫn cho tháng ngoài phạm vi hoặc khi mọi thành viên đều ngoài tuổi mụ 1–120.

Trong Trọn Đời, người từ 21 đến 59 tuổi mụ có thêm lời bàn khi cung tháng tam hợp hoặc xung chiếu cung tiểu hạn. Ở sách chung, khi có người trẻ hoặc người cao tuổi trùng cung với người trưởng thành, lời bàn có thể đi vào lịch học, chuyện đưa đón hoặc giúp từ xa. Mỗi người chỉ nhận một ví dụ cùng loại trong chuỗi tháng. Tuổi không xác định quan hệ thân thuộc.

[Mẫu tháng nhuận](../scripts/month-proof.mjs) dùng nam sinh 17/02/1984, 12 giờ tại Việt Nam, xem từ 29/05/2025. Đọc tháng Sáu chính rồi tháng Sáu nhuận, tiếp đến tháng Bảy và tháng Giêng năm sau. Tháng nhuận giữ số tháng và cung của tháng chính, không tính là hai dấu hiệu độc lập. Qua Tết, sách tính lại tuổi mụ và tiểu hạn theo năm âm mới. [Kiểm mẫu](../evidence/r44/month.log).

**Giới hạn.** Chuỗi 12 tháng kế tiếp tính từ ngày lập có tháng nhuận khi lịch đi qua tháng ấy. Chọn riêng năm vẫn chỉ hiện tháng chính từ tháng Giêng theo quy ước cũ. Năm 2050 bị chặn ở cuối phạm vi lịch. Nguyệt hạn vẫn là phép thử, chưa có đối chứng độc lập mới.

## Năm bản A5

| Mẫu | Trang R43 → R44 | Câu dài lặp R43 → R44 |
| --- | --- | --- |
| Trọn Đời | 72 → 73 | 10 → 10 |
| Duyên Phận | 83 → 86 | 1 → 0 |
| Gia Đình 3 người | 107 → 107 | 9 → 9 |
| Gia Đình 4 người | 131 → 132 | 17 → 18 |
| Gia Đình 5 người | 156 → 159 | 18 → 18 |

[Đo lặp](../evidence/r44/prose.csv) đếm lần lặp sau lần đầu của câu trên 55 ký tự, bỏ câu chứa “Căn cứ”. Tổng vẫn 55. Cần biên tập tiếp mẫu bốn người. [PDF](../evidence/r44/newvol.log) không phát hiện trang trắng theo phép trích chữ. [Thư phòng](../evidence/r44/reader.log) có 146 liên kết kiểm tra ở 360, 768 và 1440 px. [120 mốc chuyển vận](../evidence/r44/boundaries.log) và [45 cặp chặng](../evidence/r44/ages.log) giữ kiểm tra cũ. Số trang có thể đổi theo hồ sơ và cách in.

## Kiểm thử và việc còn lại

* [Mốc R43](../evidence/r44/baseline.log), [40 kiểm thử sách](../evidence/r44/focus.log), [332 kiểm thử ứng dụng, hai mô phỏng, dựng và ngoại tuyến](../evidence/r44/verification.log), [nguồn gốc](../evidence/r44/up.log), [mã băm](../evidence/r44/dist.log). Dùng Chromium cục bộ, tăng thời gian chờ và dùng các cổng localhost riêng cho QA.
* [Giao diện](../evidence/r44/ui.log), [hồi quy](../evidence/r44/older.log), [đối chiếu lịch](../evidence/r44/cal.log) và [kiểm nguồn](../evidence/r44/replay.log). Giữ các dị biệt Hỏa Linh, Khôi Việt, Thiên Phủ, Tứ Hóa Canh và Nhâm, giờ Tý và tháng nhuận chờ thẩm định.
* [Bộ gia đình](../evidence/r44/members.log) có bốn cuốn riêng và một cuốn chung. [Bộ giờ Hợi](../evidence/r44/companion.log) khác mẫu giờ Ngọ dùng để so sánh. Tổng luận, Bát Tự và lịch Đinh Mùi vẫn là bản mẫu cố định.
* [Máy bàn](../evidence/r44/kit.log) xác minh 4/66 tệp, 0/60 khối dữ liệu. [Dung lượng](../evidence/r44/storage.log) không đủ cho 38,58 GB. Chỉ cập nhật nhánh phát triển, giữ bản công khai R24. Không đổi giá, mở thanh toán, triển khai hoặc đặt lịch tự động.
