# R16 · Bổ sung đủ mười can ở biên tháng nhuận

## Phạm vi và nguồn

R13 đã có đủ 10 can nhưng chỉ 4 can có ngày nhuận. Giữ nguyên 100 đầu vào cũ và cả ba tệp mẫu cũ. R16 thêm [112 ca tổng hợp](../tests/fixtures/leaps.json) lấy từ hai nguồn Python có sẵn, theo phiên bản và giấy phép trong [R13](R13-QA.md). Không nhập shard hoặc dữ liệu người dùng. Hai tập không trùng bộ năm, tháng, ngày dương, chi giờ và giới tính. Bốn chính sách trên 212 đầu vào cho 848 lượt đối chiếu.

Chạy ở thư mục zivyra với hai thư mục nguồn Git sạch được ghim theo [script](../scripts/reference-stems.py). Không ghi đè fixture khi có sai khác.

```sh
set -o pipefail
python -B scripts/reference-stems.py "$VN" "$HOROSCOPE" | cmp tests/fixtures/stems.json -
python -B scripts/reference-stems.py "$VN" "$HOROSCOPE" --leaps | cmp tests/fixtures/leaps.json -
python -B scripts/reference-vn.py "$VN" --calendar | node scripts/check-calendar.mjs
node --test tests/stems.test.mjs
```

Lich_HND.py quét từng ngày dương từ 1976 đến hết 2050 tại UTC+7, chọn mùng 1, 15, 16 và ngày cuối của 28 tháng nhuận. Giữ cùng giờ và giới tính trong mỗi tháng. Python lasotuvi tính vị trí cho tháng gốc và tháng kế. Python horoscope tính độc lập từ ngày dương ở tháng gốc. Kiểm tám vị trí Mệnh, Thân, Thai, Dưỡng, Lộc, Quyền, Khoa, Kỵ và định danh từng sao mang hóa. So sánh riêng cờ nhuận, ngày và tháng hiệu dụng. Không dùng kết quả JS làm đáp án.

## Kết quả riêng của 112 ca bổ sung

Hai cột có dấu / lần lượt là chia sau ngày 15 và chuyển toàn bộ sang tháng kế, đối chiếu tháng gốc trong cùng nguồn lasotuvi. Hai cột cuối giữ cùng tháng gốc giữa hai nguồn. Đơn vị là số ca có ít nhất một thay đổi. Xem các dòng LEAP trong [log](../evidence/r16/verification.log).

| Can | Ca | Đổi Mệnh hoặc Thân | Hóa đổi cung do tháng | Hóa khác cung giữa nguồn | Khác sao mang hóa |
|---|---:|---:|---:|---:|---:|
| Giáp | 12 | 6/12 | 2/4 | 0 | 0 |
| Ất | 12 | 6/12 | 0/0 | 0 | 0 |
| Bính | 12 | 6/12 | 4/8 | 0 | 0 |
| Đinh | 12 | 6/12 | 3/6 | 0 | 0 |
| Mậu | 8 | 4/8 | 4/8 | 0 | 0 |
| Kỷ | 12 | 6/12 | 4/8 | 0 | 0 |
| Canh | 12 | 6/12 | 1/3 | 10 | 12 |
| Tân | 8 | 4/8 | 2/4 | 0 | 0 |
| Nhâm | 12 | 6/12 | 5/10 | 11 | 12 |
| Quý | 12 | 6/12 | 3/7 | 0 | 0 |
| Tổng | 112 | 56/112 | 28/58 | 21 | 24 |

Có ba ca cùng vị trí cho cả bốn dấu hóa nhưng sao mang hóa khác nhau. Ngày 23/06 và 08/07/1990 giờ Dần thuộc can Canh, Thiên Đồng và Thái Âm đồng cung. Ngày 21/05/2012 giờ Tý đầu ngày thuộc can Nhâm, Thiên Phủ và Tả Phù đồng cung. Các số này kiểm cách triển khai từng bảng. Chưa có cơ sở chọn một bảng duy nhất cho nghiệp vụ.

## Tiến độ và tài nguyên toàn dự án

| Hạng mục | Kết quả và phần chờ |
|---|---|
| R00–R02 | Bảo toàn lịch sử có sẵn, R00 không có trong clone. [Xác minh R12 trước sửa](../evidence/r13/baseline.log) và [kiểm kê](../evidence/r13/inventory.log). |
| R03, R09, R11, R13, R16 | PASS kỹ thuật giới hạn 1976–2050. [Tái tạo hai fixture và 27.394 ngày](../evidence/r16/references.log) bằng nguồn Python, lịch khớp Lich_HND. HOLD lịch sử vùng, sát ranh giờ mặt trời, Thai/Dưỡng, Mệnh chủ/Thân chủ, trường phái và chuyên gia. |
| R04, R12, R15 | [Thử chỉ mục](R15-QA.md) PASS có kiểm soát. 4/66 tài sản thật đã kiểm SHA, 0/60 shard. MIT của mã không cấp phép cho nội dung. [Quyền từng nhóm](R04.md) và trích dẫn hạn chế vẫn HOLD. Kho nén 38.577.854.830 byte, máy còn 6.757.974.016 byte khi kiểm R16. Thiếu hơn 31 GB ngay trước khi tính bản chỉ mục. Không tải thêm. Chi phí phát sinh 0. Phương án miễn phí cần ổ và máy sẵn có đủ chỗ, quyền và quyết định Owner trước khi thử shard thật. |
| R05, R06, R10, R14 | [Tra cứu cục bộ](R14-QA.md) 109 mục, 12 chủ đề, 7 cặp. WAIT duyệt nội dung, cách cục và thêm tổ hợp có nguồn. [Chromium R15](../evidence/r15/verification.log) đạt ba kích thước, xuất PDF và PNG, lưu theo lựa chọn, XSS, CSP và offline. [PWA](../evidence/r15/pwa.log) đạt trên Chromium, chưa thử thiết bị vật lý. |
| R07–R08 | [2/2 cục bộ và hai audit 0](../evidence/r15/resources.log). [Upstream gốc](../evidence/r16/upstream.log) typecheck và 27/27 lệnh trong clone riêng. Hạ tầng thật và phát hành HOLD, chưa migration, deploy hay RC. |

R16 chỉ thay công cụ, mẫu, kiểm thử và hồ sơ. [PASS 129/129, hai build, kiểm tra bản dựng](../evidence/r16/verification.log). [9 SHA](../evidence/r16/dist.log) trùng R15, 1.002.011 byte. Dùng kết quả trình duyệt của chính bản dựng R15, không tính thêm một lần chạy ở R16. Không có FAIL tồn đọng trong các lượt cuối. Không suy đoán hạn mức phiên hoặc tài khoản. Thư mục evidence khi đo có cả ảnh cục bộ cũ bị Git bỏ qua. Ảnh R15 đúng bản dựng nằm trong gói bàn giao.

R17 ưu tiên đối chiếu thêm thuộc tính có sẵn trong horoscope.json theo từng can và tách các khác biệt chưa thẩm định. Thử hai tiến trình tranh quyền chuyển chỉ mục trong thư mục riêng. Xem [prompt tiếp tục](../SESSION-RECOVERY.md).
