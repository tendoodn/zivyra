# R11 · Giờ Tý, tháng nhuận và đối chiếu hai nguồn Việt

Dữ liệu trong zivyra/ tại d432cc8. [QA trước sửa](../evidence/r11/baseline.log) đạt 94/94 và 2/2 infra với hai lockfile cài lại, hai audit 0, chín SHA build khớp R10, PWA và ba kích thước Chromium. Không lấy thêm lá số hay shard.

## PASS theo phạm vi

- Tách nguyên 50 mốc mùng một và rằm năm âm 2025–2026 từ tests/vn.test.mjs sang [bảng dùng chung](../tests/fixtures/published.mjs). Nguồn [2025](https://amlichvn.net/en/calendar/2025/) và [2026](https://amlichvn.net/en/calendar/2026/) đã ghi ở R03. Độ dài 24 tháng lấy từ chênh lệch ngày dân sự giữa hai mốc mùng một liên tiếp. Có giao Tết 2026, vào và ra tháng sáu nhuận. Thêm rằm tháng nhuận và ngày 16 từ vn.json mẫu 26. Không dùng hàm đổi lịch ZIVYRA để tạo đáp án.
- [Thử biên](../tests/boundaries.test.mjs) gồm 25 cặp × 6 thời điểm (22h59, 23h00, 23h59, 00h00, 00h59, 01h00) × 2 chính sách Tý × 4 chính sách nhuận × 2 cách nhập âm, dương = 2.400 ca. Thử thêm 24 biến thể giờ Tý quy về ba ngày đích có sẵn trong hai bộ Python, kiểm 109 vị trí, can chi ngày và 14 chính tinh, tứ hóa nguồn thứ hai. Các quy tắc đổi ngày là lựa chọn kỹ thuật đang thử.
- Đối chiếu NOAA với HourAngle của Astronomy Engine đã khóa phiên bản. Vĩ độ 16° Bắc, kinh độ 102, 105, 110° Đông, bước 2 phút từ −100 đến +100 phút quanh mỗi mốc. 15.150 lượt tính cả hai quy tắc Tý. 14.250 lượt được nhận khớp chi giờ và ngày, trong đó 356 lùi ngày mặt trời và 490 tiến ngày. Sai khác lớn nhất 39,99 giây khi làm tròn lên hai chữ số. 900 lượt sát ranh giữ HOLD. Chặn cả hai đầu khoảng 1976–2050 khi hiệu chỉnh vượt biên.
- [Đối chiếu 100 đầu vào](../tests/horoscope.test.mjs) dùng horoscope.json Python làm mốc cho hồ sơ Việt. 28 ca có thêm kết quả Python lasotuvi đã lưu. 14 chính tinh khớp vị trí trong 100 ca, Thai và Dưỡng khác cả 100, Mệnh và Thân khác ở một ca nhuận. Có 15 lá số khác vị trí tứ hóa, 16 khác sao mang hóa theo bảng hai trường phái. Ví dụ mẫu 15/06/2012 giờ Thìn, Hóa Khoa cùng tại Mùi nhưng một bên gắn Thiên Phủ, bên kia Tả Phù. Bảng so sánh nay ghi cả sao và vị trí, nêu rõ dòng khác. Không thay dữ kiện lá số hoặc lời luận.
- Giao diện giải thích thứ tự hiệu chỉnh mặt trời, Tý và tháng nhuận. [Kiểm thử và build](../evidence/r11/verification.log) · [SHA](../evidence/r11/dist.log) · [PWA](../evidence/r11/pwa.log).

## WAIT

Dữ liệu công bố chỉ xác nhận các ngày mẫu. Hai bộ Python không phải phán quyết chuyên môn. So góc giờ không thay thế quan trắc và chưa chứng minh sai số toàn miền. Giữ HOLD lịch sử vùng, nghiệm thu trường phái, quyền dữ liệu, hạ tầng thật và RC. Bước tiếp theo là kiểm chỉ mục sau gián đoạn trên dữ liệu tổng hợp tại máy, không dùng bản ghi người thật.

## Nhật ký thực thi

[Thử trình duyệt ban đầu](../evidence/r11/browser-initial.log) dừng tại ca 2012 vì chưa chọn origin-month của mẫu Python, web mặc định split. Sửa bộ thử để thử cả hai. Mẫu trên giữ tháng gốc thì hai sao ở Mùi, khi chia tháng thì Thiên Phủ bên bàn số tại Ngọ và Tả Phù bên đối chiếu tại Mùi. Không sửa quy tắc để ép trùng. Lần cuối đạt 99/99 ứng dụng, Chromium 1440/768/360 px, PWA, 3 múi giờ, 9 tệp khớp qua hai build, 981.468 byte. Không thêm phụ thuộc.
