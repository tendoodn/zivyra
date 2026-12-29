# ZIVYRA · R26 · Đối chiếu sao, giờ giao tiết và Lục Hào

**Chỉ trên nhánh phát triển.** Bản công khai được duyệt gần nhất là [R24](https://zivyra.pages.dev/). Đợt này giữ nguyên Pages, hàm gieo quẻ và cơ sở dữ liệu thật. Dự án dùng tài nguyên miễn phí, tắt tự động hóa.

[Kiểm tra đầu phiên](../evidence/r26/base.log) · [Kiểm thử và build](../evidence/r26/verification.log) · [Giao diện](../evidence/r26/ui.log) · [Mã băm bản dựng](../evidence/r26/dist.log) · [Đối chiếu độc lập](../evidence/r26/sources.log) · [Lịch sử Git](../CHECKPOINT.md)

## Từ lá số đến năm xem

Sau khi lập lá số Việt, mở phần đối chiếu và chọn **Sáu phụ tinh theo năm sinh**. Bảng trên giữ địa chi năm sinh. Bảng dưới đặt vị trí sao lưu bên cạnh sao gốc, kèm tên cung trên bàn đang xem. Đổi tuổi mụ để so hai năm liền nhau. Hồng Loan và Thiên Hỷ đối nhau. Thiên Hỷ là mã 80, khác Hỷ Thần trong vòng Bác Sĩ.

[lasotuvi](https://github.com/doanguyen/lasotuvi/tree/ace8379a3ea033674e8a9096f5b98a9e2041eace) theo [MIT](../docs/lasotuvi-MIT.txt) và [horoscope](https://github.com/littleduckcoding/horoscope/tree/16b26221bd385c970f6dc17b55841da202c69216) theo [Apache 2.0](../docs/horoscope-Apache-2.0.txt) cung cấp hai bộ kết quả Python. Dữ liệu dùng để kiểm thử tách khỏi bộ tính JavaScript. Không ghi đè lá số gốc hay lời luận.

- Dùng 213 ngày mẫu, hai giới và 12 giờ chi, đủ 60 can chi năm và 28 tháng nhuận. Chỉ gộp 12 giờ sau khi kiểm từng giờ. Có 5.112 lượt mỗi chính sách và 20.448 lượt với bốn cách xử lý tháng nhuận.
- Sáu mã 98, 78, 79, 80, 104, 105 lần lượt là Thiên Mã, Đào Hoa, Hồng Loan, Thiên Hỷ, Kiếp Sát và Hoa Cái. Hai nguồn trùng 30.672/30.672 vị trí ở tháng gốc. Kiểm 122.688 vị trí cho mỗi cột bàn số, tháng gốc và nguồn thứ hai qua bốn chính sách. Đổi tháng trong bộ mẫu giữ nguyên địa chi của cả sáu sao. Tên cung chức năng có thể thay đổi.
- Với Thiên Mã, hai bên cùng ghi đắc ở Dần và Tỵ trong 2.640 lượt. Ở Thân và Hợi, chỉ horoscope ghi hãm trong 2.472 lượt. Năm sao còn lại không có mức sáng trong hai bản xuất. Dấu gạch ngang biểu thị thiếu dữ liệu. Chưa có cơ sở bổ sung độ sáng.
- Bản horoscope có ba lớp lưu tương ứng Thiên Mã, Đào Hoa và Hồng Loan. Đã kiểm 214.704 vị trí trên 5.112 lượt, các tuổi mụ từ 1 đến 13 và 120. Kiểm giữ nguyên 17 lưu tinh sẵn có và chu kỳ 12 năm. Chưa có lớp lưu tương ứng Thiên Hỷ, Kiếp Sát, Hoa Cái trong nguồn này.

[Bộ xuất](../scripts/reference-minors.py) · [Kết quả hai nguồn](../tests/fixtures/year-stars.json) · [Kiểm độc lập bằng Python](../scripts/audit-year-stars.py) · [Theo 12 chi](../evidence/r26/year-stars.csv) · [Kiểm ba cột](../tests/year-stars.test.mjs)

## Giao tiết tại UTC+7

**Lập Xuân 2026** cho thấy vì sao chỉ vài giây cũng đáng lưu ý. ZIVYRA chuyển ở giây tròn đầu tiên 03:01:55, bảng lunar-javascript ở 03:02:08 và ERFA ước tính 03:02:07,941 vào ngày 4 tháng 2. Với giờ nhập chỉ đến phút, mốc đầu của ZIVYRA là 03:02, hai nguồn kia là 03:03. Bảng trong ứng dụng làm tròn lên riêng cho giây và phút. Khi người dùng nhập sát ranh khoảng hai phút, Bát Tự, Lục Hào và phần Lập Xuân của Cung Phi cho xem căn cứ. Tử Vi vẫn đổi năm vào Tết Việt Nam.

| Nguồn cho cùng phút đầu với ERFA | Mốc |
| --- | ---: |
| Cả hai | 712 |
| Chỉ lunar-javascript | 173 |
| Chỉ bộ tính ZIVYRA | 7 |
| Cả hai cùng cho một phút khác ERFA | 8 |
| Tổng | 900 |

So với ERFA ở 12 tiết đổi tháng mỗi năm 1976–2050, chênh tuyệt đối trung bình và lớn nhất lần lượt là 11,652 và 51,743 giây cho giây tròn đầu của ZIVYRA, 0,806 và 4,432 giây cho bảng lịch. Đã tái tạo từng dòng của 180 chênh lệch R25. [Danh sách 188 mốc](../evidence/r26/edges.csv) thêm 8 mốc chỉ phát hiện khi đưa ERFA vào so. Các cột chênh có dấu lấy từng nguồn trừ ERFA. Đây là độ lệch giữa phép tính, chưa xác lập sai số so với quan trắc hay nguồn chuẩn. Giữ nguyên cách tính trụ.

[ERFA](https://github.com/liberfa/erfa) qua [PyERFA](https://github.com/liberfa/pyerfa) chỉ dùng khi kiểm thử. Phép tính độc lập dùng vị trí Trái Đất và Mặt Trời EPV00, thời gian truyền ánh sáng, quang sai, hoàng đạo trung bình của ngày và hiệu chỉnh chương động. Tìm nghiệm quanh ngày 6 mỗi tháng, kiểm hai phía cách 0,1 giây. Thời gian TT lấy TAI cộng 32,184 giây. Giữ TAI trừ UTC ở 37 giây sau mốc đã biết đầu năm 2017. Các thay đổi giây nhuận tương lai có thể dịch kết quả. Bảng ở ứng dụng chỉ chứa các cặp giây từ hai nguồn tham khảo, tính từ đầu tháng UTC+7. Không tải thư viện Python hay dữ liệu giờ sinh qua mạng khi xem.

[Mã ERFA](../scripts/terms-erfa.py) · [900 thời điểm](../evidence/r26/erfa.csv) · [Phép so](../scripts/audit-terms.mjs) · [Tổng hợp](../evidence/r26/terms.log) · [Kiểm giây và phút](../tests/term-check.test.mjs)

[Kiểm tra sát nửa đêm](../scripts/audit-midnight.mjs) lọc [bốn mốc trong vòng năm phút](../evidence/r26/midnight.csv) từ bảng ERFA. Trong 13 phút mẫu quanh mỗi lần đổi ngày, đối chiếu can chi ngày với lunar-javascript và kiểm cả hai lựa chọn đổi trụ lúc 23 giờ hoặc 0 giờ. Cả 52 phút đều giữ nguyên thời điểm xét trụ tháng. Vùng cảnh báo đi qua nửa đêm ở tháng 10 năm 2003 và tháng 7 năm 2041. Chạy với múi giờ máy UTC và Los Angeles cùng cho một tệp kết quả.

## Lục Hào

Trong Kinh Dịch, chọn nhập sáu hào đã gieo, ghi 879777 từ dưới lên rồi mở **Cách đọc hào biến và phục thần**. Quẻ Cấu (44) động hào ba thành Tụng (6). Cung Càn thuộc Kim. Vai Thê Tài vắng ở quẻ chủ nên tra quẻ thuần Càn. Giáp Dần Mộc phục dưới Tân Hợi Thủy ở hào hai. Tại hào ba, Tân Dậu Kim đổi thành Mậu Ngọ Hỏa. Hỏa khắc ngược Kim, nên dòng đó ghi hồi đầu khắc. Nếu dùng ngày Quý Tỵ như trong bài mẫu, Ngọ và Mùi thuộc Tuần Không. Phần hướng dẫn luôn lấy hành cung quẻ chủ khi xét quẻ biến.

[Kiểm thử 4.096 trường hợp](../tests/change.test.mjs) ghép từng cặp trong [64 quẻ đã đối chiếu](../evidence/r25/zhou.csv). Các nét quái, tám dòng Nạp Giáp, vòng sinh và vòng khắc được ghi riêng trong kiểm thử. Nguồn quy tắc là bài Lục Hào do chủ dự án cung cấp, đoạn 34–41, 57–62 và ví dụ 79–92, đối chiếu cách chọn lời theo số hào động trong tài liệu Chu Hi. Xem danh mục tài liệu ở [R24](../docs/R24-QA.md). Kết quả kiểm tra cấu trúc và cách chọn lời đọc chưa bao gồm thẩm định từng lời hào.

| Số hào động | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Tổ hợp | 64 | 384 | 960 | 1.280 | 960 | 384 | 64 |

Đã kiểm 24.576 hàng, gồm 12.288 lần có hào động và 3.584 lần có phục thần khi đếm qua tất cả tổ hợp. Hào tĩnh vẫn giữ nét kể cả khi đổi can chi theo quái. Chỉ hàng động có chiều sinh khắc ngược. Quẻ tĩnh không tự tạo quẻ biến. Sáu hào cùng động có kiểm riêng Dụng Cửu của Càn và Dụng Lục của Khôn.

## Kiểm thử, giới hạn và tài nguyên

- **PASS nền R25** · [234/234 ứng dụng và 2/2 hạ tầng](../evidence/r26/baseline.log), cùng SHA-256 cả 12 tệp. [Bộ kiểm trình duyệt nền](../evidence/r26/ui-base.log) gồm các ca sách, lịch Việt, phiếu xăm và kiểm năm qua Tết.
- **PASS R26** · 243/243 ứng dụng và 2/2 PGlite mô phỏng Auth cùng adapter. Hai lần dựng cùng SHA-256, 12 tệp, 1.301.998 byte. npm audit không báo lỗ hổng trên hai tệp khóa ở lần kiểm này. Đã chạy ba múi giờ, thử PWA cục bộ, kiểm 27.394 ngày. Vẫn giữ hai ca ngoài khả năng biểu diễn của iztro.
- **PASS Chromium** · [Các bài mới](../scripts/r26-qa.py) ở 1.440, 768 và 360 px kiểm bảng sao trước và sau đổi tuổi, giao tiết trên ba công cụ, thay giờ khỏi ranh, Cấu biến Tụng, giữ thông tin thử ở máy. Bộ R24 vẫn kiểm POST rỗng trên máy cục bộ và giới hạn gieo lại. Sách mẫu A5 có 48 trang, đã kiểm văn bản và xem ảnh trang 1, 2, 26, 48. Phiếu A4 một trang là ảnh trong PDF, đã kiểm bằng kết xuất. Ba bản phiếu Thăng biến Tỉnh trùng SHA-256 theo [kiểm tra PDF](../evidence/r26/pdf.log).
- **Kiểm tra lại** · Ở lượt chụp bổ sung cho 360 px, thanh điều hướng che phần đầu ảnh và một lần chờ Cung Phi hết 5 giây trong khi trang còn tính. Đã căn lại vùng chụp, cho bài kiểm chờ tối đa 25 giây và [chạy lại đủ ba kích thước](../evidence/r26/phone-retest.log). Đã xác nhận ô Thiên Mã ở Thân vẫn trống ở cột lasotuvi. Không đổi thời gian chờ của ứng dụng. Trình bao chờ build trả mã 1 khi gọi exit trống, tái hiện được cả khi chỉ in một dòng. Bản thân bộ chạy bảy tệp dùng set -e, hoàn tất và ghi PASS. Đã đối chiếu đủ 63 mục cũ và 9 mục mới, cả 9 mục đều có trong lần kiểm lại kết thúc với mã 0.
- **PASS nguồn** · [Typecheck và 27/27 lệnh upstream](../evidence/r26/upstream.log) ở 048daec203f9073a12246fadf579318942d650bf trong clone riêng. Đợt đầu gián đoạn, log này tính từ lần khởi chạy lại đầy đủ. [Kiểm lại R25](../evidence/r26/replay.log) tái tạo Tràng Sinh, 64 dòng Chu Dịch, 180 mốc giao tiết, xác nhận bản vá và bốn tệp release đã có. Kết quả 100 lá số và 2.040 vị trí lưu tinh cũ được đối chiếu lại từ Python.
- **PASS SQLite cục bộ** · Hai lệnh đo dùng dữ liệu tổng hợp 24 và 8.640 khóa. Đã kiểm mở lại, đọc và đối chiếu. Chưa đo hiệu năng trên dữ liệu thật.
- **FAIL đối chiếu tuyệt đối** · 188/900 mốc chưa có cùng phút đầu ở cả ba nguồn. Chưa ghi nhận lỗi phần mềm còn mở trong bộ kiểm R26. Khác biệt nguồn vẫn hiển thị.
- **WAIT** · Cần người có chuyên môn duyệt các bảng, lời hào và cách luận. Chờ thiết bị thật để thử cài đặt, nâng cấp ngoại tuyến và trợ năng. Chưa có phê duyệt cập nhật Pages sau R24.
- **HOLD** · Giữ khác biệt Thai và Dưỡng, Hỏa Linh ở Sửu, Tỵ, Dậu, Khôi Việt can Canh và đảo vị trí Đinh, Mậu, Nhâm, độ sáng Xương Khúc, Thiên Phủ, Thiên Mã, Tứ Hóa can Canh và Nhâm, Mệnh Thủy và Hỏa lục cục ở 164/5.112 lượt đã biết. Còn chờ giờ lịch sử theo vùng, giờ thật và Tý sát ranh. Giữ các giới hạn ở [R25](R25-QA.md). Chưa nghiệm thu chuyên môn, Supabase thực tế hay bản phát hành.

Ổ chứa /workspace của Codex Cloud có 8,42 GB và còn 5,80 GB ở [đầu phiên](../evidence/r26/base.log). [Đo lại lúc QA](../evidence/r26/storage.log) còn 5,72 GB. Để chỉ lưu bản nén 38,58 GB còn thiếu 32,86 GB. Một phần sau giải nén đã cần ít nhất 39,26 GB. Dữ liệu thô toàn bộ khoảng 2,362 TB, chưa kể chỉ mục, tệp tạm và dự phòng. Phép đo này áp dụng cho ổ làm việc Cloud.

Giữ [final-edition trên GitHub Releases gốc](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition). Đã kiểm 4/66 tệp từ bản lưu, gồm ba tệp mô tả và chỉ mục lịch. Số phần dữ liệu tải về là 0/60. Quyền từng trường và phần trích dẫn hạn chế còn chờ xác minh. Không đăng lại, không chạy công cụ ngoài trên dữ liệu, không dùng bản rút gọn thay thế.

## Chạy lại

Bắt đầu ở thư mục zivyra, Node 24.22.3 và Python 3.12. Biến VN và HR trỏ tới hai checkout sạch đúng SHA ở trên. Dùng môi trường Python tách biệt đã có numpy 2.3.5, pyerfa 2.0.1.5 với ERFA 2.0.1 để tái tạo CSV thiên văn. Bản phân phối cho trình duyệt không cần môi trường này.

```bash
set -eo pipefail
python -B scripts/reference-horoscope.py "$HR" | cmp - tests/fixtures/horoscope.json
python -B scripts/reference-minors.py "$VN" "$HR" --year-stars | cmp - tests/fixtures/year-stars.json
python scripts/audit-year-stars.py | cmp - evidence/r26/year-stars.csv
python -B scripts/terms-erfa.py | cmp - evidence/r26/erfa.csv
npm ci --ignore-scripts --no-fund --no-audit
node scripts/audit-terms.mjs | cmp - evidence/r26/edges.csv
node scripts/audit-terms.mjs --data | cmp - src/term-reference.json
node scripts/audit-midnight.mjs | cmp - evidence/r26/midnight.csv
npm audit
(cd infra && npm ci --ignore-scripts --no-fund --no-audit && npm test && npm audit)
bash scripts/local-qa.sh
sha256sum -c evidence/r26/dist.log
timeout 180 python -u scripts/pwa-qa.py
node scripts/reading-sources.mjs
node scripts/storage-qa.mjs /workspace
```

Chạy `node scripts/serve-pages.mjs` riêng trên cổng 3000. Trong cửa sổ thứ hai đặt QA_DIR là thư mục tạm mới và QA_URL là http://127.0.0.1:3000/. Chạy lần lượt bằng Python các tệp trong scripts gồm r26-qa.py, r25-qa.py, r24-qa.py, books-qa.py, reading-qa.py, reading-examples.py và year-offline-qa.py. Chỉ dùng tình huống giả lập. Cần Playwright, Chromium, pdfinfo, pdftotext và pdftoppm.

Bước tiếp theo là xác minh riêng hai sao Thiên Khốc và Thiên Hư cùng lưu tinh, giữ nguyên cách an khi thiếu nguồn và kiểm sâu các mốc đổi tiết sát ranh giờ chi.
