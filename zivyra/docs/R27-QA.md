# ZIVYRA · R27 · Sao gốc, giờ Tý và lời kinh

**Bản phát triển** trên dev/zivyra-r01-foundation. R27 giữ nguyên bản Pages đã được duyệt ở R24, hàm gieo quẻ và dữ liệu thật. Tự động hóa tắt. Chỉ dùng tài nguyên miễn phí. Chưa nghiệm thu phát hành.

[Đầu phiên](../evidence/r27/base.log) · [Tái tạo R26](../evidence/r27/replay.log) · [Đối chiếu R27](../evidence/r27/independent.log) · [Build và kiểm thử](../evidence/r27/verification.log) · [Giao diện](../evidence/r27/ui.log) · [Ngoại tuyến](../evidence/r27/offline.log) · [PDF](../evidence/r27/pdf.log)

## Thiên Khốc và Thiên Hư

Lập lá số Việt, mở mục đối chiếu rồi chọn **Thiên Khốc và Thiên Hư · sao gốc và sao lưu**. Với ngày mẫu 15/6/2011 lúc 8 giờ, năm sinh Mão, hai sao ở Mão và Dậu. Khi chọn 4 tuổi mụ, năm xem là Giáp Ngọ 2014, cả hai sao lưu cùng đến Tý. Sang 5 tuổi mụ, một sao lùi về Hợi, sao kia tiến đến Sửu. Bảng gốc vẫn ở nguyên vị trí và giữ nguyên dữ liệu độ sáng.

