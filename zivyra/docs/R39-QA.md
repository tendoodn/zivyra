# R39 · Từ hai sao đồng cung đến lời luận trong từng cuốn sách

Tiếp từ [R38](R38-QA.md). Bản đọc thử trên nhánh dev/zivyra-r01-foundation. Website công khai giữ R24 theo hồ sơ bàn giao. Không đổi giá, mở bán, triển khai, chạy CI hay sử dụng dịch vụ trả phí.

## Điểm mới có thể đọc ngay

Ví dụ Tử Vi và Thiên Phủ đồng cung. Một sao thiên về đứng ra quyết, một sao thiên về gìn giữ cơ nghiệp. Khi xét chuyện tiền nhà, người đọc cần thấy cả khả năng tự thu xếp lẫn sự dè dặt trước việc phải đem của dành dụm ra dùng. Nếu hai sao ở đối cung, bài đọc ghi rõ chúng chiếu từ đâu. Chỉ hai sao thực sự ở cùng một cung mới được luận thành cặp.

Bảng tra có 24 cặp chính tinh, chia thành sáu nhóm theo chòm Tử Vi. Ví dụ được chọn từ 28 hồ sơ nữ giả lập, ngày 1–28 tháng 8 năm 1994, lúc 10 giờ 30. Có thể tạo lại bằng `node scripts/paired-stars.mjs`. Mỗi ví dụ giữ nguyên vị trí các sao. [Phần diễn giải](../web/synthesis.mjs) do ZIVYRA biên soạn. Đây là cách đọc có điều kiện, chưa phải kết luận đã qua thẩm định của chuyên gia.

Mỗi cung xét hai cung tam hợp và cung xung chiếu. Phần trợ lực phân biệt Tả Hữu, Xương Khúc, Khôi Việt, Quang Quý đồng cung hay chiếu về. Luận giải cơ bản giữ bốn đề mục Công việc, công danh · Tiền bạc, nhà đất · Tình duyên, gia đạo · Sức khỏe, phúc đức. Giữ các liên kết chương 2 và 5 cùng phần tra đủ 12 cung. Hai lệnh `node scripts/basic-report.mjs` và `node scripts/book-comparison.mjs` xuất trang mẫu và bảng so năm hồ sơ. Các mốc giữ tiền, thành hôn vẫn là mốc đọc tham khảo như R38.

## Ba sách cùng giữ Mở đầu và bảy phần

1. **Trọn Đời** đi từ mười lời đúc kết, những năm đầu đời, mười hai cung và cách cục đến từng đại vận. Khi can năm lặp sau mười năm, sách chỉ ra tiểu hạn đã đổi cung. Khi tiểu hạn trở lại sau mười hai năm, sách đối chiếu Hóa Kỵ hai lần. Nêu rõ trường hợp tiểu hạn qua cung mang Tứ Hóa của đại vận.
2. **Duyên Phận** đọc Mệnh, Hóa Lộc và Hóa Kỵ của từng người theo cả hai chiều. Vị trí trùng nhau là căn cứ để bàn về ảnh hưởng giữa hai người. Dấu Hóa vẫn thuộc ngôi sao và lá số ban đầu. Chẳng hạn, nếu Quan Lộc của người này ứng với Phu Thê của người kia, cần xét tác động của việc đổi nghề lên sinh hoạt chung.
3. **Gia Đình** đưa đủ thành viên vào từng lời đúc kết. Khi nhiều người cùng có một chủ đề trong tháng, sách gom việc có thể cùng lo rồi chỉ ra vai trò riêng. Sách chung giữ năm đang xem và mười hai năm tiếp. Có đường mở sách riêng từng người. Kiểm đủ mười cặp ở cả 120 hoán vị của năm nhãn có tên trùng.

Cả ba sách giữ ba năm vừa qua, năm xem, các năm tiếp theo, phần tháng và lời dặn hậu vận. Trọn Đời và Duyên Phận có mười năm sau năm xem. Số trang tùy hồ sơ, chưa làm bộ Toàn thư thương mại.

## Đối chiếu năm bản A5

