# R32 · Đọc lại một chuyện qua nhiều chương

## Ba bản A5 dùng hồ sơ giả lập

| Cuốn | Trang | Điều nên đọc liền |
|---|---:|---|
| Trọn Đời | 59 | Lần nhận lời ở mở đầu, người học việc ở đại hạn, lời kể khi nhìn lại quyết định cũ |
| Duyên Phận | 28 | Người chờ dưới mái hiên, lời hẹn sau một lần đóng cửa và ánh đèn bếp |
| Gia Đình | 40 | Bát canh để phần, bài kiểm tra của con, nửa ngày công đưa mẹ đi khám và chiếc bàn sau bữa ăn |

Thử đọc từ đoạn con giấu bài đến đoạn nửa ngày công. Nếu người vừa đón con đã xếp hàng lấy thuốc suốt buổi sáng, ai có thể đổi ca cho họ vào lần khám sau? Đây là tình huống gợi suy nghĩ. Không có căn cứ từ lá số để khẳng định chuyện ấy đã xảy ra.

Lời bình từng người dùng chính tinh ở cung đang xét, nhìn sang đối cung khi vô chính diệu, giữ tên cung gốc trong căn cứ. Đoạn nối giữa các chương do Zivyra biên soạn dùng chung. Số trang phụ thuộc hồ sơ và trình in. Sách vẫn dùng mẫu câu, có thể gặp lại một số ý nếu các cung cùng bộ sao. Phần tháng là bài chiêm nghiệm, chưa an lưu nguyệt. Chưa thay đổi giá hay mở bán.

Đối chiếu văn bản trích bằng pdftotext giữa R31 và R32 sau khi nối khoảng trắng. Hai cụm “Nếu cần một câu để bắt đầu” và “Cùng một việc, mỗi người có thể bắt đầu” trước gặp 18 và 6 lần ở Gia Đình, 12 và 6 lần ở Duyên Phận. R32 không còn hai cụm này. Không suy rộng kết quả sang mọi câu hoặc mọi hồ sơ. Hai trang ngắn ở Trọn Đời là trang 6 và 33. Bản in giữ đoạn kết tình huống cùng lời gợi ý.

[Đo câu lặp](../evidence/r32/compare.log) · [Mục lục và PDF](../evidence/r32/editions.log) · [Rà trang A5](../evidence/r32/pages.log) · [Thử đảo hồ sơ, nhóm 2–5 người và năm lá số](../tests/editions.test.mjs)

## Thiên Tài và Thiên Thọ

