# R12 · Chỉ mục cục bộ và phục hồi sau gián đoạn

[Tiến độ R11](R11-QA.md) · [Chính sách dữ liệu](R04.md) · [Tài nguyên và benchmark](../evidence/r12/resources.log) · [Bộ thử và build](../evidence/r12/verification.log) · [SHA build](../evidence/r12/dist.log) · [PWA](../evidence/r12/pwa.log) · [Mẫu gốc và múi giờ](../evidence/r12/fixtures.log)

## Đã triển khai

- Giữ giao diện frameIndex của R04, đổi nơi lưu bảng khóa và các dòng Zstd độc lập sang SQLite tích hợp trong Node. Chỉ dành cho công cụ cục bộ. Không thêm gói npm, đưa SQLite hoặc mẫu thử vào web, hay thay đổi cloud. Tệp thử ở thư mục riêng tạm thời có quyền 0600 cho tệp chỉ mục. Các tệp SQLite bị loại khỏi Git.
- Mỗi chỉ mục gắn phiên bản định dạng, release, engine, chính sách do bên gọi chỉ rõ, SHA-256 nguồn nén, số shard, số dòng và số byte thô. Khóa được kiểm tra cú pháp, shard và tính duy nhất. Dòng giữ nguyên byte UTF-8 trước dấu xuống dòng. Tra đúng khóa hoặc trả null. Chỉ giải nén một dòng mỗi lần đọc, kiểm tra lại số byte, SHA-256 và khóa trước khi trả kết quả.
- Mặc định ghi từng lô 32 bản ghi. Chỉ công bố chỉ mục qua giao dịch cuối sau khi xác nhận toàn bộ SHA-256 nguồn, độ dài, số dòng và bảng khóa. Khi mở lại, kiểm tra thông tin phiên bản và băm danh mục, giữ tối đa 8.640 khóa cho một shard. Giới hạn dòng 16 MiB, cửa sổ Zstd nguồn 128 MiB. Tệp vượt giới hạn bị chặn.
- Để phục hồi, gọi lại frameIndex với cùng nguồn, đường dẫn và tham số, thêm resume=true vào đối tượng tùy chọn cuối. Cần đọc lại luồng nén từ đầu và đối chiếu từng dòng đã lưu theo byte. Bỏ qua việc nén và ghi lại các dòng khớp. Gặp sai khác thì dừng. Không ghi đè chỉ mục hoàn tất. Mở lại bằng openFrameIndex với đường dẫn và các trường digest, shard, rawSize, expectedRows và policy. Đóng reader qua close sau khi dùng.
- Dùng tệp tin cậy do công cụ tự tạo trong thư mục riêng, mỗi đường dẫn chỉ một tác vụ ghi. Băm cục bộ phát hiện lỗi lưu trữ, chưa xác thực được tệp do bên khác sửa đồng thời cả dữ liệu lẫn checksum. Chưa thử mất điện thật, hết ổ, thiết bị di động hay shard thật.

## PASS · Thực chạy

| Phép thử | Kết quả |
|---|---|
| node --test tests/index.test.mjs | 5/5. Hai ca R04 và ba ca R12. Buộc dừng tiến trình con tại dòng 47, lô 10 dòng. Chặn đọc dở, dùng lại 40 dòng, xác nhận đủ 100 sau khi xóa tệp nguồn thử. Chặn liên kết, sai chính sách, đổi nguồn, lỗi frame, lỗi bảng khóa và SHA sai. |
| node scripts/bench.mjs | 24 bản ghi lặp, 109.200.844 byte thô. Tạo 1.264 ms, mở lại 2,4 ms, đọc và kiểm tra 924 ms. RSS đỉnh 189.512 KiB. |
| node scripts/bench.mjs --grid | 8.640 khóa tổng hợp, xoay vòng 100 mẫu Python có sẵn, 3.678.377 byte thô. Tệp chỉ mục 4.198.400 byte. Tạo 3.853 ms, mở lại 90 ms, đọc và kiểm tra đủ khóa 3.052 ms. RSS đỉnh 138.980 KiB. |
| [Catalog repo](../evidence/r12/catalog.log) | Xác minh 4 SHA với tệp đã có sẵn tại máy, đọc chỉ mục lịch 2.488.070 dòng, kiểm khóa mẫu và 10.000 lượt tra. Không chạy CLI bên ngoài, không tải thêm. |
| Hạ tầng và tài nguyên | 2/2 PGlite, npm audit 0 cho hai lockfile. Ổ trống 6.796.029.952 byte khi đo. Không kích hoạt tính phí. |

Các khóa mô phỏng chỉ là số thứ tự thử. 100 bản ghi có nguồn littleduckcoding/horoscope đã ghi ở R09. Không suy ra ánh xạ lá số Việt sang Ouranic hay dự báo dung lượng thực từ tỷ lệ nén mẫu.

## WAIT và HOLD

- 4/66 tệp thật đã kiểm, 0/60 shard. Còn thiếu quyền từng trường, điều kiện dùng trích dẫn, tài nguyên miễn phí và quyết định trước benchmark thật. Chưa nối kho vào web. Kho đích 38.577.854.830 byte nén. Không giải nén toàn kho hay thay bằng bộ mẫu.
- Tiếp theo ưu tiên kiểm tra lại riêng quy tắc năm Canh, Nhâm và ngày nhuận theo hai bộ mẫu. Dùng dữ liệu tổng hợp kiểm hạn mức ổ, phục hồi từ đầu lô và chuyển giữa hai phiên bản chỉ mục. Không mở quyền thực thi migration, triển khai hoặc phát hành.

## Nghiệm thu kỹ thuật cục bộ

102/102 ứng dụng, 2/2 infra, 27/27 lệnh và typecheck tại [upstream gốc 048daec](../evidence/r12/upstream.log). Ba bộ thử biên dưới UTC, Asia/Ho_Chi_Minh và America/Los_Angeles khớp thống kê. Chromium 1440, 768, 360 px gồm kiểm tra cặp sao khác nhau tại cùng cung, giờ mặt trời, chuyển đổi chính sách nhuận, IndexedDB, offline, xuất tệp, CSP và XSS. PWA cập nhật nhiều thẻ qua tình huống lỗi 503. Hai build 9/9 SHA trùng nhau và trùng R11, tổng 981.468 byte. Không có FAIL ở lượt cuối. Chưa có RC hay deploy.
