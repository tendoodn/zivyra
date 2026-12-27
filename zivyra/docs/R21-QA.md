# R21 · Vòng Thái Tuế, bản sao SQLite và bản xem thử ZIVYRA

[Trang thử nghiệm](https://zivyra.pages.dev/) · [Tiến độ và mốc Git](../CHECKPOINT.md) · [Tiếp tục R22](../SESSION-RECOVERY.md) · [Ma trận](../evidence/r21/cycle.csv) · [Kiểm thử và build cuối](../evidence/r21/final.log)

## Kết quả

- **PASS** 189/189 ứng dụng, 2/2 hạ tầng cục bộ, typecheck và 27/27 lệnh upstream. Đã lập và mở lại lá số ngoại tuyến trên tên miền thật. Hai nguồn Python khớp 61.344 vị trí sao gốc. Chưa có cặp độ sáng đủ dữ liệu chung trong vòng này.
- **FAIL đã xử lý**. Louis báo dấu huyền tách khỏi chữ “ồ” ở tiêu đề “Nguồn & phương pháp”. HTML đã dùng Unicode NFC. Bản đầu ưu tiên Georgia trên thiết bị. Đã thay bằng phông tiếng Việt cục bộ, kiểm tra phông thực tế được Chromium dùng và ảnh chụp. Chưa tái hiện môi trường gốc của Louis.
- **WAIT R22** đối chiếu vòng Tràng Sinh, tập trung vị trí Thai và Dưỡng, mở rộng kiểm thử bản sao khi đổi thế hệ giữa lần đọc, kiểm kiểu chữ trên điện thoại thật và Safari. Chưa có xác nhận của Louis sau sửa.
- **HOLD** nghiệm thu chuyên môn, cách cục, các khác biệt trường phái, lịch sử vùng và giờ sát ranh, quyền dữ liệu, ánh xạ Ouranic, Auth/RLS thật, RC. Duy trì xử lý tại thiết bị.

## Xác minh và triển khai

Khởi đầu [Git](../evidence/r21/git-base.log) tại https://github.com/tendoodn/zivyra trên dev/zivyra-r01-foundation, HEAD 00757e74f004028fff9401f816492e0717dbcf7e, tree d105d130b86e2f94c7831e9c7b78c91a6127811f, parent 6f207c72647379480a9fcc57a82d9ab3537f3bbf. [249 tệp gốc](../evidence/r21/inventory.log), [QA nền 177/177](../evidence/r21/baseline.log), [infra local](../evidence/r21/infra.log), [upstream 048daec trong clone tách biệt](../evidence/r21/upstream.log). Thử trong bản sao riêng trong lúc chạy hồi quy. Kiểm lại SHA trước khi áp [23 tệp](../evidence/r21/implementation.log) vào nhánh.

Theo yêu cầu trực tiếp của Louis xem tại zivyra.pages.dev, đã tạo dự án Cloudflare Pages độc lập, dùng Direct Upload thủ công. Hai lần triển khai cùng dự án gồm bản R21 thử và bản sửa phông. Không nối tự động với Git. [Bản đang hoạt động](../evidence/r21/pages-font.json) được gửi từ thư mục dựng trước khi commit. Không gắn SHA Git giả. Kiểm lại bản dựng tại nhánh theo [10 SHA](../evidence/r21/dist.log). Chín tài nguyên [HTTP 200 đúng từng byte](../evidence/r21/public-font.log) và cấu hình _headers áp dụng ở máy chủ. Có CSP, no-referrer và noindex. Trang công khai, noindex chỉ yêu cầu máy tìm kiếm tránh lập chỉ mục. Một số yêu cầu trả lỗi khi tên miền mới khởi tạo, sau đó toàn bộ tệp đã xác minh được.

[Kiểm trực tiếp trên Pages](../evidence/r21/web-live.log) ở 360 và 1440 px dùng dữ liệu thử, 12 cung, đổi năm, chỉ GET cùng tên miền, không tham số URL, tải lại và lập số khi ngắt mạng. [Kiểm giao diện và PWA sau sửa](../evidence/r21/font-browser.log) ở 360, 768 và 1440 px, gồm tra cứu, lưu và xóa IndexedDB, xuất PNG/PDF, cập nhật nhiều tab và bản lỗi 503. [Lượt tích hợp trước sửa phông](../evidence/r21/verification.log) dùng [bộ băm cũ](../evidence/r21/pre-font.log). Không dùng bộ băm đó để khôi phục phiên sau.

Phông Zivyra Serif Regular là bản rút tập ký tự từ Noto Serif 2.004, đổi tên, WOFF2 36.600 byte. Giữ [SIL OFL 1.1](NotoSerif-OFL.txt) trong NOTICE.txt. [Kiểm bảng ký tự](../evidence/r21/font.log) với nguyên âm tiếng Việt, các dấu và Đ/đ ở NFC và NFD. [Kiểm trực tiếp trên tên miền](../evidence/r21/live-type.log) ở cả ba chiều rộng, sáng và tối, chỉ một phông vẽ đủ 19 ký tự tiêu đề. PNG/PDF đợi phông sẵn sàng. PWA giữ bộ đệm cũ đến khi đóng hết tab. Bản mới có chín mục, bảo toàn cơ chế nhận diện bộ đệm cũ tám mục.

## Hai nguồn và định danh

[lasotuvi tại ace8379](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/App.py#L150-L186) theo [MIT](lasotuvi-MIT.txt). [horoscope tại 16b2622](https://github.com/littleduckcoding/horoscope/blob/16b26221bd385c970f6dc17b55841da202c69216/core/tuvi/stars/sao.py) theo [Apache 2.0](horoscope-Apache-2.0.txt). [Xuất trực tiếp](../scripts/reference-minors.py) kiểm checkout sạch và SHA. [Mẫu](../tests/fixtures/thai-tue.json) 78.852 byte. [Lần xuất](../evidence/r21/export.log) và [tái xuất từng byte](../evidence/r21/recheck.log) gồm các bộ cũ. Không lấy JS đang thử làm expected.

Mỗi chuỗi có 13 chi cơ số 12 từ 0 là Tý đến B là Hợi, tiếp đến 13 ô độ sáng, dấu trừ nghĩa là thiếu. Ghi 12 sao gốc theo thứ tự rồi đối chứng Quan Phủ 38. Mỗi nguồn tính riêng 12 chi giờ trước khi gộp các chuỗi giống nhau. Chỉ đổi tháng an ở phía lasotuvi. Năm xem được truyền tường minh. Hai mốc tuổi mụ 1 và 2 được tính đủ 12 chi giờ với ba lớp lưu tinh của horoscope. Không dựng thêm chín lưu tinh hoặc gán lưu tinh cho lasotuvi.

| ID | Sao gốc | Phân biệt |
|---|---|---|
| 15–18 | Thái Tuế, Thiếu Dương, Tang Môn, Thiếu Âm | Có lưu Thái Tuế và lưu Tang Môn riêng |
| 19 | Quan Phù | saoQuanPhu3 và SaoQuanPhuf. Quan Phủ số 38 thuộc vòng Bác Sĩ |
| 20 | Tử Phù | SaoTuPhu ghi “Tử Phủ”. Tương ứng vị trí thứ sáu, giữ hai cách ghi |
| 21–24 | Tuế Phá, Long Đức, Bạch Hổ, Phúc Đức | Có lưu Bạch Hổ riêng |
| 25–26 | Điếu Khách, Trực Phù | Khép vòng ở chi liền trước chi năm sinh |

[Kiểm thử](../tests/thai-tue.test.mjs) gồm 28 mẫu cũ và 213 ngày, hai giới, đủ 60 can chi năm, 12 chi giờ, 12 tháng gốc. Tổng 5.112 đầu vào, 20.448 lượt JS theo bốn chính sách. Trong đó 2.808 lượt tháng nhuận và 2.304 thường. Đây là mẫu theo ngày và giờ đại diện UTC+7. Các chiều trong CSV có giao nhau.

| Nhóm | Lượt | Vị trí gốc | Khác vị trí |
|---|---:|---:|---:|
| Dương nam | 1.188 | 14.256 | 0 |
| Dương nữ | 1.188 | 14.256 | 0 |
| Âm nam | 1.368 | 16.416 | 0 |
| Âm nữ | 1.368 | 16.416 | 0 |

Vòng an thuận ở cả bốn nhóm. Đổi giới ở 2.556 cặp giữ nguyên vòng, nhưng đổi vị trí Quan Phủ 38 ở mọi cặp. Hai sao Quan cùng cung 492 lượt. Chia tháng từ ngày 16 có 1.464 lượt chuyển, 17.568 vị trí giữ nguyên. Chuyển cả tháng nhuận có 2.808 lượt, 33.696 vị trí giữ nguyên. Tang Môn và Bạch Hổ chỉ horoscope ghi độ sáng, tổng 10.224 ô. Còn 51.120 ô thiếu cả hai. Bảng năm xem tách 30.672 vị trí lưu tinh đã thử khỏi vị trí gốc.

Tri thức tiếng Việt giữ 109 mục, 32 cặp đồng cung, 7 giáp, 7 xung chiếu. Bổ sung bốn nhóm tam hợp theo số sao 15–19–23, 16–20–24, 17–21–25 và 18–22–26, nâng tổng lên bảy nhóm. Chỉ dùng vị trí sao gốc. Mỗi nhóm xuất hiện ở ba cung theo cấu trúc vòng. Các câu hỏi tự biên soạn để chiêm nghiệm, chưa xác nhận thành cách.

## Các HOLD và nguồn trong repo

[Kiểm ngữ cảnh](../scripts/audit-context.py) đọc các bảng ở lib/ziwei của upstream và mẫu đã đóng băng. [Bảng kết quả](../evidence/r21/context.log) giữ thang sáng riêng và [tái kiểm 5.112 lượt](../evidence/r21/expanded.log). Không bỏ phiếu theo số bảng vì có thể chung nguồn.

- Khôi Việt can Canh lần lượt Mùi/Sửu và Ngọ/Dần ở hai nguồn Việt. KY1 và KY4 ghi Sửu/Mùi, KY2 ghi Ngọ/Dần, KY3 ghi Dần/Ngọ. Các bảng cũng khác nhau ở Tân, Nhâm, Quý. Không suy rộng thành quy tắc Việt.
- Hỏa/Linh giờ Tý năm Sửu Tỵ Dậu ở Tuất/Mão phía lasotuvi và Mão/Tuất phía horoscope. HL khớp điểm khởi của horoscope, chưa chứng minh quy tắc di chuyển theo giờ.
- Xương và Khúc mỗi sao khác 1.704 mức sáng. Thiên Phủ thiếu một nguồn ở 5.112 lượt. Không điền thang sáng Trung Quốc vào chỗ trống.
- Mệnh Thủy – Hỏa lục cục khác quan hệ ở 164/5.112 lượt, gồm 12/212 R17. Mười hai ca cũ gồm 5 Giáp nữ, 1 Ất nữ, 1 Quý nữ, 1 Đinh nam và 4 Nhâm nam. Giữ nguyên hai kết quả.

## SQLite và tài nguyên

[28/28 bài](../evidence/r21/index.log), [ba lượt lặp 10 bài và benchmark](../evidence/r21/stress.log). Dùng verifySnapshot với mô tả độc lập của cả hai bản, truyền null khi chủ đích chỉ có một bản. Kiểm danh mục, SQLite quick_check, từng bản ghi và đọc lại thế hệ. Mất registry không tạo tệp trống khi quay lui. Mỗi phía active và previous được thử mất tệp, hụt trang, thay bằng bản kia, phá trang và hỏng bản ghi cuối. Cả mười trường hợp chặn xác minh và rollback, registry giữ nguyên. Sao lại từ nguồn tốt vào thư mục mới và kiểm B2 → A3. Không đảm bảo chống kẻ tấn công toàn quyền ghi hay thay đổi tệp trong lúc kiểm. Chưa thử mất điện vật lý.

[Hạn mức và build](../evidence/r21/final.log) gồm 2 CPU, RAM 8 GiB, ổ trống khoảng 6,5 GB. 1.065.808 byte bản dựng cuối. 8.640 khóa thử, SQLite 4.198.400 byte, dựng 6,40 giây, đọc và kiểm 3,05 giây, đỉnh 130.660 KiB. [Kiểm lịch và bản lưu metadata](../evidence/r21/references.log) 27.394 ngày, 4/66 tài sản có SHA đúng, 0/60 shard. 38.577.854.830 byte vượt ổ trống, [quyền dữ liệu](R04.md) còn HOLD. Không tải thêm dataset. Không bật dịch vụ trả phí, CI, PR, Workers, Supabase hoặc analytics ứng dụng. Không phát sinh phí theo các thao tác đã dùng. Chưa đo quota Cloudflare còn lại.

## Tái kiểm cục bộ trong zivyra/

Node 24.22.3, Chromium và Playwright Python. VN và HR trỏ hai checkout sạch tại các SHA nói trên. Giữ thư mục lib/ziwei ở gốc Git cho audit-context.

~~~bash
set -eo pipefail
python -B scripts/reference-minors.py "$VN" "$HR" --thai-tue | cmp tests/fixtures/thai-tue.json -
python scripts/audit-thai-tue.py | cmp evidence/r21/cycle.csv -
python scripts/audit-context.py | cmp evidence/r21/context.log -
python -B scripts/audit-elements.py "$VN" "$HR" | cmp evidence/r21/expanded.log -
bash scripts/local-qa.sh
sha256sum -c evidence/r21/dist.log
python -u scripts/pwa-qa.py
(cd infra && npm test && npm audit)
~~~
