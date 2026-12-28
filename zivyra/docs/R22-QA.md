# R22 · Thiên Thư

[Trang thử](https://zivyra.pages.dev/) · [Mẫu](https://zivyra.pages.dev/#mau) · [Git và danh sách tệp](../CHECKPOINT.md) · [Prompt R23](../SESSION-RECOVERY.md)

## Phạm vi

Louis duyệt cập nhật riêng bản thử Pages sau QA. Chọn nền đen ấm, ánh vàng, chữ ngà, sao SVG giảm hiệu ứng theo thiết bị, có nút đổi sang giấy sáng. Màu sao để phân biệt, không mã hóa ngũ hành. Bàn số máy tính có đường tam hợp và đối cung theo cung đang chọn. Điện thoại trình bày hai cột và chuyển đến chi tiết. Không sao chép lời luận hay đặt khóa thanh toán.

- Sách Trọn Đời có tám phần tính cả mở đầu. Ba thẻ tóm tắt lấy từ Mệnh, vòng Thái Tuế gốc và sao hóa Kỵ. Các đoạn đọc dùng lời gợi ý của ZIVYRA và nêu căn cứ. Mười hai tháng là lịch đọc, chưa an hạn tháng. Năm xem tính lúc gửi biểu mẫu bằng lịch âm Việt UTC+7, nhập năm khác hoặc tuổi mụ tùy chọn. Ngày sinh tương lai không có tuổi mụ hiện tại. Mốc thời gian chỉ dùng ở lớp xem.
- Duyên Phận dùng hai lá số. Gia Đình dùng hai đến năm, so từng cặp theo cùng địa chi, có mục Lộc và Kỵ. Không kết luận hợp khắc hay định lượng tình cảm. Chuyển loại sách nhóm làm mới biểu mẫu. Nhập liệu nhóm không lưu IndexedDB.
- Bát Tự thử nghiệm dùng kinh độ Mặt Trời từ Astronomy Engine, Lập Xuân, chia tháng theo tiết, đổi ngày lúc 0 giờ. Ngày và giờ hoàng đạo theo bảng TianShen của lunar-javascript 1.7.7, tháng tiết khí lấy ở 12 giờ UTC+7 cho lịch ngày. Chưa xét tuổi hay công việc, chưa có Thập Thần, dụng thần hoặc đại vận Tử Bình. Cần đối chiếu biên tiết độc lập.
- Kinh Dịch gieo ba đồng xu sáu lần, hào 6 và 9 đổi, thứ tự Văn Vương, gợi ý tự biên theo bát quái. PDF A4 chứa câu hỏi nếu nhập, thời gian, hào, quẻ và gợi ý. Xem sim nhận dạng mẫu đuôi, không định giá. Dùng dữ liệu tổng hợp trong kiểm thử.

## QA và tiến độ

[Baseline](../evidence/r22/baseline.log) · [Kiểm thử và build](../evidence/r22/verification.log) · [SHA-256](../evidence/r22/dist.log) · [Sách và công cụ](../evidence/r22/books.log) · [Ngoại tuyến qua Tết](../evidence/r22/time.log)

- PASS 189 bài trước sửa, 193 sau sửa. Hai build trùng nhau, 10 tệp, 1.114.624 byte. Ba múi giờ, kiểm lịch 27.394 ngày, 26 ca giao nhau, hai ca iztro bị chặn. Chromium 360, 768, 1440 px qua 24 lượt kiểm tra mới. Phiếu tải thành công, đọc mẫu PDF bằng pdftoppm. Khi máy ở New York và ngoại tuyến, lần lập trước và đúng 0 giờ Tết Việt 2026 trả lần lượt 2025 và 2026. Nguồn đối chiếu mẫu ngày 27/12/2026 là ảnh Louis cung cấp. Không dùng kết quả tính ra làm chuẩn.
- Tiến độ R00–R21 giữ nguyên. R22 tập trung giao diện và công cụ. Giữ 109 mục, 32 cặp đồng cung, 7 cặp giáp, 7 xung chiếu, 7 nhóm tam hợp. R21 đã kiểm upstream 27 bài. Không chạy lại upstream ở R22. Chưa có RC.
- WAIT R23 kiểm vòng Tràng Sinh, Thai và Dưỡng, đổi thế hệ SQLite trong verifySnapshot, đối chiếu biên tiết khí và kiểm thiết bị thật. Chưa có bản luận năm kiểu sách cổ về sao hạn, vận niên và dự báo từng tháng.
- HOLD thẩm định nghiệp vụ Việt, Hỏa Linh, Khôi Việt, Xương Khúc, Thiên Phủ, Thủy – Hỏa, lịch sử múi giờ, giấy phép dữ liệu, ánh xạ Ouranic, RLS thật và phát hành. Dataset kế thừa 4/66 tài sản, 0/60 shard. Không tải kho 38.577.854.830 byte. Không đổi upstream, main, không PR, CI, migration, telemetry hay bật phí. Chưa đo hạn mức Pages còn lại.
- PASS kiểm tra cập nhật PWA, 2/2 bài hạ tầng local, hai npm audit không báo lỗ hổng. 2 CPU, RAM 179.081.216 / 8.589.934.592 byte ở cuối QA, còn khoảng 8,41 GB. Đĩa đã dùng 1.466.929.152 byte, còn khả dụng 6.504.206.336 byte trước đóng gói.
- [Pages](../evidence/r22/pages.json) Direct Upload sau khi Louis duyệt. [Đối chiếu công khai](../evidence/r22/public.log) đủ 9 tệp HTTP 200 trùng byte, kèm các header. Bản trước f2084229-dd15-47bd-b6f3-8414212417d3. Đóng hết thẻ cũ rồi vào lại nếu PWA chờ cập nhật.
- PASS 24/24 lượt [Chromium trên tên miền chính](../evidence/r22/live.log). FAIL không còn lỗi trong các bài chạy. Kết quả này chưa thay thế nghiệm thu nghiệp vụ.
