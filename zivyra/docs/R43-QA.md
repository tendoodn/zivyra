# R43 · Đọc một cung qua từng năm

Nối tiếp [R42](R42-QA.md), giữ tám mục chính và bốn kết luận cơ bản. Dữ liệu mẫu là giả lập. Các tình huống dùng để chiêm nghiệm, không xác nhận biến cố.

## Đọc thử

**Trọn Đời.** Ở phần 5, chọn một năm rồi theo đường dẫn về cung tiểu hạn ở phần 2. Ví dụ, năm có tiểu hạn ở Quan Lộc bàn cả việc mới được giao lẫn người sẽ tiếp nhận công việc cũ. Ở trang cung có đường quay lại năm đó. Nếu lưu Hóa cùng cung, sách ghi rõ sao và Hóa. Trẻ dưới 18 tuổi mụ có lời bàn riêng về học tập, bạn bè và việc tự lập. Phần 5 chỉ có 11 năm nên không phải cả 12 cung đều có mốc. Ngoài 1–120 tuổi mụ không tạo đường dẫn.

**Duyên Phận và Gia Đình.** Đối chiếu năm của từng cặp ở phần 2 với chính năm đó ở phần 5. Năm trùng mốc dẫn về mục Mệnh chứa toàn bộ cặp. Trong từng năm, mỗi nhóm hoàn cảnh chỉ có một ví dụ, những cặp còn lại cùng hoàn cảnh có tên và cung vận. Các tình huống gồm thay đổi lịch học, người ở xa, chăm nom và đổi giờ làm. Không suy quan hệ huyết thống hay việc sống cùng nhà. Cách chọn mốc giữ quy ước R42.

[Logic](../web/year-links.mjs) · [Kiểm đường dẫn theo tuổi và cặp](../tests/r43.test.mjs) · [Thư phòng](../evidence/r43/reader.log)

## Đối chiếu năm bản in A5

| Mẫu | Trang R42 → R43 | Câu dài lặp R42 → R43 |
| --- | --- | --- |
| Trọn Đời | 69 → 72 | 10 → 10 |
| Duyên Phận | 83 → 83 | 1 → 1 |
| Gia Đình ba người | 106 → 107 | 8 → 9 |
| Gia Đình bốn người | 131 → 131 | 17 → 17 |
| Gia Đình năm người | 156 → 156 | 16 → 18 |

[Đo lặp](../evidence/r43/prose.csv) đếm số lần lặp sau lần đầu của câu trên 55 ký tự khi trích chữ, bỏ câu chứa “Căn cứ”. Tổng tăng từ 52 lên 55. Chưa xử lý hết ý tương tự ở các năm khác nhau. Đề nghị R44 rà tiếp hai mẫu ba và năm người.

Bản đầu có trang 69 Duyên Phận chỉ in nhãn phần 5. Đã đổi quy tắc ngắt trang, xuất lại cả năm mẫu, kiểm phần đầu trang 69 và [độ dài chữ trên từng trang](../evidence/r43/newvol.log). Không phát hiện trang trắng. [110 liên kết](../evidence/r43/reader.log) có đích ở 360, 768 và 1440 px. [120 mốc chuyển vận](../evidence/r43/boundaries.log) và [45 cặp đối chiếu](../evidence/r43/ages.log) qua kiểm tra. Tệp PDF dùng chỉ dẫn bằng chữ, thư phòng có liên kết bấm được.

## QA và giới hạn

* [Kiểm bản nền](../evidence/r43/baseline.log), [38 kiểm thử sách](../evidence/r43/focus.log), [330 kiểm thử ứng dụng và 2 mô phỏng](../evidence/r43/verification.log), [dựng](../evidence/r43/dist.log), [kiểm nguồn gốc](../evidence/r43/up.log). Đối chiếu mã băm bản cuối với bản in đã sửa. Lượt kiểm [giao diện](../evidence/r43/ui.log) và [hồi quy cũ](../evidence/r43/older.log) dùng bản trước sửa CSS in. Các cổng localhost và thời gian chờ đã được điều chỉnh cho Cloud.
* [Tái tạo dữ liệu tham chiếu](../evidence/r43/replay.log), [kiểm lịch](../evidence/r43/cal.log) và [phụ tinh](../evidence/r43/pair.log). Giữ các điểm chờ thẩm định về Hỏa Linh, Khôi Việt, độ sáng Thiên Phủ, Tứ Hóa Canh và Nhâm, ranh Tý, tháng nhuận và nguyệt hạn.
* [Bộ Gia Đình](../evidence/r43/members.log) ghép bốn sách riêng và một sách chung. [Bộ giờ Hợi](../evidence/r43/companion.log) khác mẫu giờ Ngọ so sánh. Tổng luận, Bát Tự và lịch Đinh Mùi vẫn là mẫu cố định.
* [Máy bàn](../evidence/r43/kit.log) có 4/66 tệp xác minh, 0/60 khối. [Dung lượng](../evidence/r43/storage.log) không đủ kho 38,58 GB. Chỉ cập nhật nhánh phát triển. Không đổi giá, triển khai, mở thanh toán hay đặt lịch tự động. Bản công khai giữ R24.
