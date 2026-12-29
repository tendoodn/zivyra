# ZIVYRA · R28 · Đối chiếu lịch và nguồn luận giải

Bản phát triển trên dev/zivyra-r01-foundation. Chưa RC. Phiên này không thay đổi bản Pages R24, hàm gieo quẻ hay dữ liệu người dùng. Không bật lịch tự động hoặc dịch vụ trả phí.

**Kết quả quan trọng nhất** là 929 ngày mà khóa lịch Việt khác chỉ mục Ouranic. Dùng khóa nguồn thay cho lịch Việt có thể dẫn đến tra nhầm lá số. Phần đối chiếu được giữ ngoài luồng luận giải. Khi Louis chủ động nhắc vào ngày 01/01/2027, dùng [hướng dẫn máy bàn](../docs/DESKTOP-01-01.md) để kiểm lại trên thiết bị nhận.

## 1. Tận dụng phần dữ liệu đã kiểm

[Ouranic · 王多鱼AI · final-edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) dùng ouranic-v3.2. Chỉ dùng bốn tệp đã có và đủ SHA-256. So 64 dòng tệp dữ liệu trong MANIFEST và 65 mục tại SHA256SUMS với [danh mục](../evidence/release-assets.json). Không thực thi chương trình bên ngoài. Đọc tuần tự 2.488.070 dòng chỉ mục, không sao chép sang website. [Số liệu theo 60 phần](../evidence/r28/coverage.csv) là tổng hợp mới của ZIVYRA. Xem [quyền theo nhóm](../docs/R04.md).

| Phạm vi | Kết quả |
|---|---|
| 60 phần nội dung | 8.640 khóa dự kiến mỗi phần. Đã thử định tuyến đủ 518.400 khóa đúng cấu trúc. Chưa xác thực nội dung bên trong. |
| 27.394 ngày dân sự, 1976–2050 | 657.456 tổ hợp ngày, 12 giờ chi và hai giới. Sau loại trùng có 511.560 khóa. |
| 6.840 khóa còn lại | Ngoài tập khóa được sinh trong giai đoạn đang xét. Không tính chúng là bản ghi thất lạc. |
| SQLite cục bộ | Chạy lại bộ giả lập 24 và 8.640 khóa. Không suy ra tốc độ hoặc kích thước thật từ mẫu. |

### Thử đặt cùng một ngày trên hai lịch

Dùng cùng ngày dương, chưa chỉnh giờ mặt trời, giờ Tý hoặc địa phương. So ba trường năm can chi, tháng hiệu dụng, ngày âm. Với quy ước chia đôi, ngày 16 trở đi của tháng nhuận chuyển sang tháng kế, số ngày âm giữ nguyên. Với quy ước tháng gốc, giữ số tháng. Giờ và giới tính đều cố định khi lấy tiền tố khóa. Không dùng ngày sinh cá nhân. Chạy lại ở America/Los_Angeles và [so từng byte](../evidence/r28/calendar-repeat.log) với kết quả ban đầu.

| Lịch và quy ước | Trùng cả ba | Khác ít nhất một | Lệch năm | Lệch tháng | Lệch ngày |
|---|---:|---:|---:|---:|---:|
| Việt UTC+7, chia đôi | 26.465 | 929 | 32 | 175 | 780 |
| Việt UTC+7, tháng gốc | 26.154 | 1.240 | 32 | 512 | 780 |
| Lunar JS, chia đôi | 27.394 | 0 | 0 | 0 | 0 |
| Lunar JS, tháng gốc | 26.997 | 397 | 0 | 397 | 0 |

Các cột lệch có thể trùng ngày. Ở lịch Việt chia đôi, chỉ 90 trong 929 ngày lệch thuộc tháng nhuận của lịch Việt. Không thể xử lý toàn bộ bằng cách đổi quy ước tháng nhuận. Ví dụ từ 21/01 đến hết 19/02/1985, năm can chi và tháng cùng khác. Cả năm 1985 có 94 ngày lệch. Việc Lunar JS khớp một cấu hình chỉ xác nhận ba trường, chưa xác nhận an sao, giờ chi, lời luận hay nguồn độc lập.

[So sánh theo năm](../evidence/r28/calendar.csv) · [61 khoảng liên tiếp theo trường lệch](../evidence/r28/gaps.csv) · [Kiểm tra độc lập](../evidence/r28/calendar-check.log) · [Bảng tra ngoại tuyến](../scripts/calendar-report.mjs) · [Kiểm trên Chromium](../evidence/r28/calendar-ui.log).

