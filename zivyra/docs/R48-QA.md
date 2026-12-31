# R48 · Tuần, Triệt và chiều tác động giữa tháng với năm

Tiếp nối [R47](R47-QA.md). Giữ tám phần, bốn kết luận cơ bản, dữ liệu an sao và quy ước lịch. Các tình huống tự biên soạn dùng cho chiêm nghiệm văn hóa. Chưa có nghiệm thu chuyên gia.

## Phần 2 và chi tiết cung

[36 lời luận](../web/gates.mjs) bao gồm Tuần riêng, Triệt riêng và hai dấu cùng án tại mỗi cung. Cung không có dấu không nhận đoạn này. Tuần được đọc theo quá trình chậm tỏ, Triệt theo điểm cần đổi cách. Chẳng hạn ở Tài Bạch, khoản đã được duyệt nhưng chờ ngày chi khác với khoản bị dừng vì chưa nghiệm thu. Khi có cả hai dấu, cần tách hai nguyên nhân trước khi quyết định khoản nào có thể đưa vào dự tính. Đây là ví dụ, không phải kết luận chắc chắn về tài chính.

Trong sách chung, chỉ gộp người cùng cung và cùng trạng thái. Ghi đủ tên, giữ các sao và căn cứ riêng. Sau lần in thử phát hiện đoạn ghép lặp lại hai lời riêng, đã biên tập độc lập cả 12 trường hợp cùng án ngữ, xuất lại năm bản in và chạy lại bộ kiểm thử. [Bảng tra](../scripts/gates-proof.mjs) và [ba kích thước kiểm tra](../evidence/r48/gates.log).

## Phần 6

[36 hướng](../web/month-relations.mjs) được xác định theo thứ tự cung từ tháng tới năm. Khoảng cách 4 hoặc 8 vị trí là tam hợp, 6 là xung chiếu. Khi cung tháng Tài Bạch gặp năm Quan Lộc, xét tiền công có tương xứng trách nhiệm. Khi tháng Quan Lộc gặp năm Tài Bạch, xét thu nhập còn lại sau chi phí và công sức. Đây là cách đặt trọng tâm lời luận, không thay công thức an nguyệt hạn.

[144 trường hợp đối chiếu](../evidence/r48/relations.log) kết hợp lời mở theo hướng với 56 tình huống theo nhóm tuổi từ R47. Một số ví dụ vẫn dùng chung trong cùng bộ cung. [Kiểm tra tuổi](../evidence/r48/stages.log) và [tháng nhuận](../evidence/r48/month.log).

## Bản in

| Hồ sơ mẫu | Trang A5 | Lặp R47 | Lặp R48 |
|---|---:|---:|---:|
| Trọn Đời | 73 | 1 | 1 |
| Duyên Phận | 87 | 0 | 0 |
| Gia Đình 3 người | 111 | 7 | 6 |
| Gia Đình 4 người | 135 | 5 | 2 |
| Gia Đình 5 người | 162 | 8 | 4 |

[Kiểm tra năm bản A5](../evidence/r48/newvol.log) không có trang trắng. [Thống kê lặp](../evidence/r48/prose.csv) từ 21 còn 13, giảm 38,1%. Chỉ xét số lần lặp sau lần đầu của câu trùng nguyên văn dài hơn 55 ký tự, loại câu chứa chữ “Căn cứ”. Còn lặp ý và chú thích ngắn về tháng nhuận trong phần tra cứu từng người. Thay đổi ngắt câu và dàn trang có thể ảnh hưởng kết quả.

## QA và giới hạn

Đã chạy lại [927 kỳ lịch](../evidence/r48/months.log), [3.456 vị trí tháng thường](../evidence/r48/seats.log) và [336 hồ sơ sinh tháng nhuận](../evidence/r48/leap-birth.log). Chưa có đối chứng độc lập cho quy ước an nguyệt hạn tháng nhuận, chưa thử thiết bị vật lý hoặc Supabase thật. [Kiểm thử ứng dụng sau biên tập cuối](../evidence/r48/final-tests.log). Hồi quy giao diện cũ dùng bản trước lần sửa 12 đoạn cùng án ngữ. Sách, bảng Tuần Triệt và bản dựng được kiểm lại trên mã cuối.
* [Mốc R47](../evidence/r48/baseline.log), [52 kiểm thử sách](../evidence/r48/focus.log), [344 kiểm thử ứng dụng, hai mô phỏng, dựng và ngoại tuyến](../evidence/r48/verification.log), [nguồn gốc](../evidence/r48/up.log), [mã băm](../evidence/r48/dist.log). Dùng Chromium cục bộ, tăng thời gian chờ và dùng các cổng localhost riêng cho QA.
* [Giao diện](../evidence/r48/ui.log), [hồi quy](../evidence/r48/older.log), [đối chiếu lịch](../evidence/r48/cal.log) và [kiểm nguồn](../evidence/r48/replay.log). Giữ các dị biệt Hỏa Linh, Khôi Việt, Thiên Phủ, Tứ Hóa Canh và Nhâm, giờ Tý và tháng nhuận chờ thẩm định.
* [Bộ gia đình](../evidence/r48/members.log) có bốn cuốn riêng và một cuốn chung. [Bộ giờ Hợi](../evidence/r48/companion.log) khác mẫu giờ Ngọ dùng để so sánh. Tổng luận, Bát Tự và lịch Đinh Mùi vẫn là bản mẫu cố định.
* [Máy bàn](../evidence/r48/kit.log) xác minh 4/66 tệp, 0/60 khối dữ liệu. [Dung lượng](../evidence/r48/storage.log) không đủ cho 38,58 GB. Chỉ cập nhật nhánh phát triển, giữ bản công khai R24. Không đổi giá, mở thanh toán, triển khai hoặc đặt lịch tự động.
