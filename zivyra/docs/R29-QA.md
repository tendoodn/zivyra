# ZIVYRA · R29 · Thiên Giải, Địa Giải và ranh ngày giờ Tý

Nhánh dev/zivyra-r01-foundation. Không đổi main, bản Pages R24, hàm gieo quẻ, dịch vụ thật hay dữ liệu người dùng. Không thiết lập lịch chạy. Chưa RC.

## Cách đọc kết quả mới

Trong phần đối chiếu của lá số Việt, mở **Thiên Giải và Địa Giải**. Bảng đầu dùng cùng tháng gốc cho hai nguồn. Đoạn bên dưới cho biết tháng an sao và cung thực tế trên lá số. Với ngày mẫu 15/07/1990 lúc 08 giờ, lịch âm là ngày 23 tháng 5 nhuận. Ở tháng gốc, Thiên Giải ở Thìn theo lasotuvi và Tý theo horoscope. Địa Giải cùng ở Hợi. Nếu tính nửa sau tháng nhuận như tháng 6, trên lá số chính Thiên Giải ở Ngọ và Địa Giải ở Tý. Đổi tuổi xem vẫn giữ hai sao gốc.

| Phép kiểm | Kết quả |
|---|---|
| Dữ liệu chuẩn | 213 ngày × 2 giới × 12 chi giờ, 5.112 lượt cho mỗi quy ước. Đủ 12 tháng gốc và 60 can chi năm. |
| Thiên Giải, mã 81 | Hai nguồn khởi ở Thân. lasotuvi tiến hai cung mỗi tháng, horoscope tiến một. Trùng 336 lượt tháng Giêng, khác 4.776 lượt. |
| Địa Giải, mã 82 | Khởi ở Mùi, tiến một cung mỗi tháng. Trùng 5.112/5.112 lượt khi so cùng tháng gốc. |
| Quy ước tháng nhuận | 20.448 lượt lập theo bốn chính sách. Có 1.464 lượt chuyển tháng khi chia từ ngày 16, 2.808 lượt khi luôn chuyển tháng nhuận. Hai cách giữ tháng có 0 lượt chuyển. |
| Độ sáng và sao lưu | Cả hai nguồn để trống độ sáng của cặp này. Không có lớp lưu tương ứng trong hai phiên bản đã kiểm. Giữ dấu — và 17 sao lưu cũ. Kiểm các tuổi mụ 1, 2, 120. |

