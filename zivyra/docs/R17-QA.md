# R17 · Chính tinh, Mệnh – Cục, tổ hợp và chỉ mục đồng thời

[Kiểm kê 166 tệp tại R16](../evidence/r17/inventory.log) · [QA trước thay đổi](../evidence/r17/baseline.log) · [Tái tạo mẫu và kiểm tài sản lưu sẵn](../evidence/r17/references.log) · [Ma trận chi tiết](../evidence/r17/majors.csv)

## So hai nguồn khi giữ nguyên tháng

Chỉ lấy ngày, giờ chi và giới tính của 100 ca trong horoscope.json và 112 ca trong leaps.json. Không đổi bốn tệp JSON cũ. [Bộ xuất độc lập](../scripts/reference-majors.py) chạy hai checkout Python trên đĩa đã kiểm SHA và trạng thái sạch. Không nhập engine JS. Đối chiếu ngày tháng năm âm theo UTC+7, lấy 14 vị trí, độ sáng, hành bản mệnh, Cục và sinh khắc. Kết quả được đóng băng trong [majors.json](../tests/fixtures/majors.json). Có kiểm tra chéo dữ liệu đã có ở vn.json và horoscope.json.

- [doanguyen/lasotuvi](https://github.com/doanguyen/lasotuvi/tree/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi) theo [MIT](lasotuvi-MIT.txt). Dùng lapDiaBan và các trường theo năm và cung Mệnh của lapThienBan. Không lấy ngày hệ thống, tên hay can chi ngày của tháng giả định. Xóa trạng thái độ sáng trên đối tượng sao sau từng phép chiếu.
- [littleduckcoding/horoscope](https://github.com/littleduckcoding/horoscope/tree/16b26221bd385c970f6dc17b55841da202c69216/core/tuvi) theo [Apache-2.0](horoscope-Apache-2.0.txt). Dùng sao.py và TuViUtil. Lấy hành từ cuối tên nạp âm. Chưa so toàn bộ tên nạp âm. Chuẩn hóa chính tả Thủy, Hỏa, hòa, chữ hoa trong tên Cục và các cách gọi Bản Mệnh, Mệnh. Giữ nguyên hướng sinh hoặc khắc.
- Khi dùng tháng gốc, hai nguồn trùng 2.968/2.968 vị trí, 2.756/2.756 mức sáng cùng có dữ liệu, 212/212 hành bản mệnh và Cục. **212 ô Thiên Phủ thiếu mức sáng bên lasotuvi** được hiển thị “Chưa có”, không lấy bên kia điền vào. Mỗi sao có mặt đủ 12 địa chi trong tập gốc. Hai bản chuyển thể JS có dùng chung phép an chính tinh nên chỉ lấy Python làm đáp án.

| Can | Ca | Vị trí trùng | Độ sáng trùng có dữ liệu | Khác sinh khắc cùng tháng | Đổi Cục do tháng | Đổi vị trí chính tinh do tháng |
|---|---:|---:|---:|---:|---:|---:|
| Giáp | 20 | 280 | 260 | 5 | 2/4 | 2/4 |
| Ất | 25 | 350 | 325 | 1 | 0/1 | 0/1 |
| Bính | 20 | 280 | 260 | 0 | 4/8 | 4/8 |
| Đinh | 33 | 462 | 429 | 1 | 4/8 | 3/6 |
| Mậu | 17 | 238 | 221 | 0 | 0/0 | 0/0 |
| Kỷ | 20 | 280 | 260 | 0 | 4/8 | 4/8 |
| Canh | 20 | 280 | 260 | 0 | 3/5 | 2/4 |
| Tân | 16 | 224 | 208 | 0 | 2/4 | 2/4 |
| Nhâm | 20 | 280 | 260 | 4 | 7/13 | 6/11 |
| Quý | 21 | 294 | 273 | 1 | 4/8 | 3/7 |
| Tổng | 212 | 2968 | 2756 | 12 | 30/59 | 26/53 |

Hai cột cuối đếm lá số thay đổi trong cùng lasotuvi. Số trước dấu / dùng split, sau dấu / dùng next-month. [Script tổng hợp](../scripts/audit-majors.py) đọc kết quả hai nguồn Python, tách ca đổi cung, từng vị trí sao, từng mức sáng và trường thiếu.

**HOLD sinh khắc.** Có đủ 25 cặp hành Mệnh và Cục. 12 ca Mệnh Thủy, Hỏa lục cục thuộc các can Giáp, Ất, Đinh, Nhâm và Quý. [AmDuong.py](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/AmDuong.py#L341-L358) tại hàng 3 cột 4 trả +1. [ThienBan.py](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/ThienBan.py#L68-L80) diễn đạt là “Bản Mệnh sinh Cục”. horoscope trả “Mệnh khắc Cục”. Đã tái hiện riêng trong mục đối chiếu, hiển thị cảnh báo và giữ ngoài luận giải. Chưa xác định đây là lỗi bảng hay chủ ý của tác giả. Không tự sửa nguồn. Ca kiểm tra UI ngày 21/05/2012 lúc 00 giờ, nam, UTC+7.

## Tháng nhuận

Có 120 đầu vào nhuận. Với từng ca đó, Python lasotuvi tính thêm một bàn số giữ ngày và giờ nhưng đưa tháng kế vào. Dùng cùng 212 đầu vào để kiểm cả bốn chính sách, tổng 848 lượt. Giữ tháng gốc và bỏ riêng cờ nhuận không làm đổi vị trí. Với split, 63 ca chuyển tháng, 30 đổi Cục, 26 đổi vị trí chính tinh, 364 vị trí và 264 độ sáng thay đổi. Với next-month, 120 ca chuyển tháng, 59 đổi Cục, 53 đổi vị trí chính tinh, 742 vị trí và 556 mức sáng thay đổi. Không cộng hai nhóm. Có trường hợp Cục thay đổi nhưng vị trí chính tinh vẫn giữ nguyên.

Mở phần đối chiếu theo tuổi, chọn “14 chính tinh và Mệnh – Cục”. Bảng đầu giữ tháng gốc. Bảng thứ hai chỉ xuất hiện nếu tháng an sao thay đổi. Ví dụ 15/06/2012 lúc 08 giờ, nam, split chuyển tháng 4 sang tháng 5, Mộc tam cục sang Kim tứ cục và cả 14 sao đổi cung.

## Tri thức và giới hạn cách cục

- 109 mục sao và dấu hóa giữ nguyên. 22 cặp mới cộng với hai cặp chính tinh cũ bao phủ 24 cặp chính tinh đồng cung quan sát được trong vn.json. Cùng năm cặp phụ tinh đã có là 29 cặp. Bộ thử dùng đủ 28 lá số, kiểm cả điều kiện xuất hiện và không xuất hiện ở từng cung.
- Ba nhóm tam hợp kiểm sự hiện diện của tất cả sao trong cung đang xem và hai cung cách bốn chi. Sát Phá Tham đạt 84 lượt cung, Thiên Cơ – Thái Âm – Thiên Đồng – Thiên Lương 39, Tử Vi – Thiên Phủ – Vũ Khúc – Thiên Tướng 45. Một nhóm có thể hiện ở ba cung trong cùng tam hợp. Loại sao mượn và đối cung. Có thể mở chi tiết xem từng sao ở chi nào, hoặc tra cứu theo tên không cần nhập ngày sinh.
- Vị trí có nguồn Python. Gợi ý phản tư do ZIVYRA tự biên soạn, không trích luận giải upstream hoặc dùng AI. Chưa có nguồn Việt thẩm định đủ điều kiện thành cách, phá cách, sát tinh, Tuần và Triệt. Chỉ mô tả tổ hợp, không chốt cách cục hoặc dự đoán.

## SQLite cục bộ

[Thử cạnh tranh và benchmark](../evidence/r17/stress.log). Hai tiến trình Node thật dùng cùng thư mục riêng chứa ba bản A, B, C, mỗi bản 100 dòng tổng hợp. Tiến trình thứ nhất giữ giao dịch A sang B trước COMMIT. Tiến trình thứ hai thử A sang C, xác minh SQLITE_BUSY rồi mới cho phép tiến trình đầu tiếp tục hoặc bị SIGKILL. Sau đó thử lại với cùng nguồn A. Cách đồng bộ này kiểm soát thứ tự và không dựa vào tốc độ máy.

- Nếu B đã commit, lần thử lại bị từ chối do A đã cũ. Nếu tiến trình đầu chết trước commit, A còn hiệu lực và C có thể được kích hoạt. Cả hai nhánh kiểm phiên đọc A cũ đủ 100 dòng, từ chối bản không hoạt động và rollback đúng về A.
- Bổ sung reserveBytes khi đổi bản và rollback, đo ổ dùng chung trước khi đổi và trước COMMIT. Nếu không đủ, bản hiện hành được giữ nguyên. Chặn tùy chọn rollback sai kiểu. Tệp thử không kết nối web. Chưa mô phỏng mất điện vật lý hoặc dung lượng journal tăng sau lần kiểm cuối. Bản đã hoàn tất phải bất biến trong thư mục riêng. Điều kiện chuyển dựa vào định danh phiên bản, chưa có số thứ tự để phân biệt A ban đầu với A sau vòng A → B → A.

## Tái kiểm tra

Từ zivyra, VN và HOROSCOPE là đường dẫn hai checkout Git sạch đã nêu. Chỉ dùng dữ liệu kiểm thử.

```sh
set -eo pipefail
python -B scripts/reference-majors.py "$VN" "$HOROSCOPE" | cmp tests/fixtures/majors.json -
python scripts/audit-majors.py | cmp evidence/r17/majors.csv -
node --test tests/stems.test.mjs tests/reading.test.mjs tests/index.test.mjs
bash scripts/local-qa.sh
timeout 115 python -u scripts/pwa-qa.py
```

## Tiến độ toàn dự án và kết quả thực chạy

| Phạm vi | Tình trạng |
|---|---|
| R00–R02 | Giữ lịch sử có trong clone. R00 chưa có hồ sơ riêng. Đúng nhánh dev và SHA bàn giao R16. Trước sửa, 129/129 ứng dụng, Chromium ba kích thước, PWA, 9 SHA khớp, 2/2 infra, hai audit 0. |
| R03, R09, R11, R13, R16–R17 | PASS kỹ thuật trong phạm vi mẫu. Tái tạo 4 fixture cũ, so lịch HND 27.394 ngày UTC+7 và tái tạo fixture mới. HOLD trường phái, lịch sử vùng, ranh giờ thật, Mệnh chủ, Thân chủ, Thai/Dưỡng và chuyên gia. |
| R04, R12, R15–R17 | PASS chỉ mục tổng hợp và hai nhánh cạnh tranh lặp thêm ba lần. 4/66 tệp thật từ bộ nhớ sẵn có, 2.488.070 dòng lịch, 0/60 shard. HOLD [quyền từng trường và trích dẫn](R04.md), ánh xạ khóa thật và ngân sách đĩa. |
| R05, R06, R10, R14–R17 | Tra cứu không cần hồ sơ. 12 chủ đề, 109 mục, 29 cặp, 3 nhóm tam hợp. Chờ nguồn duyệt cách cục. PASS Chromium 1440/768/360, XSS, CSP, offline, IndexedDB, tải PNG/PDF và [PWA](../evidence/r17/pwa.log). WAIT thiết bị thật. |
| R07–R08 | Chỉ thử PGlite và adapter với Auth mô phỏng. [Upstream gốc](../evidence/r17/upstream.log) 048daec đạt typecheck và 27/27 lệnh trong clone riêng. Chưa chạy migration thật, chưa RC hay deploy. |

[QA đầy đủ](../evidence/r17/verification.log) trên bản làm việc tách từ Git R16 có các thay đổi R17. [Kiểm lại trong repo](../evidence/r17/recheck.log) so từng tệp triển khai, bộ mẫu, CSV, 136/136 kiểm thử và build hai lần. [9 SHA](../evidence/r17/dist.log) trùng bản chạy Chromium. Ba múi giờ hệ thống cùng digest. Không có FAIL tồn đọng ở các lượt cuối. Không cộng hai lần chạy thành số test riêng.

- Build 1.009.715 byte, tăng 7.704 byte so với R16. Mẫu mới 96.954 byte chỉ trong tests. Benchmark 8.640 khóa mô phỏng xoay vòng 100 mẫu, SQLite 4.198.400 byte, mở lại 171 ms, đọc và so toàn bộ 2.783 ms, RSS đỉnh 136.116 KiB. Mẫu 24 dòng lặp đạt 168.940 KiB. Có tiến trình khác cùng chạy, không dự báo dung lượng shard thật.
- Khi kiểm repo, ổ dùng chung còn 6.722.686.976 byte. Kho nén 38.577.854.830 byte vượt dung lượng trước cả chi phí tạo chỉ mục. Không tải thêm, chi phí phát sinh 0. Phương án miễn phí cần máy và ổ sẵn có đủ chỗ, quyền sử dụng và quyết định Owner trước khi thử một shard thật. Không có số liệu hạn mức tài khoản.
- R18 tiếp tục đối chiếu phụ tinh có định danh rõ ở cả hai nguồn. Ưu tiên Tả Phù, Hữu Bật, Văn Xương và Văn Khúc. Thử từ chối yêu cầu chuyển chỉ mục cũ sau vòng A → B → A. Xem [prompt khôi phục](../SESSION-RECOVERY.md).
