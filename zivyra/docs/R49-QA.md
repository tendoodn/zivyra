# R49 · Luận chính tinh gặp Tuần và Triệt

Tiếp nối [R48](R48-QA.md). Giữ tám phần, bốn kết luận cơ bản, vị trí sao, độ sáng và lịch. Ví dụ biên soạn để chiêm nghiệm văn hóa, chưa qua thẩm định chuyên môn.

## Lời luận

[14 chính tinh](../web/gate-stars.mjs) có 42 đoạn riêng cho Tuần, Triệt và hai dấu cùng án ngữ. Khi Vũ Khúc gặp Tuần, sách nêu độ trễ giữa công sức và phần được đáp lại. Khi gặp Triệt, trọng tâm là thứ tự ưu tiên nếu nguồn lực bị thu hẹp. Khi có cả hai, xét cách thử lại sau khi thu nhỏ kế hoạch. Đây là tình huống minh họa. Chưa luận riêng mọi tổ hợp hai sao đồng cung.

Khi không có chính tinh, ghi tên sao chiếu từ đối cung và giữ dấu án ngữ tại đúng cung. Cung có hai chính tinh được đọc lần lượt. Độ sáng hiển thị theo dữ liệu hiện có, không tự đảo miếu hãm. Trong cùng một cuốn, nếu một sao gặp cùng dấu ở hai cung khác nhau, lần sau đối chiếu việc của cung trước với việc đang xét. [Kiểm tra bảng đọc ở ba chiều rộng](../evidence/r49/stars.log).

## Gia đình và vận tháng

Gộp lời trùng về trợ tinh, Tuần Triệt và tháng cùng cung theo từng nhóm tên. Mục tra tháng chỉ ghi tháng nhuận khi tồn tại trong lịch của năm ấy. Chỉ dẫn từ năm về tháng gộp hai kỳ cùng số nếu căn cứ và người trùng khớp. Một số ví dụ về chỗ học, cách chỉ việc cho người mới và lời dặn của cha mẹ đã được viết riêng cho tuổi 18–34 theo hướng cung tháng đến cung năm.

[Kiểm tra ba thế hệ](../tests/r49.test.mjs) dùng năm sinh giả định 1976, 1978, 1996, 1998 và 2020. Kiểm tra tự động cả tám phần theo thứ tự thuận và đảo, sự hiện diện của từng tên trong mỗi phần, 12 cung, tháng nhuận năm 2025 và các đoạn liên quan đến chính tinh. Kiểm tra cấu trúc này chưa thay thế việc đọc duyệt từng lời luận.

| Bản in | Trang A5 | Lặp R48 | Lặp R49 |
|---|---:|---:|---:|
| Trọn Đời | 74 | 1 | 1 |
| Duyên Phận | 88 | 0 | 0 |
| Gia Đình 3 người | 112 | 6 | 4 |
| Gia Đình 4 người | 136 | 2 | 1 |
| Gia Đình 5 người | 163 | 4 | 2 |

[Kiểm tra A5](../evidence/r49/newvol.log) không có trang trắng. [Số lần lặp nguyên văn](../evidence/r49/prose.csv) giảm từ 13 xuống 8, tức 38,5%. Đếm lần lặp sau lần đầu của câu trên 55 ký tự, bỏ câu chứa chữ “Căn cứ”. Thay đổi tên và ngắt câu có thể ảnh hưởng chỉ số. Chưa đo toàn bộ lặp ý.

## Kiểm thử và giới hạn

[Ứng dụng sau biên tập](../evidence/r49/recheck.log), [Chromium và PWA bản cuối](../evidence/r49/rebrowser.log), [dựng lại bản cuối](../evidence/r49/rebuild.log). Các kiểm tra giao diện hồi quy cũ và lượt kiểm tra ban đầu chạy trước khi biên tập xong. Đã xuất lại năm sách, bộ gia đình và bảng đối chiếu trên mã cuối.

Đã kiểm lại [lịch Việt](../evidence/r49/months.log), [phép đếm tháng thường](../evidence/r49/seats.log) và [336 hồ sơ tháng nhuận](../evidence/r49/leap-birth.log). Chưa có đối chứng riêng về cách an nguyệt hạn tháng nhuận. Chưa thử thiết bị vật lý hay Supabase thật.
* [Mốc R48](../evidence/r49/baseline.log), [56 kiểm thử sách](../evidence/r49/focus.log), [348 kiểm thử ứng dụng, hai mô phỏng, dựng và ngoại tuyến](../evidence/r49/verification.log), [nguồn gốc](../evidence/r49/up.log), [mã băm](../evidence/r49/dist.log). Dùng Chromium cục bộ, tăng thời gian chờ và dùng các cổng localhost riêng cho QA.
* [Giao diện](../evidence/r49/ui.log), [hồi quy](../evidence/r49/older.log), [đối chiếu lịch](../evidence/r49/cal.log) và [kiểm nguồn](../evidence/r49/replay.log). Giữ các dị biệt Hỏa Linh, Khôi Việt, Thiên Phủ, Tứ Hóa Canh và Nhâm, giờ Tý và tháng nhuận chờ thẩm định.
* [Bộ gia đình](../evidence/r49/members.log) có bốn cuốn riêng và một cuốn chung. [Bộ giờ Hợi](../evidence/r49/companion.log) khác mẫu giờ Ngọ dùng để so sánh. Tổng luận, Bát Tự và lịch Đinh Mùi vẫn là bản mẫu cố định.
* [Máy bàn](../evidence/r49/kit.log) xác minh 4/66 tệp, 0/60 khối dữ liệu. [Dung lượng](../evidence/r49/storage.log) không đủ cho 38,58 GB. Chỉ cập nhật nhánh phát triển, giữ bản công khai R24. Không đổi giá, mở thanh toán, triển khai hoặc đặt lịch tự động.