| Bản đọc | Trang R39 | Lượt lặp ở R38 | Lượt lặp ở R39 |
|---|---:|---:|---:|
| Trọn Đời | 45 | 36 | 22 |
| Duyên Phận | 45 | 7 | 1 |
| Gia Đình 3 người | 61 | 19 | 7 |
| Gia Đình 4 người | 72 | 34 | 14 |
| Gia Đình 5 người | 86 | 51 | 12 |
| **Tổng** | **309** | **147** | **56** |

Đếm số lần xuất hiện thêm của câu dài trên 55 ký tự, bỏ các câu chứa “Căn cứ”, sau khi trích văn bản PDF và thu gọn khoảng trắng. Đây là phép đo gần đúng của [cùng một chương trình](../scripts/book-repetition.py) trên năm hồ sơ giả lập. Câu khác chữ vẫn có thể trùng ý. Không dùng số trang hay số từ để chứng minh độ sâu.

Ở vòng thử giữa chừng, cả bốn mẫu sách chung lặp câu nhiều hơn R38. Đã sửa phần hai tiểu hạn cùng cung, đại vận của từng người, câu lưu ý chung về hợp tuổi và cách luận vận đầu cho trẻ. Khi người xem cùng trở lại một việc, sách xét mốc riêng của từng người thay vì chép lại nguyên đoạn mở sách. Chẳng hạn, trang 30 mẫu Gia Đình ba người có mốc 2032 của mẹ và 2053 của con. Cả hai đều gặp Lộc ở Tật Ách của vận nhưng ở hai tuổi và hai năm khác nhau.

Kiểm thêm 15 trường hợp theo [cùng cách đo](../scripts/period-repetition.mjs) trong hai cây mã nguồn, một đến năm người với mốc lập sách 29/05 các năm 2025, 2026 và 2033. Chỉ đếm câu dài tái xuất trên một mục năm khác hoặc tháng khác của cùng cuốn. Bỏ tiêu đề và phần căn cứ, giữ nguyên nhãn người, tên sao và năm. Từ [R38](../evidence/r39/periods-r38.csv) đến [R39](../evidence/r39/periods-r39.csv), lượt lặp giữa các năm giảm từ 118 xuống 17, giữa các tháng giảm từ 41 xuống 4. Đây là phép đo riêng, không cộng với số của năm PDF.

Còn lặp ý giữa lời mở và lời khuyên, nhất là khi quay lại cùng một cung. Ví dụ ở trang 22 Duyên Phận, đoạn của người A lặp ý tìm phương án khi dự tính khác nhau. Một số trang cuối phần còn nhiều khoảng trắng vì phần sau sang trang mới. Cần biên tập tiếp theo lứa tuổi, nhất là khi một vận vắt qua cả tuổi học trò và tuổi đi làm.

[So sánh R38 và R39](../evidence/r39/prose.csv) · [Ba sách](../evidence/r39/newlast.log) · [Gia đình 4 và 5 người](../evidence/r39/family.log) · [Kiểm từng trang](../evidence/r39/newvol.log) · [Khổ giấy và SHA-256](../evidence/r39/pdf.log)

## Nguồn và giới hạn

Đối chiếu lại mã băm 6/6 tài liệu R23 và 17/17 tài liệu R24. Dùng phần phương pháp, bảng sao, Tứ Hóa và mô tả các lớp hạn Louis cung cấp. Kiểm vị trí với các bộ mẫu đã khóa. Chưa đối chiếu toàn văn từng ấn bản Tân Biên và Toàn Thư. Không đổi thuật toán an sao, thêm độ sáng hoặc đưa sao lưu của nguồn so sánh vào lá số gốc.

| Can | Mã lasotuvi đang an | Bảng Toàn Thư Louis cung cấp |
|---|---|---|
| Canh | Thiên Đồng hóa Khoa, Thái Âm hóa Kỵ | Thái Âm hóa Khoa, Thiên Đồng hóa Kỵ |
| Nhâm | Thiên Phủ hóa Khoa | Tả Phù hóa Khoa |

Đã kiểm bảng mười can và nêu dị biệt bên cạnh lời luận liên quan. Chưa thống nhất Hỏa Linh, Khôi Việt, độ sáng Xương Khúc, Thiên Phủ và một số trường hợp Mệnh Thủy, Hỏa lục cục. Giữ các điểm chờ đối chiếu độc lập trong [hướng dẫn tiếp tục](../SESSION-RECOVERY.md).

