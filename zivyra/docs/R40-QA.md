# R40 · Khi một người đi qua chín đại vận

Bản phát triển tiếp nối [R39](R39-QA.md). Sách và ảnh kiểm thử dùng người giả định. R40 giữ nguyên cách an sao, giá và bản công khai R24.

## Đọc theo các mục trong ảnh

Trong **Luận giải cơ bản · Những gì lá số cho thấy**, bốn kết luận lần lượt nói về công việc và công danh, tiền bạc và nhà đất, tình duyên và gia đạo, sức khỏe và phúc đức. Từ đó có thể lần theo từng cung, sao tọa thủ, cặp tam hợp và cung xung chiếu. Cung vô chính diệu ghi rõ sao mượn từ đối cung. Không lấy một phụ tinh để phán chuyện đã xảy ra.

Phần tra sao phân biệt chính tinh, cát tinh, sát và hung tinh, các phụ tinh khác, vòng Tràng Sinh. Khi có dữ liệu, người đọc thấy độ sáng, Tứ Hóa, Tuần và Triệt, các lớp vận và tháng âm. Giữ riêng nguồn lưu tinh bổ sung với Tứ Hóa của bàn số. Chỉ hiện nhóm và độ sáng đã có căn cứ. Nguyệt hạn là phép thử, tháng nhuận đi cùng số tháng. Không suy ra một tháng chắc chắn cưới hay một năm nhất định mất tiền.

Ba sách có cùng tám mục. Khoảng tuổi do cục và thứ tự vận quyết định. Năm xem lấy từ hồ sơ khi lập, không đóng đinh theo năm trên ảnh.

1. **Mở đầu · Mười lời đúc kết chính** dẫn về từng phần có căn cứ.
2. **Những năm đầu đời** bàn cách được dìu dắt, học tự quyết và phản ứng trước một lần làm sai. Không nhận một cảnh minh họa là ký ức của người đọc.
3. **Mười hai cung và cách cục của lá số** thêm mười hai tình huống. Khi đọc Tài Bạch, hai người cùng biết lo vẫn có thể bất đồng vì một người lĩnh lương đều, người kia phải chờ khách trả. Việc cần phân biệt là ngày phải trả và ngày tiền thực về. Sách chung đối chiếu từng người, gom người cùng thế sao và chỉ chỗ đã giải nghĩa sao.
4. **Từng đại vận** nối chín chặng với tâm tính ở Mệnh. Trẻ đang học cần chỗ thử sức. Khi đã lớn tuổi, trọng tâm chuyển sang tự chủ, truyền nghề và chăm nom. Bảng đi kèm ghi 90 năm mỗi người, tuổi mụ, tiểu hạn và nơi Tứ Hóa chạm hạn hoặc vị trí Lộc, Kỵ. Bảng này dùng để tra, không phải 90 bài luận riêng.
5. **Ba năm vừa qua, từng năm** phân biệt năm đã sống và thời gian trước khi sinh.
6. **Năm nay và mười năm tới, từng năm** mở rộng thành mười hai năm tới ở Gia Đình. Phân biệt năm chung với tuổi riêng của mỗi người.
7. **Mười hai tháng tới, từng tháng** đặt việc của tháng vào hoàn cảnh của lứa tuổi.
8. **Lời dặn và hậu vận** trở lại chuyện gia đình, quyền tự quyết và phần muốn để lại cho người sau. Màu, hướng và tuổi hợp thuộc tập quán tham khảo.

Trong Duyên Phận, cùng một thay đổi chỗ làm được nhìn cả từ người nhận việc lẫn người phải xoay lại lịch nhà. Trong Gia Đình, người lớn và con có thể đang ở hai bước chuyển khác nhau. Mẫu bốn người đi kèm bốn cuốn cá nhân theo đúng ngày giờ và giới tính của mẫu chung. [Trình xuất](../scripts/editions-qa.py) nhận FAMILY_MEMBER từ 1 tới 4 với HOUSEHOLD_SIZE mặc định.

## Mẫu bốn quyển độc lập

Quyển Tử Vi dùng bản Trọn Đời giờ Hợi riêng cho bộ bốn. Bản Trọn Đời giờ Ngọ ở bảng so sánh giữ nguyên giờ của R39 để đối chiếu. [Ba quyển bổ sung](../scripts/companion-sample.mjs) chỉ dùng mẫu Nguyễn Minh An, 17/02/2007 giờ Hợi. Chọn 22 giờ UTC+7 để tính thử Bát Tự. Tổng luận đối chiếu hai phép đọc và mười năm. Bát Tự có tứ trụ, tàng can, Thập Thần, ngũ hành và chín vận, mỗi vận có mười năm tra cứu. Khởi vận ước theo khoảng lùi về Lập Xuân, ba ngày ứng một năm. Năm chuyển vận chỉ xấp xỉ. Lịch Đinh Mùi có 12 phần luận tháng và 354 dòng ngày từ 06/02/2027 đến 25/01/2028. Mỗi ngày ghi âm dương lịch, can chi, trực và thần ngày.

