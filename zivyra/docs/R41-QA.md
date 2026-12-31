# R41 · Giao vận trong đời một người và trong gia đình

Bản phát triển nối tiếp [R40](R40-QA.md). Giữ tám mục chính, bốn kết luận cơ bản, cách an sao, giá và bản công khai R24. Sách dùng hồ sơ giả lập. Các cảnh đời là lời diễn giải theo văn hóa Tử Vi, không phải sự kiện được xác nhận.

## Nên đọc từ đâu

* **Trọn Đời, phần 3.** Ở mẫu giờ Ngọ, mốc 2040–2041 nối Phu Thê có Tử Vi với Tử Tức có Thiên Cơ. Sách phân biệt Kỵ của hai đại vận, trước ở Phúc Đức, sau ở Điền Trạch. Lời bàn đi từ cách quyết việc chung đến việc hướng dẫn người ít kinh nghiệm mà vẫn để họ tự quyết. Không suy rằng năm đó phải sinh con hay đổi nhà.
* **Duyên Phận, phần 3.** Tìm “Nhìn cùng một năm” để xem tuổi và vận hai người trong cùng một năm, rồi đối chiếu mốc riêng của từng người. Khi hai người cùng theo một chiều an vận, ví dụ chung chỉ kể một lần trong chặng đó.
* **Gia Đình bốn người, đại vận thứ ba.** Năm 2002 chỉ có hai người đang trong phạm vi của bảng. Bố 24 tuổi mụ vào vận Phu Thê, mẹ 22 tuổi mụ đang ở vận Phụ Mẫu. Đến năm 2028, An 25 tuổi mụ vào vận Phúc Đức trong khi bố và mẹ đang ở hai vận khác nhau. Cùng một chặng thứ ba của mỗi người rơi vào những năm khác nhau.
* **Phần 2 của Trọn Đời.** Khi luận việc sửa nhà, Điền Trạch đặt câu chuyện vào quãng đường đi lại của người tới thay ca. Tật Ách nhìn đến thời gian hồi sức. Huynh Đệ bàn cách tính công của người trực tiếp trông thợ, thay vì chỉ cộng tiền mỗi người đã đóng. Ba cung vẫn dùng đúng vị trí sao của lá số.
* **Phần 7.** Đối chiếu Thân và Phúc Đức để lý giải việc nên trao lại cho người sau, phần nào nên tự thu xếp. Với cung vô chính diệu, sao chiếu vẫn ghi rõ xuất xứ.

## Cách dựng lời luận

[Chuyển vận](../web/turning-points.mjs) dùng mốc đầu đại vận và năm sinh âm lịch. Có tám ranh giữa chín đại vận, hai chiều đi cung, 16 cảnh theo lứa tuổi. Phần luận cá nhân lấy sao ở hai cung liên tiếp, so Hóa Kỵ theo can mỗi vận và nêu trường hợp Lộc, Kỵ đổi chỗ khi có căn cứ. Bảng ghi năm cuối vận cũ và năm đầu vận mới, không ấn định ngày xảy ra biến cố. [Tam hợp](../web/synthesis.mjs) có 12 tình huống theo cung đang xét.

Trong sách chung, chỉ liệt kê người có tuổi mụ thuộc một trong chín vận in trong sách, cần ít nhất hai người. Một năm trùng đầu vận chỉ in tại chặng có số thứ tự nhỏ nhất. Không nội suy tuổi thọ hay khẳng định các thành viên cùng sống trong một nhà. Lời gợi ý ở đầu bảng dùng một tình huống tiêu biểu. Từng dòng còn lại phục vụ tra cứu, chưa có bài luận riêng cho từng cặp ở mọi năm.

## Năm mẫu A5

| Sách | Trang R40 | Trang R41 | Lặp R40 | Lặp R41 |
| --- | ---: | ---: | ---: | ---: |
| Trọn Đời | 65 | 69 | 21 | 10 |
| Duyên Phận | 77 | 82 | 3 | 1 |
| Gia Đình 3 người | 99 | 105 | 17 | 8 |
| Gia Đình 4 người | 121 | 129 | 24 | 17 |
| Gia Đình 5 người | 145 | 153 | 27 | 17 |
| Tổng | 507 | 538 | 92 | 53 |

[Đo lặp](../evidence/r41/prose.csv) bằng cùng scripts/book-repetition.py. Dùng pdftotext, gom khoảng trắng, đếm lần xuất hiện thêm của câu trên 55 ký tự trong cùng quyển, bỏ câu chứa “Căn cứ”. Giảm 39 lần, khoảng 42%. Phép đo không phát hiện mọi ý giống nhau. [Đo riêng từng kỳ](../evidence/r41/periods.csv) trên 15 trường hợp vẫn có 13 câu lặp giữa các năm và 4 câu giữa các tháng như R40. Những ý về đổi nghề, cách phân công và giữ lời hẹn còn trở lại ở nhiều chương. Chưa đạt mức biên tập riêng thủ công.

