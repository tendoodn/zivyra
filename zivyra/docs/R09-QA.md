# R09 · Đối chiếu hai nguồn Việt

Bản phát triển, chưa cấp RC. [Log](../evidence/r09/) có baseline.log (Git, cài sạch, 90/90 ứng dụng, 2/2 infra, hai audit 0), horoscope.log, verification.log (94/94, build hai lần và E2E), dist.log và index.log.

## PASS trong phạm vi đã thử

- Nguồn thứ hai [littleduckcoding/horoscope](https://github.com/littleduckcoding/horoscope/tree/16b26221bd385c970f6dc17b55841da202c69216), core/tuvi/utils.py và core/tuvi/stars/sao.py. Apache-2.0 kèm [toàn văn](horoscope-Apache-2.0.txt) và ghi thay đổi trong NOTICE.txt. 9 bài thử Python tại nguồn. Chạy lại với checkout sạch đúng SHA bằng `python -B scripts/reference-horoscope.py PATH | cmp - tests/fixtures/horoscope.json` trong Bash có pipefail. Mọi expected mới do Python bên ngoài tính trực tiếp. Chỉ dùng cột input của bộ cũ.
- 100 ca tổng hợp gồm 28 đầu vào chung, 12 ngày liên tiếp và 60 năm. Khớp năm, tháng, ngày âm, 14 vị trí và độ sáng chính tinh (mỗi sao đủ 12 chi), Mệnh, Thân, Cục, nạp âm, sinh khắc, Mệnh chủ, Thân chủ, Thai, Dưỡng, bốn vị trí hóa. Chỉ chuẩn hóa dấu trong Hỏa, Thủy, hòa. Thêm 17 lưu tinh × 60 năm 1984–2043 × 2 nhóm (cố định ngày sinh 15/6/1984 và đổi năm sinh cùng năm xem) bằng 2.040 phép so. Thử tuổi mụ 1–120, chặn đầu vào ngoài biên và iztro.
- Dùng chung hàm vị trí chính tinh. Tách phần so sánh khỏi kết quả chính, chỉ tính khi mở mục theo tuổi. Không đổi lời luận hay dữ liệu xuất. Digest hồi quy R08 trùng ở ba TZ. Build 978.603 byte, 9/9 tệp trùng SHA qua hai lần. Chromium 1440, 768, 360 px kiểm 17 dòng, đổi tuổi, xóa kết quả ngoài biên, luồng offline, lưu, so sánh, export, CSP và XSS.
- Xác minh lại bốn SHA thật ở final-edition. Quét 2.488.070 dòng chỉ mục 9,52 giây, 10.000 lượt tra khoảng 40,43 ms, RSS đỉnh 204.564 KiB. 0/60 shard.

## WAIT và HOLD

28 ca chung với [lasotuvi](R03.md), đếm từ 0. Hai nguồn Python khớp 28/28 ngày âm theo ba thành phần, vị trí chính tinh và 13 độ sáng có ở cả hai. Thiên Phủ chỉ có độ sáng ở nguồn thứ hai. Thai và Dưỡng đổi chỗ cả 28 ca. Bốn vị trí hóa cùng khớp 24/28, khác ở 6, 8, 16, 18 (Canh, Nhâm). Mệnh và Thân khớp 27/28, khác ở 27 do ngày 16 tháng nhuận. Bảng đối chiếu giữ tháng gốc. Bàn số giữ lựa chọn của người dùng.

Hai chương trình tham chiếu không thay thế chuyên gia. Chưa chứng minh nguồn học thuật độc lập, cờ nhuận của nguồn thứ hai, mọi giờ Tý và giờ mặt trời, lịch vùng lịch sử hay toàn bộ phụ tinh. Tiếp theo kiểm tra biên giờ, quy tắc gây chênh và trải nghiệm đổi dữ liệu, nâng phiên bản ngoại tuyến. Giữ HOLD nghiệp vụ, giấy phép theo trường, dung lượng kho, hạ tầng thật và phát hành theo R04 và R08.
