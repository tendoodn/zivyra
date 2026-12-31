# R45 · Năm nhuận và lời luận tháng

Tiếp nối [R44](R44-QA.md). Giữ tám phần của sách, bốn kết luận cơ bản và cách an sao. Các ví dụ dùng hồ sơ giả định. Lời bàn dùng cho chiêm nghiệm văn hóa, còn chờ thẩm định.

## Cách đọc

Khi lập sách ở năm hiện tại, phần 6 bắt đầu từ tháng âm kế tiếp và đếm 12 tháng liên tục, kể cả tháng nhuận. Khi xem riêng năm khác trong Sách Trọn Đời, sách bắt đầu từ tháng Giêng và theo lịch năm đó. Ví dụ năm 2025 có tháng Sáu, tháng Sáu nhuận rồi tháng Bảy. Cả 13 kỳ đều dẫn về năm 2025 ở phần 5. Sách đôi và gia đình dùng chuỗi tháng tính từ ngày lập. Xem [mã tạo mẫu](../scripts/month-proof.mjs) và [kiểm tra ba chiều rộng](../evidence/r45/month.log).

Ở năm 2050, tháng Ba nhuận khiến tháng 11 âm là kỳ thứ 12 trong phạm vi kiểm tra. Lịch dừng ở 31/12/2050 dương. Đã sửa phép thử cũ nhầm số kỳ với số thứ tự tháng cuối. Không tự quay về tháng Giêng khi lịch hết dữ liệu.

Khi một cung trở lại, lời luận cho người lớn có tình huống riêng theo từng cung. Với Quan Lộc, lần trở lại xét phần trách nhiệm được giao thêm và quyền quyết định đi kèm. Với Phu Thê, người nhớ lịch và nhắc việc vẫn có thể chịu phần nặng dù hai bên đã chia đều số việc. Sách chung gộp các lời giống hệt trong tháng, giữ tên và căn cứ từng người. Đã sửa một câu lặp về Tử Tức phát hiện ở lần in thử đầu.

## Đối chiếu và giới hạn

* [927 kỳ âm, 28 tháng nhuận](../evidence/r45/months.log) khớp thứ tự tháng bắt đầu từ 1976 đến hết phạm vi lịch Việt năm 2050. Dùng scripts/reference-vn.py với --calendar rồi truyền đường dẫn bảng ngày vào [check-year-months](../scripts/check-year-months.mjs).
* [3.456 vị trí](../evidence/r45/seats.log) trên 24 lá số âm lịch, hai giới, 12 năm xem 2020–2031. [Phép đếm đối chiếu](../scripts/check-month-seats.mjs) viết lại từ cách đi cung của littleduckcoding, core/main.py, _init_tieuhan và _init_nguyethan. Đếm từ cung tiểu hạn, lùi theo tháng sinh, tiến theo giờ sinh rồi tháng xem. Chỉ so quy tắc tháng thường trên đầu vào đã biết. Chưa đối chiếu đầu ra trực tiếp của chương trình ngoài. Chưa xác nhận trường hợp sinh tháng nhuận, giờ Tý muộn hoặc cách xử lý riêng của các phái. Việc dùng chung cung cho tháng chính và nhuận vẫn là giả định thử nghiệm.
* [Bản in A5](../evidence/r45/newvol.log) không có trang trắng. Trọn Đời 73 trang, Duyên Phận 86, Gia Đình 3, 4 và 5 người lần lượt 107, 132 và 159 trang. [So câu lặp](../evidence/r45/prose.csv) cho năm bản in vẫn là 55 lần như R44, gồm 10, 0, 9, 18 và 18 lần tương ứng. Chỉ đếm câu dài hơn 55 ký tự ngoài phần có chữ “Căn cứ”. Chưa đo được mức giảm trên toàn sách.

* [Chạy lại 335 kiểm thử sau lần sửa lời cuối](../evidence/r45/final-tests.log). Bộ kiểm tra giao diện cũ chạy trên bản trước lần chỉnh câu Tử Tức. Đã in và kiểm tra lại năm sách trên bản cuối.
* [Mốc R44](../evidence/r45/baseline.log), [43 kiểm thử sách](../evidence/r45/focus.log), [335 kiểm thử ứng dụng, hai mô phỏng, dựng và ngoại tuyến](../evidence/r45/verification.log), [nguồn gốc](../evidence/r45/up.log), [mã băm](../evidence/r45/dist.log). Dùng Chromium cục bộ, tăng thời gian chờ và dùng các cổng localhost riêng cho QA.
* [Giao diện](../evidence/r45/ui.log), [hồi quy](../evidence/r45/older.log), [đối chiếu lịch](../evidence/r45/cal.log) và [kiểm nguồn](../evidence/r45/replay.log). Giữ các dị biệt Hỏa Linh, Khôi Việt, Thiên Phủ, Tứ Hóa Canh và Nhâm, giờ Tý và tháng nhuận chờ thẩm định.
* [Bộ gia đình](../evidence/r45/members.log) có bốn cuốn riêng và một cuốn chung. [Bộ giờ Hợi](../evidence/r45/companion.log) khác mẫu giờ Ngọ dùng để so sánh. Tổng luận, Bát Tự và lịch Đinh Mùi vẫn là bản mẫu cố định.
* [Máy bàn](../evidence/r45/kit.log) xác minh 4/66 tệp, 0/60 khối dữ liệu. [Dung lượng](../evidence/r45/storage.log) không đủ cho 38,58 GB. Chỉ cập nhật nhánh phát triển, giữ bản công khai R24. Không đổi giá, mở thanh toán, triển khai hoặc đặt lịch tự động.
