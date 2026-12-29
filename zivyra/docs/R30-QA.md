## R30 · Đọc ngày an sao sau khi hiệu chỉnh giờ

Với giờ sinh 00 giờ 05 ngày 29/01/2025 tại kinh độ mẫu 105° Đông, đồng hồ mặt trời xấp xỉ chỉ 23 giờ 52 phút 29 giây ngày 28/01. Nếu giữ ngày của giờ Tý muộn thì tra ngày 28. Nếu chuyển sang hôm sau thì tra ngày 29, mùng Một Tết. Hai bước đi ngược chiều nhau. Giao diện ghi cả ngày trước và sau khi xét giờ Tý để người xem có thể đối chiếu.

Mở bảng tra ngoại tuyến, chọn **Thử giờ mặt trời** và nhập mẫu trên. Đổi thành 00 giờ 13 để kiểm tra cảnh báo và việc xóa kết quả cũ. Giờ trên ô nhập có thể hiện dạng 12 hoặc 24 giờ tùy trình duyệt. Chỉ dùng UTC+7 trong 1976–2050, không suy đoán vị trí hay phục dựng múi giờ lịch sử.

### Giải Thần và Phượng Các

Thử lá số Việt 15/07/1990 lúc 08 giờ, chia tháng nhuận từ ngày 16. Mở **Giải Thần và Phượng Các**. Năm Ngọ, cả hai cùng ở Thìn, cung Phụ Mẫu. Phép đếm đặt Phượng Các ở Tuất cho năm Tý rồi lùi mỗi năm một cung. Giải Thần đi cùng Phượng Các. Đổi tuổi xem không đổi vị trí hai sao này. Trong chuyện gia đình, có thể dùng hình ảnh tháo gỡ và giữ thể diện để tự hỏi nên nói thế nào khi đôi bên đều có lý. Đây là lời gợi suy ngẫm do Zivyra biên soạn.

