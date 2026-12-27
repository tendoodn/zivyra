# R14 · Tra cứu tiếng Việt ngoại tuyến

## Đã triển khai

Dùng danh sách sao của hồ sơ Việt trong repo. Giữ 28 gợi ý cũ, thêm 77 gợi ý tự biên soạn và dùng lại bốn nghĩa tứ hóa. Kho tra cứu bao phủ 14 chính tinh, 91 phụ tinh và 4 dấu hóa. Giao diện và luận giải dùng chung định nghĩa. Tìm không dấu "quan phu" trả hai tên, có dấu phân biệt Quan Phù và Quan Phủ. Có thể tra theo nhóm khi chưa lập lá số, không cần AI hoặc lưu hồ sơ.

Bảy gợi ý đồng cung chỉ xuất hiện khi cả hai sao ở đúng cung. Đã kiểm tra điều kiện hiện và ẩn với 28 mẫu Python trong vn.json. Các vị trí sao là dữ liệu kiểm thử độc lập. Nội dung tiếng Việt là gợi ý tự suy ngẫm của ZIVYRA, chưa có thẩm định chuyên gia. Không nhập lời trích hay nội dung từ shard. Chưa bao phủ mọi tổ hợp hoặc cách cục.

## QA

- PASS [115/115, build lặp lại và Chromium](../evidence/r14/verification.log), [9 SHA](../evidence/r14/dist.log), 1.002.011 byte, tăng 16.232 byte so với R13. Ba kích thước 1440, 768 và 360 px gồm tìm có và không dấu, lọc, chuỗi chứa HTML và tra cứu offline.
- PASS [vòng đời PWA](../evidence/r14/pwa.log) gồm hai tab, lỗi 503 và cập nhật khi offline ở lần mở sau.
- FAIL chưa có lỗi tồn đọng trong bộ đã chạy. WAIT kiểm thử thiết bị thật và rà soát từng gợi ý. HOLD nghiệp vụ, quyền dữ liệu toàn kho và phát hành. Tiếp theo kiểm tra hạn mức đĩa và đổi phiên bản chỉ mục.
