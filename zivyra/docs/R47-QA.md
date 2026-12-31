# R47 · Đọc cung tháng trong vận năm

Tiếp nối [R46](R46-QA.md). Giữ tám phần và bốn kết luận cơ bản. Các bản in dùng hồ sơ giả định. Lời luận tự biên soạn để tham khảo văn hóa, chưa qua thẩm định chuyên môn.

## Phần 6 trong ba cuốn sách

Mỗi cung tiểu hạn năm có hai cung tam hợp và một cung đối diện. Sách dùng cung tháng thực tế và tuổi mụ tại năm âm của tháng đang đọc. Khi qua Tết, cả tuổi và cung năm được tính lại. Tháng nhuận không kể lại quan hệ của tháng chính như một tín hiệu mới. Trong một chuỗi 12 tháng qua Tết, số lần gặp từng quan hệ có thể khác năm âm trọn vẹn. Lời chung ghi tên thành viên, giữ căn cứ riêng.

Ví dụ ở tuổi mụ 21, tháng Tật Ách xung chiếu với năm Phụ Mẫu. Nếu gia đình mong người trẻ học hoặc làm thêm, điều cần đưa ra bàn là lịch thực tế còn bao nhiêu giờ nghỉ. Cùng cặp cung ấy ở tuổi 44, lời luận chuyển sang việc chia ca cho người chăm cha mẹ có đêm được ngủ trọn. Đây là hoàn cảnh minh họa, không khẳng định sự việc đã xảy ra.

[Bảng đối chiếu](../scripts/relations-proof.mjs) cho 12 cung năm × 3 cung tháng × 4 lứa tuổi, [kiểm tra trên ba chiều rộng](../evidence/r47/relations.log). Có 56 đoạn tình huống dùng chung theo bốn bộ tam hợp và sáu cặp xung chiếu. 144 trường hợp trong bảng có thể cùng lời khuyên khi thuộc cùng nhóm. Chiều tác động cụ thể của từng cặp cần biên tập thêm.

## Đại vận và giao vận

Lời luận gắn can vận với cung khởi vận và tuổi bước vào vận. Khi cung từng gặp Kỵ chuyển sang gặp Lộc, sách nêu sao mang từng Hóa và phân biệt lúc tập tự lập, lúc cân nhắc một đề nghị từng gặp, lúc chuyển giao trách nhiệm. Đây là đối chiếu hai lớp vận, không thay bảng Tứ Hóa gốc. [Đối chiếu 45 cặp đại vận](../evidence/r47/ages.log).

| Bản mẫu | Trang A5 | Lần lặp R46 | Lần lặp R47 |
|---|---:|---:|---:|
| Trọn Đời | 73 | 7 | 1 |
| Duyên Phận | 86 | 0 | 0 |
| Gia Đình 3 người | 109 | 7 | 7 |
| Gia Đình 4 người | 132 | 11 | 5 |
| Gia Đình 5 người | 161 | 13 | 8 |

[Kiểm tra A5](../evidence/r47/newvol.log) không có trang trắng. [Đếm câu lặp](../evidence/r47/prose.csv) từ 38 xuống 21, giảm 44,7%. Chỉ xét lần trùng nguyên văn sau lần đầu của câu trên 55 ký tự ngoài câu chứa chữ “Căn cứ”. Việc thêm tên, tuổi, năm và thay đổi cách ngắt câu cũng ảnh hưởng phép đo. Chưa thể kết luận mức giảm lặp ý.

## Phạm vi kiểm tra

Đã chạy lại [927 kỳ lịch](../evidence/r47/months.log), [3.456 vị trí tháng thường](../evidence/r47/seats.log), [336 hồ sơ sinh tháng nhuận](../evidence/r47/leap-birth.log). Khác biệt cung Mệnh từ ngày 16 khi chia tháng vẫn giữ nguyên. Chưa có đối chứng độc lập cho cách an nguyệt hạn tháng nhuận. Chưa nghiệm thu chuyên môn, thiết bị vật lý hay Supabase thật.
* [Mốc R46](../evidence/r47/baseline.log), [49 kiểm thử sách](../evidence/r47/focus.log), [341 kiểm thử ứng dụng, hai mô phỏng, dựng và ngoại tuyến](../evidence/r47/verification.log), [nguồn gốc](../evidence/r47/up.log), [mã băm](../evidence/r47/dist.log). Dùng Chromium cục bộ, tăng thời gian chờ và dùng các cổng localhost riêng cho QA.
* [Giao diện](../evidence/r47/ui.log), [hồi quy](../evidence/r47/older.log), [đối chiếu lịch](../evidence/r47/cal.log) và [kiểm nguồn](../evidence/r47/replay.log). Giữ các dị biệt Hỏa Linh, Khôi Việt, Thiên Phủ, Tứ Hóa Canh và Nhâm, giờ Tý và tháng nhuận chờ thẩm định.
* [Bộ gia đình](../evidence/r47/members.log) có bốn cuốn riêng và một cuốn chung. [Bộ giờ Hợi](../evidence/r47/companion.log) khác mẫu giờ Ngọ dùng để so sánh. Tổng luận, Bát Tự và lịch Đinh Mùi vẫn là bản mẫu cố định.
* [Máy bàn](../evidence/r47/kit.log) xác minh 4/66 tệp, 0/60 khối dữ liệu. [Dung lượng](../evidence/r47/storage.log) không đủ cho 38,58 GB. Chỉ cập nhật nhánh phát triển, giữ bản công khai R24. Không đổi giá, mở thanh toán, triển khai hoặc đặt lịch tự động.