[Kiểm A5](../evidence/r41/newvol.log) không phát hiện trang trắng theo tiêu chí trích xuất chữ. [Đối chiếu 45 cặp chặng](../evidence/r41/ages.log) ở 360 và 1440 px. [Thư phòng](../evidence/r41/reader.log) có 85 liên kết ở 360, 768 và 1440 px. Số trang là số đo trên mẫu, có thể đổi theo hồ sơ và máy in.

[Kiểm phần chuyển vận](../scripts/audit-transitions.py) chạy với thư mục chứa năm tệp fragment do scripts/editions-qa.py tạo. [Kết quả](../evidence/r41/boundaries.log) đủ 120 lần giao vận, 26 năm chung ở mẫu bốn người và 35 năm chung ở mẫu năm người. Kiểm năm liền kề và tuổi mụ theo năm âm, kể cả ngày sinh trước Tết. Các mẫu đó dùng cùng hồ sơ với R40.

## Kiểm thử và giới hạn

* [Bản nền](../evidence/r41/baseline.log) khớp 12 tệp. [Kiểm ứng dụng](../evidence/r41/verification.log) gồm 326 kiểm thử, 2 kiểm thử mô phỏng hạ tầng, kiểm phụ thuộc, dựng hai lần, Chromium và PWA. [Mã băm bản cuối](../evidence/r41/dist.log). [Nguồn gốc](../evidence/r41/up.log) kiểm riêng ở 048daec với typecheck và chuỗi 27 lệnh.
* Lần kiểm tập trung đầu tiên có lỗi do đoạn mới thay đổi thứ tự đoạn văn. Đã sửa phép kiểm trong tests/r39.test.mjs để chọn theo tên người, vẫn kiểm năm, tuổi và vị trí tiểu hạn. [34 kiểm thử tập trung](../evidence/r41/focus.log) đạt sau sửa. Bộ ứng dụng chạy trong lúc biên tập. Các kiểm thử về sách chạy lại sau lần sửa cuối, các bản dựng được so mã băm.
* [Giao diện](../evidence/r41/ui.log) và [hồi quy cũ](../evidence/r41/older.log) dùng bản trước khi tinh chỉnh tam hợp ở sách cá nhân. Cổng thử nội bộ và thời gian chờ được điều chỉnh cho Cloud. [Đối chiếu giao diện cuối](../evidence/r41/comparison.log), [Trọn Đời giờ Ngọ](../evidence/r41/single.log), [bốn thành viên](../evidence/r41/members.log) và [giờ Hợi](../evidence/r41/companion.log) dùng bản sau sửa. Duyên Phận và Gia Đình dùng lời luận chung. Bản 67 trang trong nhật ký in đầu đã được thay bằng bản 69 trang ở gói cuối.
* [Đối chiếu nguồn](../evidence/r41/replay.log), [Thiên Tài, Thiên Thọ](../evidence/r41/pair.log) và [lịch](../evidence/r41/cal.log) giữ các phép kiểm lịch Việt, giờ Tý, 900 ranh tiết, Lập Xuân, hai nguồn an sao và văn bản cổ đã lưu. Không dùng kết quả tự đối chiếu để công nhận một trường phái.
* Bộ bốn quyển dùng hồ sơ giờ Hợi. Ba quyển Tổng luận, Bát Tự và lịch Đinh Mùi 354 ngày vẫn là [mẫu cố định](../evidence/r41/extra.log), chưa sinh tự động theo khách. Gói gia đình ghép bốn bản riêng và một bản chung. Chưa mở thanh toán.
* [Kiểm bộ máy bàn](../evidence/r41/kit.log) xác minh 4/66 tệp, 0/60 khối nội dung. [Dung lượng](../evidence/r41/storage.log) không đủ cho gói 38,58 GB. Chưa tải kho lớn và chưa đặt lịch tự động.

## Chờ xác minh

Giữ các điểm chưa thống nhất về Hỏa Linh, Khôi Việt, độ sáng Thiên Phủ và Xương Khúc, Tứ Hóa Canh, Nhâm, ngày đổi giờ Tý và tháng nhuận. Chưa có mẫu độc lập mới để thẩm định nguyệt hạn. Chưa nghiệm thu sản xuất. Chỉ cập nhật nhánh phát triển.
