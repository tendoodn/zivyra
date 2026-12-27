# R13 · Kiểm kê và đối chiếu theo can năm

## Phạm vi dữ liệu

[Danh mục đủ 140 tệp tại R12](../evidence/r13/inventory.log) ghi blob Git, kích thước, đường dẫn, SHA-256 các mẫu và catalog cùng kết quả tái tạo. [QA trước sửa](../evidence/r13/baseline.log) đã chạy cài sạch, 102/102, hai audit 0, 2/2 hạ tầng, Chromium ba kích thước, PWA và chín SHA build R12.

| Nhóm ở mốc 6ea32cc | Dữ liệu và quyền sử dụng |
|---|---|
| 12 tệp src, 11 web | Lịch Việt 1976–2050, UTC+7, thuật toán sóc và tiết khí Astronomy Engine. NOAA xấp xỉ giờ mặt trời. Lịch Trung Quốc lunar-javascript, iztro tham chiếu riêng. Xem R02-QA, R03, R09, R11 và NOTICE trong build. 109 mã gồm 14 chính tinh, 91 phụ tinh và 4 dấu hóa. R05 có 28 lời gợi ý, 12 chủ đề và 4 nghĩa hóa tự biên soạn. |
| 12 tệp tests, 14 scripts | 11 ngày trong calendar.test.mjs và 50 ngày từ published.mjs, 54 ngày phân biệt. Mẫu tổng hợp vn.json gồm 28 ca Python, horoscope.json gồm 100 ca chứa 28 đầu vào chung và 60 năm lưu tinh cho hai nhóm. Mẫu dùng để kiểm thử, không dùng tra cứu người thật. |
| 64 tệp evidence, 14 docs | Dấu vết kiểm thử, giấy phép, báo cáo cũ và catalog 66 tài sản. Xác nhận lại ba metadata và chỉ mục 2.488.070 dòng từ bộ nhớ cục bộ. Không chạy query-offline.mjs. 0/60 shard. Xem [quyền theo nhóm](R04.md) và [giới hạn chỉ mục](R12-QA.md). |
| 6 tệp infra, 7 tệp gốc | Dự thảo SQL chỉ cho giao diện, PGlite và adapter đồng ý chủ động. Tài liệu, quy tắc Git, manifest và lock. Không có khóa dịch vụ, dữ liệu hồ sơ người dùng hoặc kết nối thật trong bộ thử. |

## Nguồn độc lập và cách đọc

- Chỉ dùng 100 đầu vào sẵn có. [Bộ xuất Python](../scripts/reference-stems.py) đọc định danh sao mang hóa từ [lasotuvi App.py](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/App.py) và [horoscope sao.py](https://github.com/littleduckcoding/horoscope/blob/16b26221bd385c970f6dc17b55841da202c69216/core/tuvi/stars/sao.py). Giữ [MIT](lasotuvi-MIT.txt) và [Apache-2.0](horoscope-Apache-2.0.txt). Mẫu mới ghi tám vị trí theo chỉ số từ Tý = 0. Python lasotuvi tính một lần với tháng gốc và thêm một lần dùng tháng tiếp theo cho tám đầu vào nhuận. Không sinh đáp án bằng JavaScript. Đây là phép kiểm điều kiện theo tháng đưa vào, không xác nhận trường phái bắt buộc dùng tháng nào.
- [Ma trận](../evidence/r13/matrix.log) gồm 100 đầu vào × 4 chính sách. Từng dòng log ghi can, số mẫu và các mảng gồm chính sách, số lần chuyển tháng, số ca đổi Mệnh hoặc Thân, số ca đổi vị trí hóa khi đổi tháng, số ca hai nguồn khác vị trí hóa ở tháng gốc, số ca hai nguồn khác sao mang hóa ở tháng gốc. Mỗi ô đếm lá số có ít nhất một khác biệt. Không cộng bốn lần thành số mẫu độc lập.
- Hai cột cuối bảng dưới dùng cùng tháng gốc ở hai nguồn. Các cột đổi tháng giữ cố định lasotuvi. Số trước và sau dấu / lần lượt cho split và next-month. origin-month và prev-month giữ nguyên số tháng, khác cờ nhuận.

| Can | Ca | Ca chuyển tháng | Ca đổi vị trí hóa do tháng | Khác vị trí hóa giữa nguồn | Khác sao mang hóa |
|---|---:|---:|---:|---:|---:|
| Giáp | 8 | 0/0 | 0/0 | 0 | 0 |
| Ất | 13 | 2/3 | 0/1 | 0 | 0 |
| Bính | 8 | 0/0 | 0/0 | 0 | 0 |
| Đinh | 21 | 0/0 | 0/0 | 0 | 0 |
| Mậu | 9 | 0/0 | 0/0 | 0 | 0 |
| Kỷ | 8 | 0/0 | 0/0 | 0 | 0 |
| Canh | 8 | 2/2 | 1/1 | 8 | 8 |
| Tân | 8 | 2/2 | 0/0 | 0 | 0 |
| Nhâm | 8 | 1/1 | 1/1 | 7 | 8 |
| Quý | 9 | 0/0 | 0/0 | 0 | 0 |
| Tổng | 100 | 7/8 | 2/3 | 15 | 16 |

Canh đảo Thiên Đồng và Thái Âm ở Khoa, Kỵ. Nhâm đặt Khoa ở Thiên Phủ hoặc Tả Phù. Ngày 15/6/2012, giờ Thìn, hai sao cùng tại Mùi với tháng gốc. Khi chia tháng, Thiên Phủ sang Ngọ. Giao diện nêu riêng từng nguyên nhân. Bàn số và lời luận giữ nguồn chính. Không có mẫu nhuận cho sáu can còn lại trong 100 đầu vào. Số 0 ở những ô đó không chứng minh hai chính sách luôn trùng.

## QA và phần chờ

[Log 113/113, build và Chromium](../evidence/r13/verification.log) · [SHA](../evidence/r13/dist.log). Bản dựng 985.779 byte. Nghiệm thu nghiệp vụ, lịch sử vùng, toàn kho và triển khai vẫn HOLD. Tiếp theo bổ sung gợi ý tiếng Việt có nhãn nguồn và thử chuyển chỉ mục trong hạn mức cục bộ.
