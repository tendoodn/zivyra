# R23 · Lá số Việt, lời bàn và nguồn tham khảo

[Lập lá số](https://zivyra.pages.dev/#lap-la-so) · [Bát Tự](https://zivyra.pages.dev/#bat-tu) · [Nguồn](https://zivyra.pages.dev/#nguon) · [Git và tệp thay đổi](../CHECKPOINT.md) · [Prompt R24](../SESSION-RECOVERY.md)

Repository https://github.com/tendoodn/zivyra · dev/zivyra-r01-foundation · zivyra/. Đầu kỳ R22 tại 2bcf7704425bd58825fd028da9c50de11654e918, tree 94c0282e75a31142a695ebd92aa51a4aa28b2ace, parent 20b85a5c9b403d6c1afddff83ca3b6d5b5cd94d2. [Git trước khi sửa](../evidence/r23/base.log) · [Kiểm kê](../evidence/r23/inventory.log) · [Chạy lại R22](../evidence/r23/baseline.log). 193/193 ứng dụng trước khi sửa. Phạm vi tiếp tục theo yêu cầu của Louis gồm các mẫu giao diện, bài về phương pháp đã dán và năm bài nhập môn bổ sung. Không đưa bản sao bài viết vào ứng dụng hay gói bàn giao.

## Phần đã làm

- Một mẫu lập lá số Việt. Chọn lịch, giới, giờ phút hoặc canh giờ, tách Tý sớm và muộn. Múi giờ Việt mặc định UTC+7. Nơi sinh để hiển thị, không tự suy tọa độ, múi giờ lịch sử hay hiệu chỉnh mặt trời. Chọn canh giờ thì tắt hiệu chỉnh và không lưu một phút sinh giả định. Không biết giờ vẫn chặn lá số duy nhất.
- Họ tên không bắt buộc. Tên hiển thị trên bàn số, ảnh, PDF lá số và sách. Mục Danh tự giữ dấu, xét tiếng cuối với 125 âm tên trong bảng và 11 cặp tên, dành ưu tiên cho lời gia đình. Không gán giới, vận, chữ Hán hoặc nghĩa duy nhất. Tên, lời nhà và địa danh không tham gia an sao, không lưu trong hồ sơ IndexedDB. Bản in cá nhân cần giữ riêng.
- Ba điểm nổi bật, 10 lời mở sách dẫn đến đoạn có căn cứ. Bài riêng cho 14 chính tinh, 24 cặp chính tinh, 168 chủ đề theo cung và sao, 12 vị trí vòng Thái Tuế. Viết mới bằng tiếng Việt. Đếm riêng với 109 mục tra cứu, 32 cặp đồng cung, 7 cặp giáp, 7 cặp xung chiếu và 7 nhóm tam hợp cũ. Xét Thiên Cơ ở Quan Lộc theo thế sao, không chuyển sao đối cung vào cung trống.
- Sách Trọn Đời có 9 phần, thêm phần thứ 10 nếu nhập tên. Đọc theo 7 bước từ thiên bàn đến năm xem. Đủ 12 cung và đại hạn, tối đa 3 năm trước, năm xem và 10 năm sau trong giới hạn tuổi mụ 1–120. Mười hai tháng là gợi ý suy ngẫm, chưa tính nguyệt hạn. Duyên Phận và Gia Đình dùng các lá số thật sự nhập. Nút In hoặc lưu PDF dùng hộp thoại in của máy cho cả cuốn khổ A5. Vẫn tải riêng ảnh và PDF A4 bàn số.
- Tứ Hóa gốc giữ nguyên. Tách bảng theo can cung đại hạn và can năm xem. LN.Mệnh là cách đếm thử từ bài vận hạn, không thay tiểu hạn hoặc lưu Thái Tuế. Năm âm lấy khi bấm lập theo UTC+7. Cột lưu tinh của nguồn Python thứ hai vẫn tách riêng.
- Công cụ Bát Tự lấy tiết khí đúng thời điểm UTC+7. Thêm lựa chọn đổi trụ ngày lúc 23 giờ, mặc định mới, hoặc Dạ Tý lúc 0 giờ. Can giờ Tý theo ngày mới ở cả hai cách. Không đẩy thời điểm xét tiết sang hôm sau. Thêm Nhật chủ, Thập Thần, tàng can, lệnh tháng. Mỗi trụ góp một phần can và một phần chi. Quy ước ZIVYRA chia tàng can theo thứ tự của lunar-javascript 1.7.7 với tỷ lệ 100, 70/30 hoặc 60/30/10. Đây là lựa chọn thử khớp hai ví dụ, chưa đủ suy ra cách tính cho mọi trường phái. Không chấm điểm dụng thần hoặc thân vượng nhược.
- Năm lối vào lịch cho cưới, nhập trạch, động thổ, khai trương, xuất hành. Có lọc ngày thường hoặc cuối tuần và gợi ý thu xếp từng việc. Cùng dùng bảng hoàng đạo theo tháng tiết khí lúc 12 giờ, chưa chấm theo tuổi hay chọn cát nhật riêng cho từng việc. Kinh Dịch có 64 lời bàn, chỉ dẫn từng hào động và phiếu PDF. Không thêm phí, tài khoản, AI hay khóa nội dung.

## Nguồn tham khảo và phương pháp

1. **Tử Vi Đẩu Số Tân Biên** của Vân Đằng Thái Thứ Lang. Đầu sách Louis nêu để tra cách an sao, độ sáng và vận hạn trên lá số Việt Nam.
2. **Tử Vi Đẩu Số Toàn Thư**. Đầu sách tra tính chất sao, cách cục và bảng Tứ Hóa.

Chưa có ấn bản và số trang để kiểm nguyên bản. Năm bài Huyền Cơ do Louis cung cấp được dùng làm nguồn dữ kiện đối chiếu. Giấy phép mã nguồn không cấp quyền tái bản lời luận. [Dấu kiểm sáu văn bản đã nhận](../evidence/r23/source-inputs.json) · [Kiểm thử theo ví dụ](../tests/r23.test.mjs) · [Mốc tiết khí](../scripts/reading-sources.mjs) · [Log đối chiếu](../evidence/r23/sources.log).

| Bài và dữ kiện thử | Kết quả |
| --- | --- |
| Cách xem lá số qua bảy bước, nữ Giáp Tuất | Mệnh Mão, Thân cư Phu Thê tại Sửu, Hỏa lục cục, năm vị trí và bậc sáng đã chọn cùng bốn dấu hóa gốc trùng ví dụ. Không tự xác nhận cách cục chỉ từ tên sao rời. |
| Tuần Triệt, nam Canh Ngọ và sáu tuần Giáp | Hai cặp vị trí trùng bảng trong 60 năm. Ví dụ có Triệt ở Ngọ–Mùi, Tuần tại Tuất–Hợi. HOLD can Canh. Bài ghi Thái Âm hóa Khoa, Thiên Đồng hóa Kỵ. lasotuvi dùng chiều ngược lại. Bài ghi Thiên Phủ đắc tại Hợi, hồ sơ hiện tại thiếu bậc sáng. |
| Đại hạn, tiểu hạn, lưu niên | Ví dụ nữ trên năm 2026, 33 tuổi mụ, đại hạn 26–35 ở Sửu, tiểu hạn Thân, lưu Thái Tuế Ngọ, LN.Mệnh Mão. Kiểm thêm đường đi 14.400 lượt theo quy tắc, không tính đó là 14.400 lá số chuẩn độc lập. |
| Bát Tự theo tiết khí | Ví dụ 1990 trước Lập Xuân ra Kỷ Tỵ, Đinh Sửu, Bính Thân, Ất Mùi. Đủ 12 ngày chuyển tháng từ 2/2026 đến 1/2027. Kiểm hai phía bốn mốc Lập Xuân với cửa sổ một phút. Mốc 1990 và 2026 chuyển ở phút ghi trong bài. Năm 2025 và 2027 chuyển ở phút kế. Chưa xác minh giây giao tiết. |
| Nhật chủ và Thập Thần | Ví dụ 1995 ra Ất Hợi, Nhâm Ngọ, Nhâm Ngọ, Giáp Thìn. Nhật chủ Nhâm, lệnh Hỏa, thế Tù. Kiểm đủ 10 vai theo Nhâm và 12 bảng can tàng. Tỷ lệ năm hành trùng hai ví dụ 1990 và 1995. |

## QA và trạng thái


- **PASS cục bộ** [206/206 ứng dụng, build hai lần, SHA, kiểm CSP, hạ tầng 2/2, PWA và hai npm audit](../evidence/r23/verification.log). Hai audit báo 0 lỗ hổng đã biết. [SHA-256 thành phẩm](../evidence/r23/dist.log). 27.394 ngày, bất biến ở 3 múi giờ. Đối chiếu phần chung với iztro có 26 khớp, 2 không biểu diễn được. Không tính hai ca này là tương đồng.
- **PASS Chromium** 1440, 768 và 360 px. [Ba sách và công cụ](../evidence/r23/books.log) gồm 24 lượt. [Kiểm thêm R23](../evidence/r23/reading.log) có 13 kết quả, bao gồm đọc trích xuất PDF A5, nhập theo chi giờ, lần theo mục lục, xóa, lưu, hai chính sách Tý, năm trang xem ngày. [Biên Tết ngoại tuyến](../evidence/r23/offline.log) và [ví dụ trên máy](../evidence/r23/examples.log). Chuỗi thẻ HTML trong tên được hiển thị như văn bản, không đổi vị trí 12 cung. Đã kiểm trực tiếp khóa lưu IndexedDB. Xem bằng mắt các trang chọn lọc trong PDF, phiếu và ảnh giao diện. Chưa thao tác hộp thoại máy in thật.
- **PASS build và Pages** Louis duyệt riêng cập nhật R23 sau QA. [Pages Free Direct Upload](../evidence/r23/pages.json), mã e488f776-ee13-454a-ba20-d6b1751190a5, thay bản R22 ở dự án hiện có. Bản thử, không phải RC. Đã so [9 tệp trên tên miền](../evidence/r23/public.log), HTTP 200, đúng byte và header. [Lần đầu](../evidence/r23/propagation.log) còn nhận HTML cũ trong lúc chuyển, sau đó đã hết. Đóng các thẻ cũ để PWA kích hoạt phiên bản mới. Bản lưu sẵn trên máy không được đẩy lên máy chủ.
- **Tài nguyên** 2 CPU, RAM tại cuối QA cục bộ 630.992.896 trên 8.589.934.592 byte, còn khoảng 7,96 GB, không phải mức đỉnh. Đĩa đã dùng 1.580.371.968 byte, còn 6.390.763.520 byte lúc đo trước đóng gói. Build 1.232.413 byte kể cả quy tắc header. Xem verify.log của gói để biết dung lượng sau đóng gói. Không kích hoạt dịch vụ thu phí, không đo được quota Pages còn lại. Không PR, Actions, hợp nhất, thay main, sửa upstream, thay model, migration thật, telemetry hoặc tải shard.
- **Tiến độ** Giữ R00–R22, tên miền có bản thử. Lõi, lịch, bảng 12 cung, đối chiếu, sách và các công cụ chạy cục bộ. Kho thuyết minh đủ 38.577.854.830 byte chưa nhập. Kế thừa 4/66 tài sản đã xác minh, 0/60 shard. Kiểm catalog lần này chỉ xét metadata. Hạ tầng lưu cá nhân trên máy, SQLite là chương trình kiểm thử riêng, chưa đồng bộ cloud.
- **WAIT** Cần bản sách được phép dùng, ấn bản và số trang để kiểm bảng, trường phái và văn bản. Tiếp tục R24 với quy tắc cung hạn, biên tiết khí, vòng Tràng Sinh và kiểm thế hệ snapshot SQLite. Kiểm thêm điện thoại thật. Chưa có cơ sở tính sao hạn, vận niên, nguyệt hạn, chọn ngày theo công việc và tuổi, hoặc chấm thân vượng nhược.
- **HOLD** Giữ các khác biệt Hỏa Linh, Khôi Việt, Xương Khúc, Thiên Phủ, Khoa Kỵ can Canh, khác biệt can Nhâm, Mệnh Thủy – Hỏa lục cục, Thai/Dưỡng, lịch sử múi giờ, xác nhận nghiệp vụ Việt, giấy phép từng trường dữ liệu, ánh xạ Ouranic, RLS thật và phát hành. Không mặc định dùng ngôn từ dự báo sức khỏe, tài chính hay quan hệ như lời phán. Phiên sau cần phê duyệt mới trước mọi cập nhật công khai.
- **PASS kiểm lại trên zivyra.pages.dev** [13 kết quả R23](../evidence/r23/live.log) và [24 lượt sách, công cụ](../evidence/r23/live-books.log) trên Chromium. [Kiểm tệp PDF](../evidence/r23/pdf.log) của mẫu có tên 48 trang và mẫu nữ Giáp Tuất không nhập tên 47 trang. Mẫu có tên cho cùng văn bản trích xuất trên máy và tên miền. Độ dài tùy lá số và trình in.
- **PASS phục dựng thành phẩm** [Build độc lập từ cây mã đã đưa vào Git index](../evidence/r23/from-index.log), cài theo lock ngoại tuyến trong thư mục sạch. Toàn bộ tệp dist khớp SHA-256 bản đã kiểm và 13 bài R23 đạt. Phần sau chỉ thêm bằng chứng và tài liệu.
- **PASS upstream riêng** [Typecheck và 27/27 lệnh hồi quy](../evidence/r23/upstream.log) ở 048daec203f9073a12246fadf579318942d650bf, trạng thái Git sạch. Kiểm thử độc lập với cổng QA ứng dụng. Lượt này kết thúc sau khi cập nhật Pages.
- **FAIL** Không còn ca kỹ thuật thất bại trong các lượt kiểm hoàn tất. Khác biệt nguồn và phạm vi chưa kiểm vẫn nằm ở HOLD và WAIT. Chưa nghiệm thu chuyên môn, chưa RC.

## Bàn giao

Xem CHECKPOINT.md để lấy SHA mã, tree, parent và tệp. HANDOFF.md trong gói có cả SHA commit tài liệu, danh sách thay đổi, diff đầy đủ và log xác minh GitHub. Bản mã và bản bàn giao dùng chung kết quả QA vì lần commit sau chỉ cập nhật bốn tệp Markdown. PROMPT-R24.md có thể dùng trực tiếp ở phiên tiếp theo.
