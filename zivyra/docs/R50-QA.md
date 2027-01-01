# R50 · Ba cuốn sách viết cho người đọc phổ thông

Tiếp nối [R49](R49-QA.md). Bản phát triển, chưa phát hành. Đọc bản phổ thông trước, mở “Xem căn cứ và lời luận chi tiết” tại từng mục khi muốn đối chiếu. Hai nút in A5 dùng chung hồ sơ. Bản tra cứu giữ nguyên phụ lục học thuật và phần danh tự khi đã nhập tên. Bản dễ đọc gồm mở đầu và bảy phần chính, ghi tên trên bìa nếu đã nhập.

## Bản đọc mở rộng

Theo đề nghị gấp đôi bản phổ thông đã đọc, giữ nguyên khổ A5, cỡ chữ, tiêu đề và dữ liệu mẫu. Mốc so sánh là bản mở trong doc-sach.html trước khi bổ sung 90 năm cho từng người. Số trang thực tế phụ thuộc hồ sơ, số thành viên, thời gian lập và trình in.

Sách | Trang trước → sau | Số đơn vị cách nhau bằng khoảng trắng | Mốc năm trong chín chặng
---|---|---|---
Trọn Đời | 35 → 70 | 9.139 → 22.429 | 90
Duyên Phận | 45 → 96 | 13.873 → 32.511 | 180
Gia Đình | 59 → 122 | 18.797 → 42.590 | 270

[Đo độ dài, kiểm tra số năm và đoạn trùng](../evidence/r50/growth.log) · [Màn hình và trang đọc](../evidence/r50/double.log) · [A5](../evidence/r50/doublecheck.log). Mỗi năm ghi tuổi mụ, chuyện cần lưu ý, điều kiện thuận hoặc khó và cách ứng xử. Các năm cùng chủ đề của nhiều thành viên được đặt cạnh nhau, chỉ kể tình huống chung một lần. Kho 108 tình huống chia theo chín giai đoạn và mười hai mặt đời sống. Độ tuổi chỉ là bối cảnh để chọn ví dụ. Mốc cuối không hàm ý tuổi thọ.

Không thấy hai đoạn văn giống hệt nhau dài từ 25 đơn vị trở lên trong cùng một bản in mẫu. Phép kiểm so sánh nguyên văn, không đo được sự gần nghĩa. Một số cấu trúc câu và chủ đề về công việc, thu chi, quan hệ còn trở lại theo năm. Trang cuối Trọn Đời và trang 78 Duyên Phận ít chữ. Không có trang trắng. Bản thử vẫn cần đọc soát thủ công. Không dùng độ dài làm bằng chứng về độ chính xác.

Để kiểm lại với các tệp .fragment và .pdf trong thư mục qa/pho-thong, chạy python scripts/check-everyday.py THU_MUC. Bản đọc ở doc-sach.html và ba PDF phổ thông nằm cùng cấp với HANDOFF.md. Các tệp cùng tên ngay trong qa/ là bản tra cứu.

## Sách và cách đọc

- **Trọn Đời** đi từ mười nhận xét đến những năm đầu đời, mười hai mặt cuộc sống, chín chặng tuổi, ba năm nhìn lại, năm đang xem và mười năm tiếp, từng tháng, lời dặn và những năm về sau. Ví dụ nhận chức mới còn cần tính ai làm thay việc cũ. Tiền một cửa hàng thu được cần so với ngày đến hạn thanh toán.
- **Duyên Phận** đặt lời của hai người cạnh nhau, bàn việc ai hoãn cơ hội nghề nghiệp, lịch về hai bên gia đình, tiền riêng và tiền chung, cách hẹn lại khi yêu xa và cách làm lành. Giữ tên từng người và gộp những lời trùng hẳn.
- **Gia Đình** tách công chăm sóc và tiền góp, cách chia giờ đón con, chỗ yên tĩnh trong nhà, tiếng nói của ông bà và cha mẹ. Từng người có mốc năm và tuổi riêng. Chương năm đi đến mười hai năm sau năm xem.
- Giữ tên đề mục theo mẫu. Giải nghĩa “cung”, “đại vận”, “tuổi mụ” trong lời dẫn. Mỗi đoạn mở đầu có đường dẫn tới phần hai. Lời kể dùng các tình huống minh họa chung đan với nhận xét theo dữ liệu từng lá số. Không xác nhận tiểu sử, dự báo chắc chắn hay suy bệnh. Các hồ sơ in thử đều giả lập. Bản phổ thông dành phần lớn dung lượng cho các ví dụ thay vì bảng sao. Một số người cùng đặc điểm sẽ gặp lại ví dụ hoặc cách diễn đạt tương tự.
- Các phần tra cứu, bộ sách gộp cũ và bản đối chiếu vẫn có thuật ngữ. Dùng scripts/everyday-qa.py rồi scripts/reading-room.py THU_MUC --plain để tái tạo ba bản phổ thông và trang đọc. [QA ba bản](../evidence/r50/double.log) · [Kiểm PDF](../evidence/r50/doublecheck.log).

