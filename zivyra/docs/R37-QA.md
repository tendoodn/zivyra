# R37 · Một buổi làm muộn qua ba cung

Từ [R36](R36-QA.md), ưu tiên lời văn trong chương mười hai cung. Website công khai giữ R24 theo bàn giao trước. Không thay giá, triển khai hay gọi dịch vụ tính phí.

## Những đoạn nên đọc cùng nhau

Trong mẫu Trọn Đời của Nguyễn Minh An, trang 12–13 kể lúc một người thợ phải chọn giữa tự sửa hàng và dành cả buổi dạy người mới. Trang 16 trở lại đơn hàng ấy khi khách xin khất tiền mà người cùng làm cần nhận công. Trang 18 kể buổi tối dưới góc nhìn của người ở nhà đang muốn đi học. Phần về anh chị em đưa người đọc trở lại đứa trẻ trong chương đầu.

Viết lại lời bàn của cả mười hai cung. Phần căn cứ giữ sao, độ sáng, đối cung, tam hợp, nhóm sao phụ và dấu Hóa. Cách an sao giữ nguyên. Những cảnh trong sách là ví dụ, chưa biết chuyện gì thực sự xảy ra với người đọc. Phần kể chuyện có đoạn dùng chung. Chưa phân nhánh hết theo tuổi, nghề, hoàn cảnh hôn nhân. Phần căn cứ vẫn có thể dài trên màn hình nhỏ.

Chạy node scripts/book-comparison.mjs để xuất trang đối chiếu. Bốn chủ đề, năm lá số giả định cùng ngày tháng và giờ nhưng khác năm hoặc giới tính. Mỗi đoạn có vạch vàng khác ít nhất một mẫu, có thể chỉ khác một phần. [Kiểm giao diện](../evidence/r37/comparison.log) trên Chromium ngoại tuyến bằng cách nạp trực tiếp nội dung HTML do chính sách trình duyệt chặn đường dẫn file. Mở đủ 20 mục ở 360 và 1440 px.

## Đọc và in

[Đếm lặp trên PDF](../evidence/r37/prose.csv) với scripts/book-repetition.py trên cùng năm mẫu. Trọn Đời từ 50 xuống 46 trang A5, câu dài lặp nguyên văn từ 26 xuống 23. Duyên Phận giữ 29 trang, số lặp từ 3 xuống 1. Gia Đình ba, bốn và năm người có 40, 45 và 54 trang, số lặp lần lượt 10, 24 và 36. Tổng 214 trang. Phép đo chỉ đếm lần sau của câu trên 55 ký tự, bỏ câu chứa “Căn cứ” nên việc chuyển đoạn kỹ thuật xuống chú thích có ảnh hưởng. Không dùng con số này để suy ra độ hay hoặc phần trăm cá nhân hóa.

[In sách](../evidence/r37/newlast.log) · [Gia đình](../evidence/r37/family.log) · [Rà trang](../evidence/r37/newvol.log) · [PDF](../evidence/r37/pdf.log). Không thấy trang trắng. Kiểm riêng nhóm năm hồ sơ cùng lá số và tên trùng cả nhãn phân biệt. Đủ mười cặp khác tên. Số hồ sơ vẫn phụ thuộc thứ tự nhập.

## Kỹ thuật và tài nguyên

[25 kiểm tra tập trung](../evidence/r37/focus.log) · [Ứng dụng và mô phỏng](../evidence/r37/verification.log) · [Upstream](../evidence/r37/up.log) · [Giao diện](../evidence/r37/ui.log) · [Hồi quy](../evidence/r37/older.log) · [SHA-256](../evidence/r37/dist.log).

[Nguồn](../evidence/r37/replay.log) · [Kiểm tra sao và tháng](../evidence/r37/pair.log) · [Bảng tra](../evidence/r37/cal.log) · [Máy bàn](../evidence/r37/kit.log) · [Ổ đĩa](../evidence/r37/storage.log). Còn 3,18 GB tại lần đo, thiếu 35,40 GB cho bản nén mới. Đã xác minh 4/66 tệp, chưa tải 60 phần nội dung. Giữ ghi công Ouranic và 王多鱼AI. Chờ quyền sử dụng, máy bàn, chuyên gia, kiểm thử thiết bị thật và đối chiếu 929 ngày lệch, 188 mốc khác phút. Chưa nghiệm thu phát hành.