[Trình xuất Python](../scripts/reference-minors.py) dùng hai cây mã sạch [lasotuvi](https://github.com/doanguyen/lasotuvi/tree/ace8379a3ea033674e8a9096f5b98a9e2041eace) theo [MIT](../docs/lasotuvi-MIT.txt) và [horoscope](https://github.com/littleduckcoding/horoscope/tree/16b26221bd385c970f6dc17b55841da202c69216) theo [Apache 2.0](../docs/horoscope-Apache-2.0.txt). Đối chiếu mã 69 và 70 cùng tên lớp trước khi ghi [mẫu độc lập](../tests/fixtures/khoc-hu.json). Thiên Hư cùng cung với Tuế Phá nhưng giữ định danh riêng.

- 213 ngày × 2 giới × 12 giờ chi thành 5.112 lá số mẫu, đủ 60 can chi năm và 28 tháng nhuận. Kiểm bốn cách xử lý tháng nhuận cho 20.448 lượt lập. [Bộ kiểm JS](../tests/khoc-hu.test.mjs) xét 40.896 vị trí mỗi cột. Các chính sách này không dời hai sao.
- [12 chi năm](../evidence/r27/pair.csv) cho 10.224/10.224 vị trí trùng trên tháng gốc. Trong đó có 840 lá số có cả hai sao cùng cung. Bảng sau đếm mỗi lá số một lần và mỗi sao một lần, tránh nhân bốn do chạy lại các chính sách.
- Giữ trọn 17 sao lưu. Python kiểm cả 120 tuổi ở từng giờ trước khi lưu 12 cặp vị trí lặp lại sau mỗi vòng. Kiểm 1.226.880 vị trí sao lưu trên tháng gốc theo horoscope. Nguồn này không ghi độ sáng của hai sao lưu. Không suy ra sao lưu mới từ sao gốc.

| [Độ sáng trên tháng gốc](../evidence/r27/grades.log) | Cùng đắc | lasotuvi đắc, horoscope hãm | Chỉ horoscope ghi |
| --- | ---: | ---: | ---: |
| Thiên Khốc | 840 | 1.920 | 2.352 |
| Thiên Hư | 840 | 1.632 | 2.640 |
| Tổng | 1.680 | 3.552 | 4.992 |

Dấu gạch ngang là ô thiếu thông tin. [Lớp đối chiếu](../src/horoscope-reference.mjs) giữ mức trống riêng, chỉ đánh dấu bất đồng khi hai bên cùng ghi. Chưa đủ cơ sở sửa bảng chính hay suy ra cát hung.

## Khi giao tiết gần ranh giờ chi

Lấy ví dụ **5/3/2014 lúc 23 giờ 02 phút** ở Bát Tự. Giờ Tý đã bắt đầu. ZIVYRA ghi Kinh Trập từ 23 giờ 01 phút 57 giây, Lunar JS và ERFA cùng ghi giây tròn đầu ở 23 giờ 02 phút 16 giây. Chênh 19 giây khiến hai phút đầu khác nhau. Trụ tháng giữ theo ZIVYRA. Đổi ngày từ 23 giờ cho ngày Bính Tý, giữ ngày cũ đến 0 giờ cho ngày Ất Hợi. Cả hai cùng cho giờ Mậu Tý. Đổi lựa chọn ở đây chỉ đổi trụ ngày.

[Kiểm ranh giờ](../scripts/audit-hours.mjs) lấy mốc ERFA và ranh giờ lẻ UTC+7 trước khi gọi bộ tính. Dùng can chi ngày của lunar-javascript và bảng giờ theo can ngày để so trụ ngày, giờ. Kiểm hai phía ranh giờ, mốc chuyển tiết và các mốc 23, 0, 1 giờ. Chạy lại ở UTC và America/Los_Angeles cho cùng bảng. Phép kiểm này dùng lại hàm đổi thời gian Việt Nam và không chứng minh độc lập toàn bộ lịch.

- [14.182 thời điểm](../evidence/r27/hours.log) × 2 quy ước đổi ngày, trong 900 tiết đổi tháng từ 1976 đến 2050. Theo ERFA, [79 mốc](../evidence/r27/hours.csv) cách ranh giờ chi tối đa 5 phút, trong đó 28 mốc cách tối đa 2 phút, 3 mốc gần 23 giờ và 19 mốc ba nguồn lệch phút đầu.
- [Bảng giao tiết](../web/gate-panel.mjs) chỉ xuất hiện sát tiết theo cửa sổ cảnh báo hiện có. Bảng thêm khoảng cách theo giây nếu ít nhất một nguồn có giây đầu trong vòng 5 phút quanh ranh giờ. Lọc ở giao diện theo cả ba nguồn, lọc mẫu nghiên cứu theo ERFA.
- Tái tạo [bảng ERFA](../evidence/r26/erfa.csv), [chênh lệch](../evidence/r26/edges.csv) và [bốn mốc sát nửa đêm](../evidence/r26/midnight.csv) đúng từng byte. Ba nguồn cùng phút ở 712/900 mốc. 188 mốc còn khác. Giữ giả định TAI trừ UTC bằng 37 giây từ 2017 của [R26](R26-QA.md). Giây nhuận tương lai có thể làm thay đổi kết quả. Năm Tử Vi tính theo Tết và năm Bát Tự theo Lập Xuân.

## Lời quẻ và lời hào

Trong Kinh Dịch, tra quẻ theo thứ tự Văn Vương hoặc nhập sáu hào **879777** từ dưới lên. Cấu biến Tụng, hào 3 động. Mở **Tra lời kinh** để đọc Cửu Tam của Cấu. Bên dưới nguyên văn có lời bàn do ZIVYRA viết và đường dẫn đến đúng quẻ. Tra Thăng, hào 5 để xem hình ảnh lên thềm từng bậc.

[Chu Dịch trên Wikisource](https://zh.wikisource.org/wiki/周易) là nguồn chữ Hán cổ thuộc phạm vi công cộng. [Chỉ mục và 64 mã băm](../evidence/r25/zhou.csv) được tái tạo từ bản lưu. [Bộ tách](../scripts/zhou-lines.py) lấy lời quẻ, Đại Tượng và lời hào, bỏ chú thích trang, bản dịch hiện đại và chữ ẩn của dị bản. Giữ chữ chính, dấu câu và thứ tự của bản này, bỏ khoảng trắng. Quẻ Bĩ dùng dấu phẩy sau số hào, lời Khôn được ghép từ ba đoạn. Không gói lại các trang HTML. [Dữ liệu ngoại tuyến](../src/zhou-lines.json) có 64 lời quẻ, 64 Đại Tượng, 384 lời hào, Dụng Cửu và Dụng Lục. Hiển thị chữ Hán phụ thuộc phông chữ trên thiết bị.

[42 lời bàn tiếng Việt](../src/zhou-notes.mjs) gồm lời bàn chung và sáu hào cho mỗi quẻ Thăng, Tỉnh, Tiệm, Tốn, Cấu, Tụng. Đây là phần chiêm nghiệm do dự án biên soạn, chưa có thẩm định dịch thuật hay chuyên môn. 58 quẻ còn lại chỉ có nguyên văn ở mục mới. Không coi kết quả là dự báo chắc chắn.

[Thứ tự tra](../web/zhou.mjs) phỏng theo quy ước Chu Hi trong [tài liệu được cung cấp](../docs/R24-QA.md). Đã kiểm riêng [cấu trúc quẻ và phục thần](../tests/change.test.mjs) và [đoạn kinh hiển thị](../tests/zhou.test.mjs) trên đủ 4.096 tổ hợp.

| Hào động | Số tổ hợp | Đoạn đọc |
| ---: | ---: | --- |
| 0 | 64 | Lời quẻ chủ |
| 1 | 384 | Hào động của quẻ chủ |
| 2 | 960 | Hai hào động, hào trên trước |
| 3 | 1.280 | Lời quẻ chủ rồi lời quẻ biến |
| 4 | 960 | Hai hào tĩnh ở quẻ biến, hào dưới trước |
| 5 | 384 | Hào tĩnh duy nhất ở quẻ biến |
| 6 | 64 | Dụng Cửu của Càn, Dụng Lục của Khôn, các trường hợp khác đọc lời quẻ biến |

## Kết quả kiểm tra

- **PASS ứng dụng**. 253/253 bài, 2/2 bài hạ tầng PGlite mô phỏng Auth và adapter. Hai tệp khóa không có cảnh báo npm audit khi kiểm. Hai lần dựng và bản dùng để kiểm giao diện cùng [12 mã băm](../evidence/r27/dist.log), tổng 1.371.601 byte. Ba múi giờ trả cùng kết quả xác định. Kiểm góc mặt trời lúc trưa trên 27.394 ngày, chênh tối đa 48,398 giây. So thuộc tính chung giữa hai hồ sơ cho 26 mẫu khớp và hai mẫu bị chặn.
- **PASS giao diện cục bộ**. [Kiểm tra R27](../scripts/r27-qa.py) ở 1.440, 768 và 360 px bao gồm đổi tuổi mụ, đối chiếu giờ Tý, dùng bàn phím, quẻ Càn và Khôn, Cấu biến Tụng. Đã chạy lại các luồng R24 đến R26, đọc sách, năm xem, PDF và nâng cấp bộ nhớ PWA trên Chromium headless. Phiếu xăm mẫu A4 một trang trùng từng byte ở ba kích thước. Sách mẫu A5 48 trang. Kiểm hình phiếu và trang sách 1, 2, 26, 48.
- **PASS tra cứu ngoại tuyến**. [Bài thử ở 360 px](../scripts/zhou-offline-qa.py) nạp lại trang khi ngắt mạng, chọn 450 mục và so đủ 514 đoạn với dữ liệu đã đóng gói. Lần đầu kịch bản bấm vào liên kết ẩn vì chưa mở menu di động. Đã sửa thao tác để mở menu rồi chọn Kinh Dịch và chạy lại đủ các mục. Chỉ kiểm đích liên kết theo chỉ mục, không liên hệ máy chủ ngoài.
- **PASS mốc trước**. [Kiểm thử R26](../evidence/r27/baseline.log) đạt 243/243 cùng 2/2, khớp 12 tệp bản dựng. [Giao diện R26](../evidence/r27/ui-base.log) đạt ba chiều rộng. Tái tạo 100 mẫu và 2.040 vị trí lưu tinh R09, bảng sáu sao R26 và bộ nguồn Chu Dịch R25. [Upstream](../evidence/r27/upstream.log) đạt typecheck và 27/27 lệnh tại 048daec203f9073a12246fadf579318942d650bf trong clone tách biệt.
- **FAIL khi yêu cầu các nguồn trùng tuyệt đối**. Hai nguồn ghi khác độ sáng ở 3.552 lượt và ba bảng tiết khí chưa trùng phút ở 188 mốc. 4.992 lượt thiếu độ sáng một phía được thống kê riêng. Chưa có bài kiểm phần mềm nào còn lỗi trong phạm vi đã chạy.
- **WAIT**. Chờ thẩm định cách an sao, bản văn, cách chọn lời và phần luận tiếng Việt. Cần thiết bị vật lý để nghiệm thu cài đặt, nâng cấp PWA và trợ năng. Chưa thử Supabase thật, chưa có phê duyệt triển khai sau R24.
- **HOLD**. Giữ các khác biệt cũ về Thai và Dưỡng, Hỏa Linh ở Sửu, Tỵ, Dậu, Khôi Việt can Canh và đảo chỗ ở Đinh, Mậu, Nhâm, độ sáng Xương Khúc, Thiên Phủ, Thiên Mã, Tứ Hóa Canh và Nhâm, Mệnh Thủy với Hỏa lục cục. Bảo toàn giới hạn lịch sử vùng và giờ thật sát ranh, chỉ dùng mốc dân dụng Việt UTC+7 trong 1976–2050 cho kiểm chứng này.

## Tài nguyên và dữ liệu

Ổ chứa /workspace của Codex Cloud có 8,42 GB. Đầu phiên còn 5,64 GB, thiếu 32,94 GB nếu lưu đủ bản nén. [Lúc kiểm lại](../evidence/r27/storage.log) còn 5,48 GB, thiếu 33,10 GB. Các số này đo ổ chạy Codex, tách biệt với GitHub và máy người dùng. Tổng dung lượng nén 38,58 GB. Riêng phần nhỏ nhất sau giải nén cần 39,26 GB. Toàn bộ cần khoảng 2,362 TB trước chỉ mục, không gian thao tác và dự phòng.

Giữ [final-edition tại GitHub Releases gốc](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition). Đối chiếu 4/66 tệp đã lưu gồm MANIFEST.json, SHA256SUMS.txt, query-offline.mjs và chỉ mục lịch 2.488.070 dòng. Chưa tải 60 phần dữ liệu. Chỉ so mã băm của CLI. Hai lần đo SQLite trên 24 và 8.640 khóa tổng hợp chưa phản ánh tốc độ đọc dữ liệu thật. Chờ đủ quyền từng trường, ghi nguồn, rà phần trích dẫn bị giới hạn và dung lượng miễn phí. Không đăng lại dữ liệu.

## Cách lặp lại

Dùng thư mục zivyra, Node 24.22.3 và Python 3.12.14. VN và HR là hai checkout sạch đúng SHA ở trên. ZH là thư mục bản lưu R25 gồm zhou.html và 64 tệp theo tên quẻ chữ Hán. Nếu thiếu bản lưu đúng mã băm, chỉ chạy được bộ kiểm trên dữ liệu đã tách. Chạy terms-erfa.py trong môi trường riêng có numpy 2.3.5, pyerfa 2.0.1.5 và ERFA 2.0.1.

```bash
set -eo pipefail
python -B scripts/reference-horoscope.py "$HR" | cmp - tests/fixtures/horoscope.json
python -B scripts/reference-minors.py "$VN" "$HR" --year-stars | cmp - tests/fixtures/year-stars.json
python -B scripts/reference-minors.py "$VN" "$HR" --khoc-hu | cmp - tests/fixtures/khoc-hu.json
python scripts/audit-year-stars.py | cmp - evidence/r26/year-stars.csv
python scripts/audit-khoc-hu.py | cmp - evidence/r27/pair.csv
python scripts/zhou-source.py "$ZH" | cmp - evidence/r25/zhou.csv
python scripts/zhou-lines.py "$ZH" | cmp - src/zhou-lines.json
python -B scripts/terms-erfa.py | cmp - evidence/r26/erfa.csv
npm ci --ignore-scripts --no-fund --no-audit
node scripts/audit-terms.mjs | cmp - evidence/r26/edges.csv
node scripts/audit-terms.mjs --data | cmp - src/term-reference.json
node scripts/audit-midnight.mjs | cmp - evidence/r26/midnight.csv
TZ=UTC node scripts/audit-hours.mjs | cmp - evidence/r27/hours.csv
TZ=America/Los_Angeles node scripts/audit-hours.mjs | cmp - evidence/r27/hours.csv
npm audit
(cd infra && npm ci --ignore-scripts --no-fund --no-audit && npm test && npm audit)
bash scripts/local-qa.sh
sha256sum -c evidence/r27/dist.log
timeout 180 python -u scripts/pwa-qa.py
node scripts/reading-sources.mjs
node scripts/storage-qa.mjs /workspace
```

Sau khi dựng, chạy node scripts/serve-pages.mjs ở cổng 3000. Trong cửa sổ thứ hai đặt QA_DIR là thư mục tạm mới và QA_URL là http://127.0.0.1:3000/. Cần Playwright Python, Chromium, pdfinfo, pdftotext và pdftoppm. Ở lần kiểm này Chromium 156 chạy không giao diện, bộ browser-qa.py dùng CHROMIUM_PATH trỏ tới Chromium với --disable-gpu --force-prefers-reduced-motion --disable-dev-shm-usage.

```bash
export QA_DIR="$(mktemp -d)" QA_URL=http://127.0.0.1:3000/
for script in r27-qa zhou-offline-qa r26-qa r25-qa r24-qa books-qa reading-qa reading-examples year-offline-qa
do
  python -u "scripts/$script.py"
done
```

Bước kế tiếp là kiểm định danh Thiên Đức, Nguyệt Đức ở cả hai nguồn, mở rộng mẫu sát ranh giờ và đối chiếu nguyên văn ở một bản độc lập đủ quyền. Bảo toàn các ô trống khi chưa đủ căn cứ.
