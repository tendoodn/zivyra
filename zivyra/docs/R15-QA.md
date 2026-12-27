# R15 · An toàn chỉ mục thử cục bộ

## Phạm vi kỹ thuật

Công cụ Node dùng thư mục riêng đáng tin cậy, tệp SQLite 0600. Các khóa thử chỉ là vị trí tuần tự. Không kết nối web hoặc kho thật. Chỉ có thư mục khóa trong RAM và giải nén từng bản ghi. Không tự xóa phiên bản cũ.

- Tạo chỉ mục bằng frameIndex với tùy chọn maxBytes giới hạn tệp chính theo số trang SQLite và reserveBytes kiểm dung lượng còn trống qua statfs trước khi tạo và trước khi lưu các lô. Đây là phép đo tại từng thời điểm. Journal, bản cũ, tệp đầu vào và tiến trình khác vẫn cần đĩa riêng. Khi phục hồi cần truyền lại hạn mức. Chưa mô phỏng sự cố phần cứng hay làm đầy ổ máy.
- Lưu định danh ngay trước lô một. Khi resume, đọc lại luồng nén từ đầu, kiểm từng bản ghi đã lưu, khóa, SHA, số dòng và tổng byte trước khi cho đọc. Dừng giữa lô bỏ phần chưa commit.
- Tạo tại framePath(root, spec), đóng sau khi ghi. switchIndex(root, null, A) khởi tạo. switchIndex(root, A, B) kiểm tra toàn bộ B rồi mới đổi hai con trỏ trong một giao dịch. Tên kênh theo shard và chính sách. Bản mới cùng định dạng có digest riêng. openActive(root, B) chỉ chấp nhận đúng phiên bản. switchIndex(root, B, A, {rollback:true}) chỉ chấp nhận bản trước. Không di chuyển schema. Giả định thư mục riêng và bản hoàn tất bất biến, chưa có chữ ký chống người có quyền ghi sửa cả DB và seal.

## Kết quả

[Kiểm thử chỉ mục](../evidence/r15/index.log) đạt 8/8 trên 100 bản ghi tổng hợp từ horoscope.json. SIGKILL dòng 5 và 47 lần lượt dùng lại 0 và 40 dòng. Hạn mức 32.768 byte tạo SQLITE_FULL mã 13 sau 36 dòng, dùng lại 30 dòng, nâng hạn mức lên 1 MiB và đọc đúng đủ 100. Từ chối khi không đủ dung lượng dự phòng, khi đổi chính sách hoặc hạ hạn mức dưới kích thước đã lưu.

Kiểm tra đổi A sang B, rollback về A, giữ phiên đọc cũ. Chặn yêu cầu cũ, sai kênh, ứng viên dở hoặc hỏng bản ghi cuối, đích rollback sai và tra khóa không có. Dừng tiến trình ngay trước COMMIT giữ A, sau COMMIT giữ B. Ngắt rollback trước COMMIT vẫn giữ B.

[Benchmark](../evidence/r15/benchmark.log) đo trong lúc có kiểm thử khác trên máy. 24 dòng lặp 109.200.844 byte thô đạt RSS đỉnh 192.836 KiB. 8.640 khóa luân phiên 100 ca, chỉ mục 4.198.400 byte, tạo 10.236 ms, mở 217 ms, đọc và so từng hàng 3.711 ms, RSS đỉnh 139.092 KiB. Không suy ra hiệu năng shard thật.

[Tài nguyên và hạ tầng](../evidence/r15/resources.log) còn 6.763.372.544 byte đĩa. Hai audit không báo lỗ hổng, 2/2 PGlite và adapter. Chỉ 4/66 tệp thật đã kiểm, 0/60 shard. HOLD quyền, dung lượng, chuyển khóa lá số thật và quyết định Owner. WAIT thử trên thiết bị, nhiều tiến trình cạnh tranh và định dạng SQLite tiếp theo. Không trả kết quả gần đúng.

[QA toàn ứng dụng](../evidence/r15/verification.log) PASS 118/118, Chromium 1440/768/360, ba múi giờ, hai lần build, [9 SHA](../evidence/r15/dist.log) trùng R14, 1.002.011 byte. [PWA](../evidence/r15/pwa.log) PASS bốn kiểm tra. Không có FAIL tồn đọng trong các phép thử này. Tiếp theo bổ sung ngày nhuận của sáu can chưa có ca nhuận trong R13.
