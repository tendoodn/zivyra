# R38 · Những gì lá số cho thấy

Tiếp từ [R37](R37-QA.md). Bản phát triển chỉ dành để đọc thử. Không đổi giá, không mở bán, không chạy CI, không gọi dịch vụ tính phí và không triển khai lên Pages. Theo bàn giao, bản công khai vẫn là R24.

## Luận giải cơ bản

Trang kết quả mở bằng bốn nhóm trong ảnh Louis. Công việc, công danh đọc Quan Lộc và Nô Bộc. Tiền bạc, nhà đất đọc Tài Bạch và Điền Trạch. Tình duyên, gia đạo đọc Phu Thê, Phụ Mẫu, Huynh Đệ và Tử Tức. Sức khỏe, phúc đức đọc Tật Ách và Phúc Đức. Mệnh, Thiên Di cùng mười cung trên có lời bàn riêng ở phần 2. Không che giá trị và không khóa liên kết.

Chương 5 dẫn tới lần lưu Kỵ vào Tài Bạch hoặc Điền Trạch trong năm xem và mười năm tiếp, ưu tiên trùng tiểu hạn. Nếu không gặp, màn hình báo rõ. Chương 2 dẫn tới cung Phu Thê. Mốc tuổi là các lần tiểu hạn qua cung này trong khoảng 20–50 tuổi mụ. Hai cách lọc do ZIVYRA chọn để chỉ nơi nên đọc kỹ, chưa có cơ sở coi là xác suất mất tiền hay thành hôn.

Mỗi cung xét sao tọa thủ, trạng thái sáng nếu có dữ liệu, các dấu Hóa, Tuần và Triệt, tam hợp và xung chiếu. Vô chính diệu đọc sao ở đối cung và giữ nguyên vị trí. Có nhóm tra chính tinh, cát tinh, sát tinh và hung tinh, phụ tinh khác, vòng Tràng Sinh, Tứ Hóa lưu theo năm và vị trí các lớp hạn. Phần sao lưu trong từng cung chỉ hiển thị Tứ Hóa theo bảng đang an. Lưu tinh của nguồn đối chiếu khác giữ riêng. Các nhóm trợ lực và trở ngại là quy ước biên tập theo danh sách sao, không chấm điểm cát hung và chưa thẩm định.

## Mục lục và sách

Cả ba cuốn dùng Mở đầu và bảy phần. Mười lời đúc kết dẫn tới từng cung, tiếp đến tuổi nhỏ, mười hai cung và cách cục, chín đại vận, ba năm qua, năm xem và những năm sau, mười hai tháng, lời dặn và hậu vận. Tuổi khởi đại vận theo cục, mỗi chặng có năm và tuổi mụ. Chọn Thổ ngũ cục sẽ thấy 5–94 thay vì 4–93 của Kim tứ cục. Hướng dẫn đọc và danh tự nếu có là phụ lục. Sách Gia Đình có năm xem và mười hai năm sau, các cặp thành viên và nút mở từng cuốn riêng. Sách Duyên Phận có năm xem và mười năm sau. Mốc 90 trang trong hình tham khảo không dùng làm số trang cố định. Chưa tạo bộ thương mại Toàn thư bốn quyển.

Mười hai tháng tính từ tháng âm tiếp sau thời điểm lập theo UTC+7, có tháng nhuận khi nằm trong kỳ. Tháng nhuận dùng cùng số tháng với tháng chính. Chọn năm khác thì trình bày mười hai tháng chính từ tháng Giêng. Danh sách tháng thực dừng ở giới hạn lịch 2050. Phép đếm từ tiểu hạn, nghịch tháng sinh rồi thuận giờ sinh là bản thử, chưa có chuẩn độc lập cho mọi trường hợp.

Bản HTML đọc ngoại tuyến có thể tạo lại bằng node scripts/basic-report.mjs. Ví dụ nữ 12/08/1994 dùng để kiểm các liên kết năm và tuổi. Mẫu PDF Trọn Đời dùng hồ sơ khác. Chạy node scripts/book-comparison.mjs để đối chiếu bốn mặt đời của năm hồ sơ, cùng ngày tháng giờ và khác năm hoặc giới tính.