Chạy node scripts/companion-sample.mjs với thư mục đầu ra rồi chạy python scripts/print-companion.py cùng thư mục đó. [Kiểm tra PDF](../evidence/r40/extra.log). Ba bản này chưa có nút sinh theo người dùng. Thơ, họa tiết còn dùng chung. Bộ gia đình cũng đang đóng gói thủ công từ các lượt xuất riêng.

## Kết quả đọc và in

| Mẫu | R39 | R40 | Câu dài lặp R39 → R40 |
| --- | ---: | ---: | ---: |
| Trọn Đời | 45 | 65 | 22 → 21 |
| Duyên Phận | 45 | 77 | 1 → 3 |
| Gia Đình 3 người | 61 | 99 | 7 → 17 |
| Gia Đình 4 người | 72 | 121 | 14 → 24 |
| Gia Đình 5 người | 86 | 145 | 12 → 27 |

[PDF](../evidence/r40/newvol.log) · [Thành viên](../evidence/r40/members.log) · [Đại vận](../evidence/r40/ages.log) · [Lặp toàn văn](../evidence/r40/prose.csv) · [Lặp theo kỳ](../evidence/r40/periods.csv)

Năm bản in tăng từ 309 lên 507 trang A5. Không có trang trắng theo phép kiểm văn bản trích xuất. Số trang tùy lá số, font và cách in. So sánh cùng năm hồ sơ, 45 cặp đại vận trong tệp doi-chieu-dai-van.html. Đọc ba sách ở thu-phong.html với mục lục từng quyển. Có thể tạo lại từ các tệp fragment của editions-qa.py bằng scripts/reading-room.py.

Đếm số lần lặp sau lần đầu của câu dài hơn 55 ký tự sau khi gom khoảng trắng, bỏ câu chứa “Căn cứ”. Không coi đây là thước đo duy nhất của chất văn. Trên 15 trường hợp của ba năm xem, số câu lặp trong lời luận năm giảm từ 17 xuống 13, lời luận tháng vẫn là 4. Trên toàn sách chung, việc thêm nhiều người và cung vẫn làm tăng lặp. Lần sửa cuối đã tách lời khuyên về hai cung đối chiếu theo từng hoàn cảnh. Trước lần sửa đó, bốn bản chung có lần lượt 9, 27, 39, 49 lần lặp. Cần biên tập tiếp những ý gần nhau như sự an ổn ở Phúc Đức, lời dặn khi tuổi cao và việc nhường quyền cho người sau.

## Kiểm thử và nguồn

* [Mốc R39](../evidence/r40/baseline.log) khớp 12 tệp. [Đối chiếu](../evidence/r40/replay.log) gồm hai checkout an sao, lịch, giờ Tý, 900 mốc tiết khí, thời điểm qua nửa đêm và các phép kiểm dữ liệu cũ. Đối chiếu tệp trích và mã băm không đồng nghĩa đã thẩm định toàn văn mọi cổ bản.
* [Nguồn gốc](../evidence/r40/up.log) ở 048daec, typecheck và 27 lệnh kiểm thử. Phiên bị ngắt sau 21 lệnh nên chạy tiếp 6 lệnh trên cùng checkout sạch.
* [Kiểm ứng dụng](../evidence/r40/verification.log) gồm 322 kiểm thử, 2 kiểm thử mô phỏng, hai lượt npm audit, kiểm trình duyệt và ngoại tuyến. [Giao diện sách](../evidence/r40/ui.log) và [các phiên bản trước](../evidence/r40/older.log) dùng Chromium ở 360, 768 và 1440 px. Bản chạy cục bộ dùng cổng localhost riêng và tăng thời gian chờ khi cần.
* Sau lần sửa lời khuyên ở sách chung, chạy lại [322 kiểm thử](../evidence/r40/post.log), [dựng và kiểm PWA](../evidence/r40/rebuild.log), [ba sách](../evidence/r40/newlast.log), [gia đình lớn](../evidence/r40/family.log) và [thư phòng](../evidence/r40/reader.log). Các lượt kiểm giao diện cũ nêu trên dùng bản trước lần sửa câu chữ này. [Mã băm](../evidence/r40/dist.log) dành cho bản cuối.
* [Dung lượng](../evidence/r40/storage.log) và [thử bộ máy bàn](../evidence/r40/kit.log). Đã xác minh bốn tệp nhỏ trên tổng 66, chưa tải khối dữ liệu nào trong 60 khối. Gói nén 38,58 GB để lại cho máy bàn. Không đặt lịch tự động.

## Chờ thẩm định

Giữ nguyên các dị biệt về độ sáng Thiên Phủ, Hỏa Linh, Khôi Việt, Tứ Hóa Canh và Nhâm, ranh giờ Tý và chuyển tháng. Cần ví dụ nguyệt hạn độc lập. Các lời luận là cách diễn giải văn hóa, không xác nhận biến cố, bệnh tật hay kết quả tài chính. Chưa triển khai R40, chưa mở thanh toán.
