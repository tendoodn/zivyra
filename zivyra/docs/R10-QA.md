# ZIVYRA · Báo cáo tiến độ và tài nguyên R10

**Bản phát triển.** Đã làm R09 và R10 trên nhánh dev/zivyra-r01-foundation của https://github.com/tendoodn/zivyra. [Mã, tree, parent và tệp](../CHECKPOINT.md) · [Prompt tiếp tục](../SESSION-RECOVERY.md) · [Số liệu R09](R09-QA.md). So SHA trên remote trong HANDOFF.md đi kèm hoặc git ls-remote. Chưa có RC hay deploy. Không dùng dịch vụ tính phí.

## PASS · Đã chạy lại

| Hạng mục | Kết quả và bằng chứng |
|---|---|
| R03 và R09 | [94/94 test ứng dụng](../evidence/r10/verification.log) gồm 27.394 ngày kiểm tra hai chiều, bộ Python 100 ca, 2.040 vị trí lưu tinh. Ba TZ cho cùng digest. Cột so sánh tách khỏi bàn số. |
| R04 | [Bốn SHA-256 thật, chỉ mục 2.488.070 dòng](../evidence/r09/index.log). [Tập thử tổng hợp](../evidence/r10/resources.log) 24 dòng, 109.200.844 byte thô, tạo chỉ mục trong 1.517 ms, 24 lượt đọc trong 488 ms, RSS đỉnh 166.232 KiB. Khóa sai trả null. Không ngoại suy hiệu năng sang kho thật. |
| R05–R06 và R10 | Lập, đọc cơ bản, xem từng cung và sao, theo tuổi, ghim so sánh, lưu theo thao tác, mở và xóa khi offline. Sửa ngày sinh hoặc hồ sơ sẽ hủy Worker, xóa kết quả và ẩn lưu, xuất cho đến khi lập lại. Giữ ghim trong RAM theo lựa chọn trước đó. Chromium 1440/768/360 px, CSP, XSS, đường dẫn tĩnh, PNG 1488×2105, ba tệp PDF một trang A4 qua pdfinfo. |
| Ngoại tuyến | [Ba lần chạy](../evidence/r10/pwa.log) với Chromium localhost, hai thẻ. Giữ bản đang dùng nếu tài nguyên mới trả 503, dọn cache lỗi. Bản mới chờ đóng cả hai thẻ, có thông báo và mở được offline. Phân biệt cache theo phạm vi đăng ký, chỉ xóa cache kiểu cũ khi đủ tám URL trùng. Không tự tải lại trang đang nhập. |
| R07 | [2/2 kiểm thử SQL và adapter](../evidence/r10/resources.log) trên PGlite với Auth mô phỏng. Chỉ lưu giao diện khi đồng ý. Không thay đổi cloud. |
| R08 | [9/9 SHA build](../evidence/r10/dist.log) giống nhau qua hai lần, npm audit 0 cho ứng dụng và infra. [Upstream gốc](../evidence/r10/upstream.log) typecheck và 27/27 lệnh thử trong clone riêng. Không suy rộng sang HEAD mới của upstream. |

## Tài nguyên

- Dùng máy Cloud hiện có. Số đo tại lúc chạy ở resources.log gồm dist 979.971 byte, kho bốn tệp đối chiếu 12.909.020 byte, ổ trống 6.816.178.176 byte (6,35 GiB). Ứng dụng không kèm kho luận giải. Dùng Node 24.22.3, npm 11.19.1, Python, Chromium headless 156.0.8078.79, không thêm phụ thuộc runtime.
- Không tải shard, không mở gói trả phí. Mục tiêu toàn kho 38.577.854.830 byte nén. Dự kiến 0 USD nếu có máy, mạng và ổ cục bộ sẵn có đủ dùng, xem [điều kiện R04](R04.md).

## FAIL trong quá trình thử và cách kiểm tra lại

Hai lỗi bộ thử nâng phiên bản được ghi ở [lần đầu](../evidence/r10/harness-initial.log) và [lần chờ kích hoạt](../evidence/r10/harness-second.log). Đã sửa mẫu thay phiên bản trong máy chủ thử và chờ trạng thái CacheStorage thực tế tối đa 10 giây. Trình duyệt có thể ngắt tải song song khi cố ý trả 503. Chỉ xử lý ngắt kết nối này ở bản lỗi thử nghiệm. Chạy lại bằng `bash scripts/local-qa.sh` rồi `timeout 60 python -u scripts/pwa-qa.py` từ zivyra/. Ba lần cuối đạt. Không còn bài thử thất bại trong bộ đã chạy.

## WAIT · Việc tiếp theo và các HOLD

1. **Nghiệp vụ HOLD.** Cần thẩm định các khác biệt Thai, Dưỡng, tứ hóa, Mệnh chủ, Thân chủ, tháng nhuận và giờ giáp ranh. R11 ưu tiên kiểm chứng độc lập Tý muộn, giao tháng và giao năm. Giữ giới hạn lịch 1976–2050. Chưa có chuyên gia duyệt luận giải, phụ tinh và cách cục chưa đủ.
2. **Dữ liệu HOLD.** 4/66 tệp, 0/60 shard. Phân loại giấy phép từng trường và xác nhận nguồn lực trước khi benchmark shard thật. Có thể tiếp tục chỉ mục bền vững, thử gián đoạn và khôi phục bằng dữ liệu tổng hợp.
3. **Thiết bị WAIT.** Đã thử trình duyệt ở kích thước mô phỏng. Còn cài PWA trên thiết bị vật lý, Safari, Firefox, máy yếu, trợ năng. PNG/PDF chỉ gồm lược đồ. Chưa kiểm chứng cập nhật qua hạ tầng thật.
4. **Hạ tầng và phát hành HOLD.** Chưa kiểm chứng Supabase Auth thật hay Cloudflare, chưa chạy migration thật. Không thay đổi dịch vụ, không công bố. Không gộp các kiểm tra cục bộ thành tỷ lệ nghiệm thu toàn dự án.