## Căn cứ và giới hạn

Đã thêm [24 bộ chính tinh](../evidence/r50/pair.log), mỗi bộ có lời riêng cho Tuần, Triệt và trường hợp cùng gặp cả hai. Không thay độ sáng sao hay kết quả an sao. Phần tra cứu dùng mốc năm đầu và cuối chặng thực tế để giải thích sự chuyển tiếp. Chưa xem những lời biên tập là kết luận của sách cổ. Phần thường đọc sử dụng cùng dữ liệu gốc, đưa việc nên làm lên trước. Còn cần độc giả và người thẩm định đọc trọn sách.

[Biên chặng](../evidence/r50/boundaries.log) · [Bản in đối chiếu](../evidence/r50/newvol.log) · [Câu lặp bản tra cứu](../evidence/r50/prose.csv). Các lượt so sánh chi tiết và hồi quy các công cụ cũ chạy trong đợt đầu R50. Sau đó thêm bản dễ đọc, kiểm lại riêng giao diện sách, từng đề mục và bản in phổ thông. [Kiểm ứng dụng](../evidence/r50/all-final.log) · [Dựng lại](../evidence/r50/rebuild.log) · [Trình duyệt](../evidence/r50/rebrowser.log).

Đã kiểm lại [lịch Việt](../evidence/r50/months.log), [phép đếm tháng thường](../evidence/r50/seats.log) và [336 hồ sơ tháng nhuận](../evidence/r50/leap-birth.log). Chưa có đối chứng riêng về cách an nguyệt hạn tháng nhuận. Chưa thử thiết bị vật lý hay Supabase thật.
* [Mốc R49](../evidence/r50/baseline.log), [59 kiểm thử sách](../evidence/r50/focus.log), [351 kiểm thử lượt đầu ứng dụng, hai mô phỏng, dựng và ngoại tuyến](../evidence/r50/verification.log), [nguồn gốc](../evidence/r50/up.log), [mã băm](../evidence/r50/dist.log). Dùng Chromium cục bộ, tăng thời gian chờ và dùng các cổng localhost riêng cho QA.
* [Giao diện](../evidence/r50/ui.log), [hồi quy](../evidence/r50/older.log), [đối chiếu lịch](../evidence/r50/cal.log) và [kiểm nguồn](../evidence/r50/replay.log). Giữ các dị biệt Hỏa Linh, Khôi Việt, Thiên Phủ, Tứ Hóa Canh và Nhâm, giờ Tý và tháng nhuận chờ thẩm định.
* [Bộ gia đình](../evidence/r50/members.log) có bốn cuốn riêng và một cuốn chung. [Bộ giờ Hợi](../evidence/r50/companion.log) khác mẫu giờ Ngọ dùng để so sánh. Tổng luận, Bát Tự và lịch Đinh Mùi vẫn là bản mẫu cố định.
* [Máy bàn](../evidence/r50/kit.log) xác minh 4/66 tệp, 0/60 khối dữ liệu. [Dung lượng](../evidence/r50/storage.log) không đủ cho 38,58 GB. Chỉ cập nhật nhánh phát triển, giữ bản công khai R24. Không đổi giá, mở thanh toán, triển khai hoặc đặt lịch tự động.

Trình duyệt chạy trên các lượt dựng R50 trước và sau khi thêm chế độ đọc. Lượt cuối thay đổi nội dung sách đã được in và kiểm tra riêng bằng scripts/everyday-qa.py. Hồi quy R25 gặp hết giờ khi chụp màn hình, chạy lại với thời gian chờ dài hơn. Không dùng dữ liệu khách hàng.