Phần tháng tính từ tháng âm kế tiếp theo UTC+7. Nếu chọn năm riêng thì xét các tháng chính từ tháng Giêng. Chỉ lấy tháng trong phạm vi lịch Việt 1976–2050. Năm 2050 chọn riêng có 11 tháng có thể đọc. Sau tháng cuối, sách báo hết phạm vi, không tự quay lại tháng Giêng. Phép đếm thử từ tiểu hạn lùi theo tháng sinh, tiến theo giờ sinh rồi tiến theo tháng xem. Tháng nhuận dùng cùng cung tháng chính. Đã thử đổi năm, tháng sáu nhuận 2025 và biên cuối 2050. Cần thêm mẫu độc lập trước khi công nhận quy ước, đặc biệt với giờ Tý và giờ mặt trời gần ranh.

## Kiểm thử và bàn giao

Đạt 316/316 kiểm thử ứng dụng, 2/2 kiểm thử mô phỏng và 27 lệnh kiểm thử của upstream. 42 kiểm thử trọng tâm nằm trong bộ ứng dụng. Hai lượt npm audit đều báo 0 lỗ hổng tại thời điểm chạy. [Đối chiếu bản gốc R38](../evidence/r39/baseline.log) trước khi chỉnh sửa. Một lần chạy thử phát hiện hàm luận tuổi nhỏ thiếu dữ liệu lá số. Đã sửa và chạy lại toàn bộ phần ứng dụng cùng các bản xuất A5. Bản dựng xuất sách khớp SHA-256 cả 12 tệp với bản dựng chính.

Chromium chạy trên máy kiểm thử qua cổng cục bộ. Lượt chụp toàn trang 1440 px đầu tiên vượt giới hạn 30 giây. Đã chạy lại từ đầu bộ trình duyệt với thời gian chờ dài hơn và giữ nguyên các điều kiện kiểm tra. Hai mươi sáu mẫu so sánh được giữa hai thư viện đều khớp trên các trường chung. Thư viện iztro không biểu diễn được mẫu 24 và 25, nên hai mẫu này vẫn nằm ngoài kết luận. Các bản sao tập lệnh giao diện phụ dùng cổng 3001 và tăng thời gian chờ. Kiểm riêng trang HTML trên cổng 3002 và qua tệp cục bộ ở độ rộng 360 và 1440 px. Kiểm văn bản toàn bộ các trang A5, xem mẫu trang kết xuất. Giữ 900 mốc tiết khí, 213 ngày, hai giới, 12 chi giờ, bốn chính sách tháng nhuận và đối chiếu luồng Khốc Hư đến 120 tuổi mụ. Kết quả kỹ thuật không giải quyết các dị bản học thuật.

[Ứng dụng và PWA](../evidence/r39/verification.log) · [Kiểm riêng phần lời luận](../evidence/r39/focus.log) · [Upstream](../evidence/r39/up.log) · [SHA-256 bản dựng](../evidence/r39/dist.log) · [Trang tra và liên kết](../evidence/r39/comparison.log) · [Giao diện](../evidence/r39/ui.log) · [Hồi quy](../evidence/r39/older.log)

[Nguồn, lịch và Kinh Dịch](../evidence/r39/replay.log) · [Đối chiếu sao](../evidence/r39/pair.log) · [Bảng tra lịch](../evidence/r39/cal.log) · [Máy bàn](../evidence/r39/kit.log) · [Dung lượng](../evidence/r39/storage.log)

Ổ Cloud còn 2,69 GB lúc đo, thiếu 35,89 GB cho bản nén mới 38,58 GB. Chưa tính dung lượng làm việc và giải nén. Đã xác minh ngoại tuyến 4/66 tệp, chưa tải 60 phần nội dung. Bộ công cụ máy bàn có danh mục kiểm tra riêng. Chờ máy đủ bộ nhớ, xác minh quyền sử dụng, ghi công và dung lượng giải nén trước khi nhập. Chưa nghiệm thu phát hành.

R40 ưu tiên biên tập theo tuổi ở từng đại vận, đọc chéo lời luận về việc học, nghề nghiệp và tuổi nghỉ việc, giữ nguyên các đề mục. Rà lặp ý trên cùng năm mẫu và kiểm thêm các thí dụ độc lập cho nguyệt hạn.
