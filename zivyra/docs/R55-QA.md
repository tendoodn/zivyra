# R55 · Biên tập lời luận theo tuổi

Mốc đầu aad9b26, cây 14da871273f454bc6c98bff97fe4ab2b126decfa, sau 50bff4e. Nhánh dev/zivyra-r01-foundation. Giữ tên mục và lớp căn cứ. Không thay đổi src/, lịch, bảng sao hay năm sinh được chấp nhận.

## Phần đã làm

- Phần 1 đưa lời dặn chung ra ngoài lời riêng từng người. Phần 3 phân biệt việc người chăm sóc có thể làm với việc trẻ lớn tự tập. Lời đối chiếu hai mốc cách nhau 12 năm nêu tuổi cụ thể, lược bớt việc kể lại quá khứ khi đã lớn tuổi.
- Phần 4 có năm đoạn nhìn lại cho các tuổi mụ 1–5 và mười hai nhận xét theo chủ đề cho tuổi 6–20. Phần 5 tách ý của cả chặng khỏi quyết định năm. Hai bảng 12 gợi ý cho trẻ nhỏ đặt trong web/growing-up.mjs. Phần 6 thay tình huống gán sẵn vai cha mẹ bằng ví dụ hướng dẫn người trẻ, tách tình huống chọn bạn học khỏi lời mời hợp tác.
- Trong gói R55, qa/doc-lien.md có sáu tuyến từ chủ đề tới năm và chặng đời cùng ba trích đoạn từ tháng về năm. qa/ra-soat.md đối chiếu 12 vị trí cũ. Các hồ sơ đều hư cấu.

## Kết quả mẫu

| Bản | Trang A5 | Lượt lặp nguyên câu R54 → R55 |
|---|---:|---:|
| Trọn Đời | 73 | 3 → 0 |
| Duyên Phận | 100 | 14 → 5 |
| Gia Đình 3 người | 127 | 41 → 25 |
| Gia Đình 4 người | 148 | 65 → 43 |
| Gia Đình 5 người | 171 | 170 → 132 |

Đếm trong từng bản các lần xuất hiện sau lần đầu của câu giống hệt từ 10 từ tách bằng khoảng trắng. Ba mẫu chính giảm 58 xuống 30, khoảng 48%. Không trùng đoạn nguyên văn từ 25 từ trong năm mẫu. Chưa thể kết luận hết lặp ý. [Đối chiếu](../evidence/r55/review.log) giữ đúng năm, tuổi, người và chủ đề của 1.350 mốc. Kiểm 1.170 cặp cách nhau 12 năm. Không cặp nào lặp nguyên câu hoặc có tỷ lệ giao trên hợp tập từ từ 60% trở lên.

## Kiểm thử và giới hạn

- Trước khi sửa, 16/16 kiểm thử R50–54 đạt. [Ứng dụng 368/368](../evidence/r55/app.log). Bốn kiểm thử mới. Lần đầu dùng ngày sinh ngoài 1976–2050 bị chặn đúng. Đổi mẫu sang năm sinh 1976 và 1978 để kiểm lời luận tuổi trên 80 bằng mốc tương lai, không mở rộng lịch. Một kiểm thử R51 nhận diện câu mở năm bằng cụm từ cũ bị lỗi sau biên tập. Đã kiểm câu mở mới kèm đúng năm, giữ yêu cầu chỉ xuất hiện ở hai chỉ số 0 và 4 qua Tết.
- [Bản dựng lại](../evidence/r55/rebuild.log) khớp 12 tệp. [Ba sách](../evidence/r55/books.log) và [hai gia đình lớn](../evidence/r55/extra.log) có tám mục, [PDF A5](../evidence/r55/pdf.log) không trang trắng. HTML có 411 liên kết ở 360, 768 và 1440 px. [Chromium cục bộ](../evidence/r55/paths.log) kiểm tiêu điểm và đường 2 → 5 → 3, 6 → 5. Chưa thử điện thoại thật hay chạy lại toàn bộ PWA và PostgreSQL.
- WAIT biên tập xuyên chương, đặc biệt các ví dụ trong nhà năm người và tình huống có người chăm sóc. HOLD dị biệt trường phái, xác nhận độc lập, quyền từng trường dữ liệu ngoài, nhập và công bố. Không tải shard hoặc gọi GitHub khi tra cứu. FREE ONLY, không deploy, không đổi giá hay cấu hình R24, không PR hoặc merge main. Cloud còn khoảng 1,2 GiB trước đóng gói. [Tiếp tục R56](../PROMPT-R56.md).

PASS 368/368. Không còn FAIL trong phạm vi đã chạy.