- [doanguyen/lasotuvi](https://github.com/doanguyen/lasotuvi/tree/ace8379a3ea033674e8a9096f5b98a9e2041eace) · MIT · Sao.py dòng 186–187, App.py dòng 309–313. Mã 86 đi thuận từ Mệnh, 87 đi thuận từ Thân.
- [littleduckcoding/horoscope](https://github.com/littleduckcoding/horoscope/tree/16b26221bd385c970f6dc17b55841da202c69216) · Apache-2.0 · core/tuvi/stars/sao.py dòng 1323 và 2096. Thiên Tài đi nghịch, Thiên Thọ đi thuận. Hai nguồn cùng ghi hành Thổ, không thêm độ sáng hay lưu tinh.
- [Mẫu Python](../tests/fixtures/tai-tho.json) giữ đủ 12 giờ cho cả hai giới, 213 ngày, kiểm với [ứng dụng](../tests/tai-tho.test.mjs). Giữ tháng gốc, Thiên Thọ khớp 5.112 lượt. Thiên Tài chỉ khớp 840 lượt năm Tý và Ngọ vì số bước bằng 0 hoặc 6. Khác biệt 4.272 lượt là HOLD về chiều an. Qua bốn quy tắc tháng, 40.896 vị trí của hai sao được đối chiếu. Nếu tính riêng việc chuyển tháng, có 2.928 vị trí đổi khi chia từ ngày 16 và 5.616 khi dùng tháng kế.
- Thử ngày 15/07/1990 lúc 08 giờ, nam, chia tháng nhuận từ ngày 16. Ở bảng gốc hai nguồn đặt Thiên Tài tại Thân và Thiên Thọ tại Thìn. Trên lá số đang xét hai sao sang Dậu và Tỵ theo tháng an sao. Không đổi quy tắc của lá số chính, không suy diễn tuổi thọ.

## Giao tiết và hai mốc đổi ngày

Từ 13.500 lượt ở R31, [80 mẫu](../evidence/r32/midnight.csv) qua nửa đêm thuộc 18 tiết cụ thể trên lưới thời gian, 34 lùi và 46 tiến. Dùng lịch UTC+7 và kinh độ tổng hợp. Kết quả [kiểm ngày](../evidence/r32/midnight.json) cho thấy ngày âm thay đổi trong 80 lượt nếu đổi lúc 0 giờ, không đổi nếu tính từ 23 giờ. Không lượt nào trong nhóm này đổi tháng hay năm âm. Hai mẫu trước phút giao tiết của ứng dụng một phút ở Đại Tuyết 1983 và Hàn Lộ 2036, 110°Đ, đã qua mốc Lunar JS và ERFA. Giữ thời điểm tiết riêng. Không thay trụ. Chưa xác thực giờ lịch sử từng vùng. Giữ HOLD 929 ngày lệch với chỉ mục và 188 mốc lệch phút.

## Chạy lại từ thư mục zivyra

Dùng Node 24, Python với Playwright, Chromium và Poppler. VN và HR trỏ hai bản sạch đúng mã nguồn trên.

```sh
python -B scripts/reference-minors.py "$VN" "$HR" --tai-tho | cmp - tests/fixtures/tai-tho.json
node --test tests/tai-tho.test.mjs tests/editions.test.mjs
node scripts/solar-zi-gates.mjs > /tmp/r32.csv 2> /tmp/r32.json
cmp /tmp/r32.csv evidence/r32/midnight.csv
cmp /tmp/r32.json evidence/r32/midnight.json
node scripts/calendar-report.mjs > /tmp/r32.html
npm run build
node scripts/serve-pages.mjs
# Trong cửa sổ khác
QA_DIR=/tmp/r32-qa python -u scripts/editions-qa.py
python scripts/calendar-report-qa.py /tmp/r32.html /tmp/r32-qa
```

## Kiểm tra và giới hạn

- [Ứng dụng](../evidence/r32/verification.log) · 294/294, 2/2 PGlite, hai lần npm audit, bản dựng lặp lại, ba múi giờ và PWA cục bộ. [Nguồn nền](../evidence/r32/up.log) chạy ở 048daec tách biệt. [Tái kiểm](../evidence/r32/replay.log) tài liệu, 50 đoạn Chính Nghĩa, lịch, sao, nguồn, SQLite tổng hợp và 900 mốc tiết ở hai múi giờ.
- [Giao diện](../evidence/r32/ui.log) thử nhóm sao, năm xem và trình đọc trước lượt tinh chỉnh dòng dẫn, chú thích và ngắt trang. Bước kiểm phiếu A4 ban đầu chạy trước khi tạo tệp. [Các kiểm tra R24–R30](../evidence/r32/older.log) tạo lại phiếu và [kiểm PDF](../evidence/r32/pdf.log) so bản xuất ba độ rộng. [Kiểm tra tập trung](../evidence/r32/focus.log) và bản in cuối dùng mã sau tinh chỉnh. So SHA của [12 tệp build](../evidence/r32/dist.log) với bản dùng xuất sách. Chưa thử máy thật.
- [Bảng tra](../evidence/r32/cal.log) ở 360 và 1440 px, [bộ máy bàn](../evidence/r32/kit.log) thử riêng khi rỗng và khi có 4 tệp. [Tài nguyên](../evidence/r32/storage.log) còn 3,95 GB khi đo. 4/66 tệp đã xác minh, 0/60 phần nội dung. Kho đủ 38.577.854.830 byte nén, thiếu 34,63 GB cho một bản nén mới. Chưa tải thêm. Giữ ghi công Ouranic · 王多鱼AI. HOLD quyền nội dung, GeoNames và Tianji. Không dùng kho thay thế.
- Chờ thẩm định chuyên môn, xác minh thiết bị, nghiệm thu vận hành và máy đủ chỗ. Giữ mọi giới hạn trong [báo cáo trước](R31-QA.md). Chủ dự án sẽ chủ động nhắc bàn giao 01/01/2027. Chỉ nhánh dev, không triển khai, không đổi giá, không bật tự động hóa. [Tiếp tục R33](https://github.com/tendoodn/zivyra/blob/dev/zivyra-r01-foundation/zivyra/SESSION-RECOVERY.md).
