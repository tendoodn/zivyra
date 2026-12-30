# R33 · Một mái nhà, nhiều cách quan tâm nhau

## Đọc thử

Gia Đình có ba bản mẫu cho 3, 4 và 5 người. Đọc phần mở đầu, tìm câu chuyện tờ giấy trên bàn và lời hẹn phụ việc ngày giỗ. Cùng một cử chỉ giúp đỡ có thể làm người kia nhẹ gánh hoặc thấy mình mất quyền lựa chọn. Mỗi cặp có một tình huống riêng và một câu hỏi để cả hai cùng trả lời. Khi thêm người thứ năm vào cuối danh sách, sáu cặp ban đầu giữ nguyên nội dung.

Mười tình huống gắn với vị trí từng cặp trong thứ tự nhập. Đổi thứ tự có thể đổi tình huống và cung dùng làm chủ đề. Đây là lựa chọn biên tập. Phần đối chiếu Mệnh hai chiều và chính tinh được tính từ lá số từng bên. Không suy ra quan hệ huyết thống, sự kiện đã xảy ra hay tính cách chắc chắn từ các đoạn minh họa.

Trọn Đời thêm chuyện theo lứa tuổi và đối chiếu tam hợp, đối cung mỗi đại hạn. Mỗi năm xét lần lượt Hóa ở cung tiểu hạn, đối cung hoặc tam hợp, nếu không có thì chọn Kỵ làm điểm suy ngẫm. Từ 18 tuổi có thêm câu hỏi theo vị trí năm trong chặng mười năm. Câu dẫn này có thể trở lại khi sang chặng sau. Duyên Phận giữ nội dung R32, kiểm lại bản in. Tất cả bản mẫu dùng hồ sơ giả lập. Chưa thay đổi giá.

## Căn cứ

- [lasotuvi MIT](https://github.com/doanguyen/lasotuvi/tree/ace8379a3ea033674e8a9096f5b98a9e2041eace) · Sao.py dòng 184–185, App.py từ dòng 347. [horoscope Apache 2.0](https://github.com/littleduckcoding/horoscope/tree/16b26221bd385c970f6dc17b55841da202c69216) · core/tuvi/stars/sao.py dòng 1513 và 2187. Thai Phụ mã 84 hành Kim, Phong Cáo mã 85 hành Thổ. Lấy Tý bằng 0, chi giờ h, an lần lượt ở 6+h và 2+h theo vòng 12 chi. So với Văn Khúc ở 4+h, hai sao lệch hai cung theo hai chiều. Mở phần đối chiếu phụ tinh trên lá số Việt để xem. Không thêm độ sáng, lưu tinh hay sửa hồ sơ gốc.
- [Bộ kiểm tra](../tests/minors.test.mjs) dùng 215 hàng mẫu đã lưu, 12 giờ mỗi hàng, cả hai nguồn và tháng kế khi có. Không tính 215 hàng là 215 ngày độc lập.
- [Đầu tháng âm](../evidence/r33/month.log) kiểm 927 lần, gồm 75 Tết và 28 tháng nhuận. Hai mốc 23 giờ 59 hôm trước ở 110°Đ và 0 giờ tại 102°Đ, mỗi mốc hai quy tắc giờ Tý. 3.580 lượt xử lý, 128 lượt dừng do sát ranh, 1.693 lượt đổi ngày âm sau hiệu chỉnh. Có lúc hiệu chỉnh vẫn nằm trong ngày cũ. Đây là kiểm tra tính nhất quán của [phép đổi ngày](../scripts/solar-month-starts.mjs), chưa phải xác nhận lịch sử địa phương.

## Kiểm thử và bàn giao

- [Ứng dụng](../evidence/r33/verification.log), [nguồn nền](../evidence/r33/up.log), [tái kiểm](../evidence/r33/replay.log), [bản dựng](../evidence/r33/dist.log), [kiểm tra sách và phụ tinh](../evidence/r33/focus.log).
- [Trình đọc](../evidence/r33/ui.log) và [công cụ cũ](../evidence/r33/older.log) chạy từ bản trước khi đổi đoạn dẫn tuổi đại hạn. Sau khi sửa đã chạy lại nhóm kiểm thử liên quan và [xuất A5](../evidence/r33/last.log). [Gia đình lớn](../evidence/r33/family.log) xuất riêng trước chỉnh đoạn đại hạn cá nhân. [Rà trang](../evidence/r33/lastvol.log) và [mã băm PDF](../evidence/r33/pdf.log).
- [Lịch ngoại tuyến](../evidence/r33/cal.log), [bộ kiểm kê máy bàn](../evidence/r33/kit.log), [dung lượng](../evidence/r33/storage.log). Cloud còn 3,80 GB khi đo, cần thêm 34,77 GB cho bản nén mới. Giữ 4/66 tệp, 0/60 phần nội dung. Ghi công Ouranic · 王多鱼AI. Giữ giới hạn quyền, GeoNames, Tianji, các khác biệt trường phái và 929 ngày lệch theo [R32](R32-QA.md). Chờ chủ dự án mở đợt máy bàn. Không triển khai, không tự động hóa, không thay đổi main. Chưa nghiệm thu chuyên gia, thiết bị thật hay vận hành.
- Chạy lại theo SESSION-RECOVERY.md. Với máy chủ cục bộ đang phục vụ bản dựng, chạy QA_DIR=/tmp/qa33 HOUSEHOLD_SIZE=5 python scripts/editions-qa.py và lặp với 4, 3. Chạy node scripts/solar-month-starts.mjs để đối chiếu số liệu.