- [doanguyen/lasotuvi](https://github.com/doanguyen/lasotuvi/tree/ace8379a3ea033674e8a9096f5b98a9e2041eace) · MIT · App.py dòng 253–254, Sao.py dòng 158 và 183, đối chiếu mã hành trong AmDuong.py. Phượng Các an theo Long Trì rồi Giải Thần đi cùng.
- [littleduckcoding/horoscope](https://github.com/littleduckcoding/horoscope/tree/16b26221bd385c970f6dc17b55841da202c69216) · Apache-2.0 · core/tuvi/stars/sao.py dòng 1341–1370. Giải Thần dùng vị trí Phượng Các.
- Hai nguồn cùng ghi Giải Thần thuộc Mộc. Phượng Các được ghi lần lượt là Thổ và Mộc. Giữ cả hai cách ghi. Không điền độ sáng còn trống, không thêm lưu tinh vào 17 sao đang so. Tách cặp này khỏi Thiên Giải và Địa Giải của R29.
- [Đối chiếu Python](../scripts/reference-minors.py) và [kiểm tra ứng dụng](../tests/phuong.test.mjs) dùng 213 ngày với 60 can chi năm, hai giới, 12 chi giờ và bốn quy ước nhuận. 20.448 lượt lập, 40.896 vị trí ở mỗi cột, không lệch vị trí. Kiểm thêm tuổi mụ 1, 2 và 120. Nhiều lượt dùng cùng năm sinh nên không coi đây là 20.448 nguồn xác nhận độc lập.

### Hai phép thử bổ sung

1. [Giờ biểu kiến](../scripts/solar-edges.mjs) · [Số liệu](../evidence/r30/solar.json). Lấy 93 ngày trong bảng R29 và ngày đầu các tháng, loại trùng còn 987 ngày. Mỗi ngày thử 00 giờ, 00 giờ 05, 22 giờ 55, 23 giờ, 23 giờ 05 và 23 giờ 55 tại 102°, 105°, 110° Đông, hai quy ước Tý muộn. So xấp xỉ NOAA với góc giờ Mặt Trời từ Astronomy Engine tại 16° Bắc, cao độ 0 m. Trong 35.532 lượt, 3.138 lượt dừng sát ranh, 14 lượt vượt phạm vi. Cả 32.380 lượt còn lại đều khớp độ dịch ngày, chi giờ và ngày an sao. Sai số lớn nhất làm tròn lên là 46 giây trong mẫu này. Giữ vùng dừng ±120 giây, có [kiểm tra hai phía](../tests/solar-edges.test.mjs). Có 4.270 lượt lùi ngày, 2.302 lượt tiến ngày và 2.135 lượt trong nhóm lùi quay lại ngày ban đầu sau khi xét Tý muộn.
2. [Đối chiếu chỉ mục](../scripts/solar-calendar.mjs) · [Số liệu](../evidence/r30/cross.json). Lấy 929 ngày lệch và hai bên kề, loại trùng còn 991 ngày. Thử bốn giờ 00 giờ 05, 22 giờ 55, 23 giờ 05 và 23 giờ 55 tại ba kinh độ trên. So cùng quy ước Tý trước và sau khi bật hiệu chỉnh. Mỗi quy ước có 11.892 lượt, dừng 1.032 lượt sát ranh. Mỗi bên có 64 lượt từ khớp thành lệch, 66 lượt từ lệch thành khớp và 61 lượt thay đổi trường bị lệch. Sau hiệu chỉnh, giữ ngày có 679 lượt khớp, sang hôm sau có 681 lượt khớp. Mẫu tập trung ở vùng lệch, không dùng tỷ lệ này cho toàn lịch. Ba trường là năm can chi, tháng quy đổi và ngày âm. Các trường có sai khác đều khớp với [61 khoảng đã ghi](../evidence/r28/gaps.csv) khi tra theo ngày cuối cùng. Chưa so nội dung lá số gốc.

### Tái tạo

Trong zivyra sau khi cài gói theo tệp khóa, dùng hai checkout sạch ở đúng mốc trên và thư mục META có bốn tệp đã xác minh. Xem [các bước R29](../docs/R29-QA.md). Các lệnh dưới đây chỉ tạo kết quả thử.

```bash
set -eo pipefail
python -B scripts/reference-minors.py "$VN" "$HR" --phuong | cmp - tests/fixtures/phuong.json
node --test tests/phuong.test.mjs tests/solar-edges.test.mjs
TZ=America/Los_Angeles node scripts/solar-edges.mjs | cmp - evidence/r30/solar.json
node scripts/solar-calendar.mjs "$META" | cmp - evidence/r30/cross.json
node scripts/calendar-report.mjs > doi-chieu-lich.html
```

### QA và phạm vi bàn giao

- **PASS** · [Mốc Git và gói R29](../evidence/r30/base.log), [270 kiểm tra R29](../evidence/r30/baseline.log), [7 kiểm tra mới](../evidence/r30/focus.log), [tái tạo hai nguồn và đổi múi giờ máy](../evidence/r30/extra.log). [Đối chiếu lại](../evidence/r30/replay.log) gồm tài liệu đầu vào, lịch, tiết khí, Kinh Dịch, vị trí sao và bài thử SQLite với 24 và 8.640 khóa tổng hợp. Hai bài thử này không đo tốc độ đọc kho thật.
- **PASS** · [277/277 ứng dụng và 2/2 mô phỏng](../evidence/r30/verification.log), [27 lệnh upstream và typecheck](../evidence/r30/upstream.log), npm audit hai thư mục, thử lỗi 503 khi nâng PWA, chờ đóng hai tab và mở lại bản mới ngoại tuyến, [12 tệp build](../evidence/r30/dist.log), [Chromium 360, 768, 1440 px](../evidence/r30/ui.log), [bảng tra ngoại tuyến](../evidence/r30/cal-ui.log), [sách A5 và phiếu A4](../evidence/r30/pdf.log), [gói máy bàn giải nén riêng](../evidence/r30/kit.log).
- **FAIL nếu yêu cầu hai nguồn trùng tuyệt đối** · Hành Phượng Các, 4.776 lượt Thiên Giải theo tháng gốc, 929 ngày lệch trên 27.394 ngày, 188/900 mốc tiết lệch phút đầu và 36/50 đoạn kinh khác chữ hoặc dấu. Xem [giới hạn R28](../docs/R28-QA.md). Chưa thay đổi cách an sao chính theo dị bản.
- **WAIT** · Cần thẩm định chuyên môn, thử PWA trên thiết bị vật lý và kiểm chứng hạ tầng thật khi được phép. Chưa nghiệm thu phát hành. Giữ Pages R24, chỉ cập nhật nhánh phát triển, không chạy tự động hay dùng dịch vụ trả phí.
- **HOLD** · [Dung lượng Cloud](../evidence/r30/storage.log) còn 4,82 GB lúc đo, thiếu 33,76 GB để giữ một bản nén mới. Máy hiện có 4/66 tệp đã xác minh, 12.909.020 byte. Thiếu 62 tệp, 38.564.945.810 byte, gồm 60 phần lá số, bảng tọa độ và tệp trích dẫn Tianji. Máy trống cần đủ 38.577.854.830 byte trước khi tính phần dự phòng. Giải nén toàn bộ các phần cần khoảng 2,36 TB. Chưa tải dữ liệu gốc. Giữ ghi công Ouranic 王多鱼AI, chờ xác minh quyền từng trường, GeoNames và Tianji. Không nhập kho thật dù đủ ổ. Xem [hướng dẫn máy bàn](../docs/DESKTOP-01-01.md). Louis sẽ chủ động nhắc ngày 01/01/2027.