Lần thứ hai dùng bản Python của thuật toán Hồ Ngọc Đức tại doanguyen/lasotuvi, hàm S2L với UTC+7. So từng ngày với lịch ZIVYRA, 0 khác biệt trong 27.394 ngày. Đọc riêng luồng nén với Python zstandard 0.25.0, tính lại cả 150 hàng năm của hai quy ước Việt, không dùng bộ tạo khóa của Node. Kiểm 61 khoảng ngày, tính cả hai đầu, tách khi trường lệch thay đổi. HTML tự chứa trong gói bàn giao cho phép tra ngày và lọc theo năm. Chromium quản lý chặn đường dẫn file trực tiếp nên kiểm bằng cách phục vụ đúng tệp trên loopback rồi ngắt mạng. Kiểm đủ 75 năm ở 360 và 1.440 px. Không đưa bảng tra này vào PWA.

### Dung lượng và quyết định chuyển máy

[Kiểm kê tại thời điểm đọc bốn tệp](../evidence/r28/cloud-inventory.json) và [đo ổ Cloud cuối QA](../evidence/r28/storage.log) là hai phép đo riêng. Khi đo cuối, ổ Codex chứa workspace còn 5,23 GB, thiếu 33,35 GB để lưu mới trọn bộ nén. Các số GB ở đây theo hệ thập phân, chưa tính chỗ tạm, giao dịch hoặc dự phòng. Đây là tài nguyên của máy làm việc Cloud, độc lập với máy cá nhân, GitHub và Cloudflare.

| Dữ liệu | Số tệp | Byte |
|---|---:|---:|
| Bản đầy đủ | 66 | 38.577.854.830 |
| Xác thực tại Cloud | 4 | 12.909.020 |
| Phần jiazi chưa tải | 60 | 38.563.933.068 |
| Tọa độ và ma trận chưa tải | 2 | 1.012.742 |
| Còn thiếu tại Cloud | 62 | 38.564.945.810 |

Máy trống phải tính lại từ 66 tệp. Gói kiểm tra chỉ có chương trình, số liệu tổng hợp, danh mục và hướng dẫn. [Kích thước 60 phần](../evidence/r28/shards.json) cộng lại thành 2.362.348.330.494 byte thô. Phần lớn nhất có thể thành 39.499.511.611 byte. Tránh giải nén toàn bộ. Tiếp tục giữ dữ liệu trên GitHub Releases gốc. Mọi quyền đối với nội dung trích dẫn, Thiên Kỷ, ma trận và nguồn tọa độ chưa rõ vẫn HOLD. Không đưa kho dữ liệu vào Git hay dùng bản rút gọn thay thế.

[Kiểm tra thư mục](../scripts/desktop-check.mjs) chỉ đọc, không tải hay xóa tệp. [Thử lỗi](../evidence/r28/desktop.log) với thư mục trống, thiếu tệp, sai kích thước, sửa cùng kích thước, liên kết tượng trưng và bản lưu thật. [Thử gói máy bàn](../evidence/r28/kit.log) sau giải nén riêng trên Linux. Vẫn chờ kiểm thực tế trên hệ điều hành của máy nhận. Đủ tệp không tự bật quyền dùng. Không tra khóa gần nhất.

## 2. Lá số Việt và Bát Tự

**Thiên Đức và Nguyệt Đức** nằm trong phần đối chiếu của lá số Việt. Mỗi sao hiện chi, cung thực tế, cách đếm từ Thái Tuế và sao đồng cung. Có gợi ý chiêm nghiệm riêng, chưa thẩm định. Phân biệt sao Phúc Đức với cung Phúc Đức. Giữ chính tả Tử Phù, nêu dị danh Tử Phủ trong nguồn thứ hai.

