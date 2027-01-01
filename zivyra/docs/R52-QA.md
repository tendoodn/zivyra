# R52 · Kiểm tra ba sách ngày 01/01/2027

Mốc gốc 541d169 trên dev/zivyra-r01-foundation. Từ 8240635 đến R52 không thay đổi src/, bảng sao, lịch hay nguồn dữ liệu. R52 chỉ thay đổi lớp trình bày, lời luận, đường dẫn, kiểm thử và tài liệu. Website công khai vẫn ở R24 theo bàn giao, không truy cập quản trị để kiểm tra lại.

## Kết quả đọc

Giữ tám mục. Phần 2 có 168 nhận xét ứng với 12 cung và 14 chính tinh, thêm tình huống liên hệ cung đối diện. Cung không có chính tinh dùng cách tra đối cung sẵn có. Phần 3 có 108 việc cụ thể theo tuổi và 108 lý do bổ sung khi sách đông người đã dùng hết ba ví dụ cùng chủ đề. Đây là kho câu để chọn theo trường hợp, không in toàn bộ vào mỗi sách. Phần 4 nhìn lại, phần 5 dùng 48 tình huống cho người lớn. Người đọc có thể đi từ chủ đề tới năm và trở về chặng đời của đúng người. Bản in ghi tham chiếu bằng chữ. HTML và ứng dụng có thể bấm đến mục.

| Mẫu hư cấu | Trang A5 | Số từ tách theo khoảng trắng từ PDF | Số lượt lặp nguyên câu R51 → R52 |
|---|---:|---:|---:|
| Trọn Đời | 73 | 23.635 | 16 → 3 |
| Duyên Phận | 100 | 34.252 | 71 → 14 |
| Gia Đình 3 người | 126 | 44.645 | 129 → 41 |
| Gia Đình 4 người | 147 | 53.018 | 263 → 71 |
| Gia Đình 5 người | 169 | 61.872 | 391 → 176 |

Đếm các lần xuất hiện sau lần đầu của câu giống hệt có ít nhất 10 từ tách theo khoảng trắng, trong từng bản HTML in. Không có đoạn trùng nguyên văn từ 25 từ trong năm mẫu. Cả 1.350 dòng luận năm giữ đúng người, năm, tuổi và chủ đề của R51. Xét 1.170 cặp cách nhau 12 năm sau khi bỏ nhãn, không cặp nào lặp nguyên câu hoặc có tỉ lệ giao trên hợp của tập từ từ 60% trở lên. Riêng 12 vị trí cũ trong các bản 4–5 người, tỉ lệ từ 26–39% xuống 7–17%. Một số vị trí cùng người có mặt trong hai bản. Độ giống về từ chỉ là dấu hiệu cần đọc, không đo được chiều sâu. Vẫn có lời dẫn lặp, ý gần nhau và đoạn chuyển gượng, nhất là sách 5 người. Số trang tùy hồ sơ và trình in.

## PASS cục bộ

- [Ứng dụng 361/361](../evidence/r52/app.log) và [PostgreSQL mô phỏng 2/2](../evidence/r52/infra.log). Bốn kiểm thử mới về bảng lời văn, người trùng tên, giới hạn tuổi và lời nhìn lại. Hai lần npm audit không báo lỗ hổng tại thời điểm chạy.
- [Dựng lại và kiểm tệp](../evidence/r52/rebuild.log) khớp [12 mã băm](../evidence/r52/dist.log) của bản in. Cảnh báo kích thước app.js 1,2 MB, tổng bản dựng 2.313.243 byte, đạt giới hạn nội bộ. [Ba múi giờ](../evidence/r52/tz.log) cho cùng kết quả mẫu.
- [Chromium thật trên máy Cloud](../evidence/r52/books.log) kiểm hình thức tám mục và bản in, HTML ngoại tuyến có 375 liên kết gồm mục lục và đường về, không tràn ngang ở 360, 768, 1440 px. [Bấm từ phần 2 qua 5 tới 3](../evidence/r52/paths.log) ở 360 và 768 px, đúng tiêu điểm và không gửi dữ liệu ra ngoài. [Gia đình lớn](../evidence/r52/extra.log) và [A5](../evidence/r52/pdf.log) không trang trắng. Đây là kích thước mô phỏng trên Chromium, chưa thử máy di động thật.
- [So sánh R51 và R52](../evidence/r52/review.log) bằng scripts/review-editions.py. Dùng hai thư mục qa từ hai gói đã giải nén. Trong mỗi gói, pho-thong có ba .fragment và gia-dinh có hai .fragment. Mẫu và bản so từng câu ở qa/ra-soat.md trong gói bàn giao.

## Giới hạn và việc tiếp theo

FAIL chưa xử lý trong các kiểm tra đã chạy không có. WAIT biên tập viên đọc xuyên chương, kiểm riêng tuổi nhỏ, hoàn cảnh nghỉ việc và nhà nhiều thế hệ. Không chạy lại kiểm thử hạ tầng thật, toàn bộ ma trận PWA hay nghiệm thu sản xuất. [Đối chiếu lịch](../evidence/r52/sources.log) vẫn HOLD bảng Canh và độ sáng Thiên Phủ. Chưa có thẩm định độc lập cho các trường phái.

[Kiểm metadata](../evidence/r52/data.log) xác nhận 66 tệp, 60 shard, 38.577.854.830 byte ở nguồn. Không tải shard, kiểm payload, cấp quyền trường, nhập dữ liệu hay phát hành. Không đổi giá, không triển khai, không merge main, không mở dịch vụ trả phí. Cloud còn khoảng 52 MiB trước đóng gói. Đo lại dung lượng trước khi tiếp tục. Xem [prompt R53](../PROMPT-R53.md) và [bộ nhớ](MEMORY.md).