Nguồn [lasotuvi · MIT](https://github.com/doanguyen/lasotuvi/tree/ace8379a3ea033674e8a9096f5b98a9e2041eace) và [horoscope · Apache-2.0](https://github.com/littleduckcoding/horoscope/tree/16b26221bd385c970f6dc17b55841da202c69216). [Bộ xuất độc lập](../scripts/reference-minors.py) kiểm cả 12 giờ trước khi rút gọn. [Mẫu chuẩn](../tests/fixtures/giai.json) giữ mã sao, tên và kết quả hai nguồn. [Kiểm thử](../tests/giai.test.mjs) tách chênh lệch giữa nguồn khỏi thay đổi do tháng nhuận. Hai câu hỏi chiêm nghiệm do ZIVYRA biên soạn, chờ thẩm định.

## Giờ Tý và chỉ mục lịch

Mở doi-chieu-lich.html trong gói R29. Thử ngày 20/03/1985 lúc 23 giờ. Nếu giữ ngày, lịch Việt khác tháng so với chỉ mục Ouranic. Nếu chuyển sang 21/03, cả ba trường khớp. Trình tra cứu đặt hai kết quả cạnh nhau. Bảng 75 năm vẫn tính theo ngày dùng để tra. Công cụ này nằm ngoài website, không gửi hoặc lưu ngày nhập.

[Đối chiếu bằng bộ chuẩn hóa của ứng dụng](../scripts/audit-zi-calendar.mjs) chạy 27.394 ngày × 3 thời điểm × 2 quy ước thành 164.364 lượt. Cùng ngày đã chuẩn hóa được dùng để tra chỉ mục và lịch Việt, theo UTC+7, chia tháng nhuận từ ngày 16, chưa hiệu chỉnh giờ mặt trời. Chỉ so năm can chi, tháng hiệu dụng và ngày âm. Không suy ra kho nội dung khớp lá số.

- Lúc 22 giờ 59, hai quy ước đều giữ ngày và giờ Hợi. Lúc 23 giờ và 23 giờ 59, cả hai chuyển sang giờ Tý. Khi giữ ngày có 26.465 ngày khớp và 929 ngày khác. Khi sang hôm sau có 26.464 ngày khớp, 929 ngày khác và một ngày phải dừng ở mỗi thời điểm.
- [93 mốc](../evidence/r29/zi.csv) gồm 31 trường hợp từ trùng sang lệch, 31 từ lệch sang trùng, 30 thay đổi nhóm trường lệch và một mốc cuối. Không tự chọn chính sách theo số ngày trùng. Tối 31/12/2050, nếu đổi ngày thì 01/01/2051 vượt phạm vi, không tra gần đúng.
- [Thống kê](../evidence/r29/zi.json) đối chiếu với [61 khoảng đã kiểm qua Hồ Ngọc Đức](../evidence/r28/gaps.csv). [Bài kiểm ngày](../tests/zi-calendar.test.mjs) tái lập tập chuyển tiếp từ các khoảng, không cần tệp chỉ mục. [Trình duyệt ngoại tuyến](../evidence/r29/calendar-ui.log) kiểm cả 75 bộ lọc, ngày sát ranh, hai cách tính và giới hạn năm ở 360 và 1.440 px.

## Kiểm thử và trạng thái

- **PASS**. [Khôi phục](../evidence/r29/base.log) kiểm 691 tệp theo SHA-256 và diff R28. [Lần kiểm nền](../evidence/r29/baseline.log) qua 264/264 ứng dụng, 2/2 mô phỏng trước khi phiên cũ ngắt giữa kiểm trình duyệt. [Kiểm R29](../evidence/r29/verification.log) chạy lại từ đầu, 270/270 ứng dụng, 2/2 PGlite, hai npm audit, hai bản dựng đồng nhất, ba múi giờ, 27.394 ngày, Chromium và PWA. [12 tệp](../evidence/r29/dist.log) tổng 1.387.967 byte.
- **PASS**. [Upstream](../evidence/r29/upstream.log) typecheck và 27 lệnh trên 048daec203f9073a12246fadf579318942d650bf. Phiên cũ dừng sau PalaceCell. Chạy lại từ patterns-dinggui đến hết trên cùng checkout. [Đối chiếu lại](../evidence/r29/replay2.log) gồm mã băm tài liệu, hai nguồn sao, 900 tiết, 64 quẻ, 50 đoạn Chính Nghĩa, lịch Việt, bộ giả lập và chỉ mục. Đã sửa cách thu log audit-terms để so thống kê ở stderr và bảng dữ liệu ở stdout.
- **PASS**. [Giao diện](../evidence/r29/ui.log) dùng cùng 12 tệp theo SHA. Kiểm R29 đến R26 rồi chạy lại từ R25 sau gián đoạn. Gồm 360, 768, 1.440 px, bàn phím, 17 sao lưu, 450 lựa chọn ngoại tuyến, sách và [phiếu xăm PDF](../evidence/r29/pdf.log). [Năm bài kiểm cặp sao](../evidence/r29/focus.log).
- **FAIL nếu đòi khớp tuyệt đối**. Thiên Giải khác 4.776 lượt ở tháng gốc. Còn 929 ngày lệch, 188/900 tiết lệch phút đầu, 36/50 đoạn kinh khác dấu hoặc chữ. Giữ các bất đồng và giới hạn đã ghi ở [R28](../docs/R28-QA.md).
- **WAIT**. Chờ chuyên gia duyệt cách an, luận giải và dị bản. Chưa kiểm cài đặt, nâng cấp PWA trên máy vật lý, chưa thử dịch vụ thật hoặc máy nhận dữ liệu.
- **HOLD**. Không nhập hay phát hành dữ liệu, chưa mở luận giải từ kho ngoài. Không triển khai bản mới. Giữ các giới hạn về giờ địa phương lịch sử, độ sáng, Tứ Hóa, Hỏa Linh, Khôi Việt và quyền nội dung.

## Tài nguyên và máy bàn

[Ouranic · 王多鱼AI · final-edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition). [Phạm vi quyền](../docs/R04.md). Đã kiểm lại bốn tệp 12.909.020 byte và quét chỉ mục 2.488.070 dòng. Chưa tải 60 phần lá số, tọa độ và ma trận. 62 tệp còn thiếu tại Cloud có tổng 38.564.945.810 byte. Trên máy trống cần đủ 66 tệp, 38.577.854.830 byte nén. 60 phần giải nén toàn bộ cần khoảng 2,36 TB. Không thực thi CLI bên ngoài hay đưa dữ liệu vào Git.

[Ổ Codex Cloud](../evidence/r29/storage.log) khi đo còn 5,01 GB, thiếu 33,57 GB để giữ mới đủ bộ nén, chưa tính dự phòng và chỉ mục. [Gói máy bàn kiểm thử riêng](../evidence/r29/kit.log) không chứa dữ liệu nguồn. Chỉ bàn giao khi Louis chủ động nhắc 01/01/2027. Đọc [hướng dẫn](../docs/DESKTOP-01-01.md). Cần kiểm quyền từng trường ngay cả khi đủ chỗ.

## Tái tạo

Dùng Node 24, Python 3.12 và hai checkout sạch VN, HR đã ghim ở trên. META là thư mục bốn tệp đã xác minh, TMP là thư mục tạm riêng. Dùng SESSION-RECOVERY.md cho kiểm thử chung. Git, danh sách tệp, patch và SHA của hai commit nằm trong gói bàn giao.

```sh
python -B scripts/reference-minors.py "$VN" "$HR" --giai | cmp - tests/fixtures/giai.json
node --test tests/giai.test.mjs tests/zi-calendar.test.mjs
node scripts/audit-zi-calendar.mjs "$META" > "$TMP/zi.csv" 2> "$TMP/zi.json"
cmp "$TMP/zi.csv" evidence/r29/zi.csv
cmp "$TMP/zi.json" evidence/r29/zi.json
node scripts/calendar-report.mjs > "$TMP/report.html"
python scripts/calendar-report-qa.py "$TMP/report.html" "$TMP"
```

R30 ưu tiên xác minh Giải Thần và Phượng Các, kiểm cùng cung nếu hai nguồn đủ căn cứ. Kiểm riêng hiệu chỉnh giờ mặt trời sát 23 giờ và nửa đêm. Giữ tách biệt nguồn, lịch, dữ liệu và lời bàn.
