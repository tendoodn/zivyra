# R20 · Lộc Tồn, vòng Bác Sĩ và phục hồi bản sao SQLite

[Tiến độ và mốc Git](../CHECKPOINT.md) · [Khôi phục R21](../SESSION-RECOVERY.md) · [So sánh theo nhóm](../evidence/r20/wealth.csv) · [Từng sao](../evidence/r20/stars.csv) · [QA đầy đủ](../evidence/r20/verification.log) · [Tại nhánh](../evidence/r20/final.log)

Hai nguồn Python đặt Lộc Tồn và 12 sao vòng Bác Sĩ trùng nhau trong **66.456/66.456 vị trí**. Có 6.384 cặp mức sáng cùng được ghi, toàn bộ đều khớp. 60.072 ô còn lại thiếu một hoặc cả hai phía. Giữ nguyên quy tắc của lá số chính và các HOLD nghiệp vụ.

## Mốc kiểm tra và dữ liệu

- [Git trước khi sửa](../evidence/r20/git-base.log) tại https://github.com/tendoodn/zivyra, dev/zivyra-r01-foundation, HEAD cce039f9de9016d144e31bcab593f58ae05e8c26, tree e44e621a9b4c729af0ab8f00dc10dbad09881846, parent e8d29cccb840c0012d7a8929f333b6ad55477e75. [Kiểm kê 222 tệp](../evidence/r20/inventory.log). [QA nền](../evidence/r20/baseline.log) 165/165, [upstream](../evidence/r20/upstream.log) clone riêng 048daec, typecheck và 27/27 lệnh, [infra](../evidence/r20/infra.log) 2/2 cục bộ. Dùng bản sao R19 riêng cho phát triển và thử nghiệm. Kiểm lại SHA trước khi áp [16 tệp triển khai](../evidence/r20/implementation.log).
- [lasotuvi MIT](lasotuvi-MIT.txt) theo [App.py](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/App.py#L113-L164) và [Sao.py](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/Sao.py#L92-L114). [horoscope Apache 2.0](horoscope-Apache-2.0.txt) theo [Lộc Tồn và Bác Sĩ](https://github.com/littleduckcoding/horoscope/blob/16b26221bd385c970f6dc17b55841da202c69216/core/tuvi/stars/sao.py#L2448-L2502) và [hai sao Quan](https://github.com/littleduckcoding/horoscope/blob/16b26221bd385c970f6dc17b55841da202c69216/core/tuvi/stars/sao.py#L1959-L2002). [Xuất trực tiếp](../scripts/reference-minors.py) từ hai checkout sạch, đặt lại trạng thái độ sáng mỗi lần. Không lấy đáp án từ JS đang thử.
- [Mẫu 65.809 byte](../tests/fixtures/wealth.json) dùng lại 213 ngày R19, cả nam và nữ, đủ 60 can chi năm, 12 tháng gốc, 12 giờ đại diện từ 00 tới 22 giờ cách hai giờ, UTC+7. Trong 5.112 lượt có 2.304 thường và 2.808 nhuận. Hai thư viện đồng ý về ngày, tháng, năm âm. Biến nhuận lấy từ lasotuvi. Chỉ gộp theo giờ sau khi đã tính và kiểm 12 kết quả giống nhau trong mỗi chuỗi. 426 hàng ngày × giới. Mỗi chuỗi có 14 chi dạng 0–B bắt đầu từ Tý rồi 14 mức sáng, dấu trừ là thiếu. Đây là các lượt trên mẫu, không phải 5.112 ngày khác nhau.
- Thứ tự ID gồm 27 Lộc Tồn làm mốc, 109 Bác Sĩ cùng cung, 28 Lực Sĩ, 29 Thanh Long, 30 Tiểu Hao, 31 Tướng Quân, 32 Tấu Thư, 33 Phi Liêm, 34 Hỷ Thần, 35 Bệnh Phù, 36 Đại Hao, 37 Phục Binh, 38 Quan Phủ. ID 19 Quan Phù thuộc vòng Thái Tuế, chỉ làm đối chứng. lasotuvi ghi trùng chữ “Quan phù” ở 38 và 19, phân biệt theo hàm an, ID và hai lớp SaoQuanPhur, SaoQuanPhuf. Hai sao cùng chi trong 492 lượt. Không gộp theo tên hay vị trí. SaoBacSy dùng vị trí của SaoLocTon, trường sáng của hai sao được đọc riêng. Hỷ Thần tương ứng SaoHiThan.
- [Test 4 chính sách](../tests/wealth.test.mjs) chạy 20.448 lượt, kiểm lại 28 lá số cũ. [Xuất mẫu](../evidence/r20/export.log) giữ nguyên bộ R18–R19, [tái tạo](../evidence/r20/recheck.log), [đối chiếu lại bảng](../evidence/r20/audit-repeat.log). Các chiều trong CSV giao nhau. Chỉ cộng các nhóm của cùng một chiều.

| Nhóm | Lượt | Thuận | Nghịch | Vị trí khác |
|---|---:|---:|---:|---:|
| Dương nam | 1.188 | 1.188 | 0 | 0 |
| Dương nữ | 1.188 | 0 | 1.188 | 0 |
| Âm nam | 1.368 | 0 | 1.368 | 0 |
| Âm nữ | 1.368 | 1.368 | 0 | 0 |

- Đổi riêng giới tính ở 2.556 cặp đảo chiều trong cả hai nguồn. Mỗi cặp giữ nguyên Lộc Tồn, Bác Sĩ, Phi Liêm và dịch 10 sao còn lại, tổng 25.560 vị trí trong mỗi nguồn. Mỗi chi giờ có 426 lượt. Đổi tháng an riêng bên lasotuvi từ ngày 16 cho 1.464 lượt hoặc cả tháng nhuận cho 2.808 lượt, lần lượt 19.032 và 36.504 vị trí giữ nguyên. Hai chế độ giữ tháng gốc được kiểm riêng. Không gán cách chia tháng cho horoscope.
- Tiểu Hao và Đại Hao đều có 3.192 mức sáng chung và 1.920 mức chỉ ở horoscope. Lộc Tồn có 5.112 mức chỉ ở horoscope. Mười sao khác thiếu hai bên, 51.120 ô. Không suy diễn “bình” từ ô trống.
- [Kiểm chéo iztro](../evidence/r20/schools.log) theo chế độ normal, chỉ so 12 thành viên. Tách 08/02/1985 và 17/02/2007 vì khác năm âm giữa hai lịch, mỗi ngày có hai giới tính. Trùng 5.064/5.064 vị trí của 422 hàng cùng năm. Không nhập quy tắc lịch Trung Quốc vào hồ sơ Việt.

## Tri thức và HOLD

Trong 109 mục hiện có, thêm cách tìm theo vòng, thứ tự, biến thể Bác Sỹ và Hỉ Thần. Hiển thị riêng hai sao Quan, chiều an, mức thiếu. Thêm một cặp Lộc Tồn – Bác Sĩ và bảy cặp xung chiếu, gồm hai cặp với Phi Liêm. Tổng 32 đồng cung, 7 xung chiếu, 7 giáp, 3 tam hợp. Chỉ hiện ở đúng hai đầu trục khi hai sao thực sự đối nhau. Câu hỏi chiêm nghiệm tiếng Việt tự biên soạn. Chưa đủ căn cứ kết luận thành cách hay dự đoán. [Lỗi đầu](../evidence/r20/initial.log) do kiểm thử cũ mặc định nhóm còn lại là giáp cung. Đã phân nhánh kiểm xung chiếu bằng lá số cố định, [13/13 kiểm lại](../evidence/r20/wealth-pass.log).

[Đối chiếu mở rộng](../evidence/r20/expanded.log) trên cùng 5.112 lượt tháng gốc, không cộng chồng số liệu các đợt trước.

| HOLD | Quan sát |
|---|---|
| Hỏa Tinh và Linh Tinh | Mỗi sao khác 1.224 vị trí và 1.020 mức sáng. Ở Sửu, Tỵ, Dậu, iztro gần horoscope ở điểm khởi nhưng cách đi theo giờ khác tùy giới và sao. Không chọn trường phái theo đa số. |
| Khôi Việt | 1.680 lượt đổi chỗ, 480 lượt khác cặp cung ở Canh. Giữ [đính chính R19](../evidence/r19/held.log). |
| Xương Khúc, Thiên Phủ | Xương và Khúc mỗi sao lệch 1.704 mức sáng dù vị trí khớp. Thiên Phủ thiếu một phía 5.112 lượt, 1.222 vị trí đổi khi chuyển cả tháng nhuận. |
| Mệnh Thủy – Hỏa lục cục | Tái hiện 12/212 đầu vào R17. Trong tập lớn hơn có 164/5.112 ca, đều cùng cặp đó. lasotuvi cho sinh, horoscope cho khắc. Bảng 25 cặp có một lỗi đối ứng ở lasotuvi. Khi dùng cùng cặp đầu vào hiệu dụng cho hai hàm quan hệ, chuyển cả tháng làm xuất hiện 42 và mất 42 bất đồng, chia tháng là 22 và 22. Số tổng bằng nhau che khuất thay đổi từng ca. |

## SQLite cục bộ

[23/23 bài](../evidence/r20/index.log) và [ba lượt lặp 14 bài, benchmark](../evidence/r20/stress.log). Dùng dữ liệu thử hợp pháp. Giết tiến trình thực sau 1/17 trang bản trước A khi B đã sao chép xong. Bản dở giữ registry.pending, không mở hoặc kích hoạt được. Thử lại vào thư mục mới, kiểm 100 dòng B2 rồi 100 dòng A3 sau rollback, nguồn vẫn B2. Hai bản sao cùng số thế hệ chặn yêu cầu sai thư mục. Khi gặp lỗi, chỉ dọn tệp đã tạo còn khớp định danh, giữ tệp lạ và bản sao bên cạnh.

Dùng reader.version hoặc kết quả switchIndex làm yêu cầu đã ghim. Khi chủ động tìm lại ở thư mục khác, mở bằng openActive(folder, indexSource(b)), lấy reader.version mới. Phạm vi phụ thuộc đường dẫn thực và thông tin thư mục, có thể đổi khi di chuyển. Không dùng làm xác thực bảo mật. snapshotStatus chỉ báo dấu công bố. Kiểm nội dung bằng verifyAll. maxBytes tính tổng ba tệp SQLite, 8.192 + 69.632 + 69.632 = 147.456 byte. Thiếu một byte bị chặn trước bản thứ hai. reserveBytes kiểm dung lượng trống tại thời điểm đo. Chưa bảo đảm hạn ngạch vật lý khi có tiến trình khác ghi đồng thời, mất điện hoặc hệ tệp mạng.

## Tiến độ, tài nguyên và bước tiếp

- PASS kỹ thuật R20 trên nền R01–R19. [177/177 ứng dụng và Chromium](../evidence/r20/verification.log) ở 1440, 768, 360 px, PWA ngoại tuyến, IndexedDB, PNG/PDF, CSP và không gửi dữ liệu cá nhân trong các luồng thử. Ba múi giờ cùng băm. [27.394 ngày và 4 tài sản](../evidence/r20/references.log). Hai npm audit cục bộ kiểm theo lock. [9 tệp dựng lặp lại](../evidence/r20/dist.log), tổng 1.020.899 byte. Thử 8.640 khóa tổng hợp, chỉ mục 4.198.400 byte, dựng 4,71 giây, đọc và kiểm 2,75 giây, đỉnh 140.220 KiB. Không ngoại suy cho shard thật.
- FAIL đã sửa lỗi kiểm thử nêu trên. WAIT R21 kiểm vòng Thái Tuế, mất hoặc hỏng tệp sau khi công bố bản sao, kiểm trên điện thoại thật và môi trường RLS phù hợp. HOLD chuyên gia Việt, cách cục, lịch vùng và giờ sát ranh, giấy phép dữ liệu và ánh xạ chính xác Ouranic. Chưa đủ gate RC, chưa deploy hoặc nghiệm thu production.
- FREE ONLY, chi phí dịch vụ phát sinh 0. Hạn mức 2 CPU, RAM 8 GiB, ổ dùng chung trống khoảng 6,6 GB, số đo và mức dùng trong final.log. Chưa đo quota dịch vụ ngoài. 4/66 tài sản đã kiểm từ bộ lưu cục bộ gồm ba metadata và tệp lịch 2.488.070 dòng. 0/60 shard. Kho nén 38.577.854.830 byte vượt ổ trống. Chờ quyền theo từng trường, trích dẫn, attribution và tài nguyên sẵn có trước khi thử shard. [Chính sách dữ liệu](R04.md). Không kích hoạt cloud, Actions hoặc migration.

## Tái kiểm trong zivyra/

Dùng Node 24.22.3, hai đường dẫn VN và HR trỏ tới checkout sạch đã ghim ở trên. Dùng pipefail khi đối chiếu.

~~~bash
set -eo pipefail
python -B scripts/reference-minors.py "$VN" "$HR" --wealth | cmp tests/fixtures/wealth.json -
python -B scripts/audit-elements.py "$VN" "$HR" | cmp evidence/r20/expanded.log -
python scripts/audit-wealth.py | cmp evidence/r20/wealth.csv -
python scripts/audit-wealth.py --stars | cmp evidence/r20/stars.csv -
node scripts/audit-schools.mjs | cmp evidence/r20/schools.log -
bash scripts/local-qa.sh
sha256sum -c evidence/r20/dist.log
python -u scripts/pwa-qa.py
(cd infra && npm test && npm audit)
~~~