## Căn cứ và giới hạn

Đã xác minh lại 6/6 tài liệu của R23 và 17/17 của R24. Trọng tâm lần này là hướng dẫn bảy bước, Tuần Triệt, đại hạn, tiểu hạn và lưu niên, phần phương pháp và bảng sao Louis cung cấp. Tham khảo mã an sao lasotuvi tại ace8379, mã upstream về Tứ Hóa, vận hạn và các trích đoạn cổ thư đang có. Tân Biên và Toàn Thư là nguồn được nêu trong tài liệu. Chưa xác minh toàn văn từng ấn bản và chưa có người thẩm định độc lập.

Không thay thuật toán an sao. Vẫn có khác biệt can Canh và Nhâm giữa lasotuvi và bảng Toàn Thư trong tài liệu. Ví dụ can Canh theo mã gốc là Thiên Đồng hóa Khoa và Thái Âm hóa Kỵ. Bảng tài liệu đổi hai vị trí này. Độ sáng còn thiếu giữ trống. Không dùng kết quả để chẩn đoán, ấn định biến cố hay hứa hẹn kết quả tài chính.

## Kiểm tra

[31 kiểm thử tập trung](../evidence/r38/focus.log) · [Kiểm ứng dụng](../evidence/r38/verification.log) · [Upstream](../evidence/r38/up.log) · [Giao diện](../evidence/r38/ui.log) · [Hồi quy](../evidence/r38/older.log) · [SHA-256](../evidence/r38/dist.log).

[HTML và trình duyệt](../evidence/r38/comparison.log) trên màn hình 360 và 1440 px. Đã mở từng cung, đổi tuổi, thử ba cuốn cá nhân từ gia đình, kiểm mục lục và liên kết của HTML ngoại tuyến. Các chương và tên mẫu đều là dữ liệu giả định. Chưa kiểm trên thiết bị iOS thật.

[In sách](../evidence/r38/newlast.log) · [Gia đình](../evidence/r38/family.log) · [Rà trang](../evidence/r38/newvol.log) · [PDF](../evidence/r38/pdf.log). Kiểm khổ A5 và trích xuất chữ, không phát hiện trang trắng. Xem trực tiếp các trang mẫu đã kết xuất. Kết quả với hồ sơ thử là Trọn Đời 40 trang, Duyên Phận 39 trang, Gia Đình ba, bốn và năm người tương ứng 52, 60, 73 trang.

[Đếm câu dài lặp](../evidence/r38/prose.csv) với scripts/book-repetition.py. Sau khi rút gọn phần luận chung vẫn còn 36 lượt trong Trọn Đời, 7 trong Duyên Phận và 19, 34, 51 trong ba bản Gia Đình. Các con số này cao hơn R37. Phép đo chỉ so câu nguyên văn dài trên 55 ký tự sau khi trích chữ, không đo trùng ý. Mục cần biên tập tiếp là câu chữ mô tả đại vận, lời khuyên khi lặp tổ hợp sao và cách nối ý giữa các năm.

[Nguồn](../evidence/r38/replay.log) · [Kiểm sao và tháng](../evidence/r38/pair.log) · [Bảng tra](../evidence/r38/cal.log) · [Máy bàn](../evidence/r38/kit.log) · [Ổ đĩa](../evidence/r38/storage.log). Đã xác minh 4/66 tệp và chưa tải 60 phần nội dung. Giữ nguyên yêu cầu xác minh quyền sử dụng, ghi công, MANIFEST và dung lượng trước khi nhập trên máy bàn.

Bộ kiểm tra toàn ứng dụng đạt 305/305, mô phỏng 2/2, bộ nguồn upstream 27 lệnh. Sau lần biên tập cuối trong lúc bộ kiểm tra đang chạy, chạy lại 31 kiểm thử liên quan trực tiếp và kiểm năm PDF. Bản dựng xuất sách có cùng SHA-256 với bản dựng kiểm thử chính. Các bài giao diện phụ chạy trên bản sao loopback cổng 3001, nới thời gian chờ cho trình duyệt Cloud. Chưa có kiểm duyệt nội dung bởi chuyên gia hay nghiệm thu production.