- Đối chiếu [doanguyen/lasotuvi, MIT](https://github.com/doanguyen/lasotuvi/tree/ace8379a3ea033674e8a9096f5b98a9e2041eace) và [littleduckcoding/horoscope, Apache-2.0](https://github.com/littleduckcoding/horoscope/tree/16b26221bd385c970f6dc17b55841da202c69216). [Bộ xuất](../scripts/reference-minors.py) và [mẫu cố định](../tests/fixtures/duc.json) giữ hai sao 71, 72 tách khỏi cặp đối chứng 24, 20. Không sửa dữ liệu gốc lasotuvi.
- 213 ngày, đủ 60 can chi năm, 28 tháng nhuận, hai giới, 12 giờ chi. Hai sao trùng 10.224/10.224 vị trí gốc. [Kiểm cả bốn quy ước tháng](../tests/duc.test.mjs) thành 20.448 lượt lập, 40.896 vị trí mỗi cột. Thiên Đức cùng Phúc Đức ở bước 9, Nguyệt Đức cùng Tử Phù ở bước 5 tính từ Thái Tuế.
- Cả hai nguồn đều để trống độ sáng. Giữ dấu gạch ngang. Không thấy lớp lưu tương ứng trong hai bản đã kiểm. Thử năm xem tại tuổi mụ 1, 2 và 120, vị trí hai sao gốc đứng yên. Bảng vẫn chỉ có 17 sao lưu. Kiểm này không thay cho phép kiểm 120 tuổi của Khốc Hư ở R27.

**Phút giao tiết** hiển thị nguồn đã sang tiết mới và nguồn còn ở tiết cũ, theo đúng thời điểm đang xem. ZIVYRA vẫn dùng phép tính hiện hành. Lập Xuân đổi trụ năm và tháng của Bát Tự. Năm âm lịch vẫn đổi vào Tết Việt.

- 900 mốc từ 1976 đến 2050, 712 mốc cùng phút đầu, 188 lệch ít nhất một nguồn trong đó có 18 Lập Xuân. [Kiểm ranh giới](../tests/edges28.test.mjs) ở phút trước, phút đầu sớm nhất và phút đầu muộn nhất. Kiểm ngay trước và đúng giây tại 79 mốc gần giờ chi và bốn mốc gần nửa đêm theo ERFA. Giữ giả định của [R26](../docs/R26-QA.md) và [R27](../docs/R27-QA.md).
- Thử 00 giờ 59 phút ngày 08/11/2015. Lunar JS và ERFA đã sang Lập Đông, ZIVYRA chưa sang. Lúc 01 giờ cả ba cùng sang và bắt đầu giờ Sửu. Thử thêm 03 giờ 02 phút ngày 04/02/2026 ở Lập Xuân. Không đổi kết quả theo đa số.

## 3. Nguyên văn Kinh Dịch

Bên dưới hào đã chọn, mở **So hai bản**. So [Chu Dịch](https://zh.wikisource.org/wiki/周易) với phần kinh của [Chu Dịch Chính Nghĩa](https://zh.wikisource.org/wiki/周易正義) do Khổng Dĩnh Đạt cùng các học giả đời Đường chú giải. Hai bản cùng được lưu tại Wikisource tiếng Trung. Đây là đối chiếu văn bản cổ, chưa có thẩm định học thuật độc lập.

[8 trang theo SHA-256](../evidence/r28/zhengyi.sha) gồm Càn, Khôn, Tụng, Cấu, Thăng, Tỉnh, Tiệm và Tốn. [Trình trích](../scripts/zhou-compare.py) chỉ giữ 48 hào và Dụng Cửu, Dụng Lục, bỏ chú giải, không đóng gói HTML. Hào 4 quẻ Tụng được ghép từ hai đoạn bị ngăn bởi lời chú. Đối chiếu sau khi bỏ khoảng trắng. 14 đoạn trùng, 9 chỉ khác dấu câu, 27 khác chữ, kể cả tự dạng. Ví dụ Thăng hào 4 có 享 và 亨, Tỉnh hào 5 có 冽 và 洌. Giữ cả hai bản, không kết luận bản nào đúng.

Thêm 16 lời bàn mới cho Càn và Khôn, tổng cộng [58 lời bàn tự soạn](../src/zhou-notes.mjs) ở 8 quẻ. Tách khỏi nguyên văn và lời dịch. Giữ 64 quẻ, 384 hào, 2 lời Dụng, 64 Đại Tượng và 4.096 tổ hợp. Kiểm [514 đoạn và 50 đoạn song song](../scripts/zhou-offline-qa.py) qua 450 lựa chọn ngoại tuyến. [Đối chiếu mã băm 23 tệp người dùng](../evidence/r28/source.log) không đưa bài gốc lên Git và không thu thập website Huyền Cơ.

## 4. Kiểm thử và giới hạn

[Git ban đầu](../evidence/r28/base.log) · [R27 chạy lại](../evidence/r28/baseline.log) · [Giao diện R27](../evidence/r28/ui-base.log) · [Tái tạo](../evidence/r28/replay.log) · [Đối chiếu độc lập](../evidence/r28/independent.log) · [Upstream](../evidence/r28/upstream.log).

- **PASS cục bộ**. Đối chiếu 446 tệp có mã băm và diff bàn giao. R27 đạt 253/253, 2/2 và dựng lại trùng 12 tệp. Upstream sạch tại 048daec203f9073a12246fadf579318942d650bf, typecheck và 27/27 lệnh. [R28](../evidence/r28/verification.log) đạt 264/264 ứng dụng, 2/2 hạ tầng mô phỏng PGlite. Hai npm audit không phát hiện lỗ hổng ở lần kiểm. [14 bài chuyên biệt](../evidence/r28/focus.log). Hai lần build khớp [12 tệp, 1.385.863 byte](../evidence/r28/dist.log). Kiểm ba múi giờ, 27.394 ngày, PWA cục bộ và các mốc R24–R27.
- **PASS giao diện cục bộ**. [Luồng mới](../evidence/r28/early.log) và [hồi quy](../evidence/r28/ui.log) dùng bản dựng đã so SHA, Chromium headless ở 360, 768, 1.440 px. Lần đầu [bộ chọn cũ](../evidence/r28/selector-before.log) bắt cả hai nút mở rộng. Đã giới hạn đúng nút cha trong scripts/r27-qa.py và chạy lại. [PDF](../evidence/r28/pdf.log) kiểm phiếu xăm A4 trùng byte ở ba chiều rộng và sách A5 48 trang.
- **FAIL nếu yêu cầu trùng tuyệt đối**. 929 ngày Việt khác khóa nguồn khi chia tháng nhuận. 188 mốc giao tiết lệch phút. 36 đoạn kinh khác chữ hoặc dấu. Các khác biệt vẫn được hiển thị hoặc cô lập để kiểm tiếp.
- **WAIT**. Chờ thẩm định sao, dị bản và lời bàn. Chưa thử cài, nâng cấp PWA và trợ năng trên thiết bị vật lý. Chưa thử Supabase thật, chưa kiểm máy bàn. Không có quyết định phát hành mới.
- **HOLD**. Giữ các khác biệt Thai và Dưỡng, Hỏa Linh ở Sửu, Tỵ, Dậu, Khôi Việt, độ sáng Xương Khúc, Thiên Phủ và Thiên Mã, Tứ Hóa Canh và Nhâm, Mệnh Thủy với Hỏa lục cục và giới hạn lịch sử múi giờ. Không thay dữ liệu sản phẩm bằng kết quả so sánh. Không nhập 60 phần nội dung.

## 5. Chạy lại và mốc tiếp theo

Dùng Node 24.22.3, Python 3.12, Playwright, Chromium và Poppler. Trong zivyra, biến VN và HR chỉ hai checkout sạch nêu trên, META trỏ thư mục chứa bốn tệp. TMP là thư mục tạm mới. Không dùng thư mục dữ liệu làm đầu ra. Tham khảo SESSION-RECOVERY.md cho bộ lệnh đầy đủ. Trình xuất ERFA cần môi trường Python riêng theo R26.

```sh
npm ci --ignore-scripts --no-fund --no-audit
npm audit
(cd infra && npm ci --ignore-scripts --no-fund --no-audit && npm test && npm audit)
bash scripts/local-qa.sh
timeout 180 python -u scripts/pwa-qa.py
node scripts/reading-sources.mjs
python -B scripts/reference-minors.py "$VN" "$HR" --duc | cmp - tests/fixtures/duc.json
node scripts/release-qa.mjs "$META"
node scripts/coverage.mjs "$META" | cmp - evidence/r28/coverage.csv
node scripts/compare-calendar-index.mjs "$META" | cmp - evidence/r28/calendar.csv
python -B scripts/reference-vn.py "$VN" --calendar > "$TMP/hnd.txt"
node scripts/check-calendar.mjs < "$TMP/hnd.txt"
python -B scripts/check-calendar-gaps.py "$META" "$TMP/hnd.txt" | cmp - evidence/r28/gaps.csv
node scripts/calendar-report.mjs > "$TMP/report.html"
python scripts/calendar-report-qa.py "$TMP/report.html" "$TMP"
node scripts/desktop-check.mjs "$META"
```

Lệnh cuối trả mã 2 khi chỉ còn thiếu tệp. R29 ưu tiên kiểm định danh Thiên Giải và Địa Giải ở cả hai nguồn, so ranh ngày theo giờ Tý và duy trì kiểm kê cho máy bàn. Gói bàn giao ghi mã commit, tree, parent, danh sách tệp và thay đổi ở cả hai mốc.
