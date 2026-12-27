# R18 · Phụ tinh, giáp cung và phục hồi SQLite

[Kiểm kê 181 tệp ở R17](../evidence/r18/inventory.log) · [QA trước khi sửa](../evidence/r18/baseline.log) · [Đối chiếu nguồn cũ](../evidence/r18/references.log) · [Bảng số liệu theo can và giờ](../evidence/r18/minors.csv)

## Phương pháp và phạm vi

[Script xuất mẫu](../scripts/reference-minors.py) chỉ đọc các đầu vào trong majors.json R17. Bỏ cột chi giờ trước khi quét lại tất cả 12 chi nên 212 mẫu trở thành 211 tổ hợp ngày và giới tính duy nhất. Bổ sung ngày 19/01, 02/02/2026, 08/01 và 22/01/2027 từ published.mjs với giới tính giả định để có cả tháng Chạp. 215 tổ hợp trên 213 ngày, trong đó 119 tổ hợp nhuận. Đủ 10 can, 12 số tháng và 12 chi giờ. Giờ dân sự 00, 02, …, 22 tại UTC+7, không bật giờ mặt trời. Đây là kiểm tra chi giờ. Không suy ra kết quả cho mọi phút hoặc vùng lịch sử.

- Python [lasotuvi](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/App.py) theo [MIT](lasotuvi-MIT.txt) nhận tháng âm gốc. Nếu là tháng nhuận, thêm một lần tính với tháng kế, giữ ngày và giờ. Xóa trạng thái độ sáng cũ sau từng bàn.
- Python [horoscope](https://github.com/littleduckcoding/horoscope/blob/16b26221bd385c970f6dc17b55841da202c69216/core/tuvi/stars/sao.py) theo [Apache-2.0](horoscope-Apache-2.0.txt) nhận ngày giờ dương. Xác minh cùng ba thành phần ngày âm trước khi đối chiếu, giữ tháng gốc. Không kết luận cờ nhuận của nguồn này. Trong CungSo của nguồn, TI ứng với Tý, TY ứng với Tỵ.
- [Mẫu mới](../tests/fixtures/minors.json) tách khỏi web. Mỗi chuỗi ghi 14 vị trí theo thứ tự ids, biểu diễn 0–9, A và B từ Tý đến Hợi, sau đó hai mức sáng của Xương và Khúc. Không suy diễn mức sáng của 12 sao còn lại. Không dùng kết quả engine JS làm đáp án. Kiểm tra chéo 28 mẫu vn.json cũ. [Chương trình thống kê](../scripts/audit-minors.py) chỉ dùng kết quả Python, có thể chạy tại repo không cần hai clone. Các hàng theo can và theo giờ phân nhóm cùng dữ liệu, không cộng hai lần.

## Kết quả đối chiếu

2.580 lượt ngày, giới tính và chi giờ × bốn chính sách là 10.320 lượt JS. Không coi đó là 10.320 lá số độc lập. Bảng thứ nhất trong phần “14 phụ tinh theo giờ, tháng và năm” giữ tháng gốc của cả hai nguồn. Nếu đổi tháng, bảng thứ hai chỉ so hai kết quả của lasotuvi.

| Phép so | Kết quả |
|---|---|
| Vị trí 14 sao cùng tháng gốc | 33.960/36.120 trùng. 2.160 khác biệt tập trung ở Khôi và Việt, mỗi sao 1.080. 12 sao còn lại đều khớp. |
| Khôi và Việt | Đinh 396, Mậu 204, Canh 240, Nhâm 240 lượt khác cả hai sao. Bảng [timThienKhoi](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/AmDuong.py#L535) và SaoThienKhoi, SaoThienViet đặt hai sao đảo vị trí ở các can này. |
| Độ sáng | 3.440/5.160 trùng, 860 khác ở mỗi sao. Xương khác ở giờ Sửu, Ngọ, Mùi, Hợi. Khúc khác ở giờ Tý, Sửu, Thân, Hợi. Ở giờ Sửu và Hợi có hai sao khác độ sáng cùng lúc. |
| Gốc và prev-month | Cùng số tháng, khác cờ nhuận khi tháng lặp. Không thay đổi các vị trí được kiểm. |
| Chia sau rằm | 62 tổ hợp × 12 giờ chuyển tháng. 2.976 vị trí thay đổi, đúng bốn sao Tả Phù, Hữu Bật, Tam Thai và Bát Tọa trong mỗi lượt chuyển. |
| Chuyển cả tháng nhuận | 119 tổ hợp × 12 giờ chuyển tháng, 5.712 vị trí đổi ở cùng bốn sao. Xương và Khúc giữ vị trí và độ sáng khi chỉ đổi tháng. |

Các khác biệt được hiển thị riêng, không thay thế sao trên bàn số hoặc đưa dữ liệu đối chiếu vào lời luận. Ví dụ 17/02/2007 lúc 12 giờ, nam, hai nguồn cùng đặt Văn Xương ở Thìn nhưng độ sáng là Hãm hoặc Đắc. Với 15/06/2012 lúc 08 giờ, nam, chọn chia tháng để xem bốn sao đổi cung riêng với sai khác Khôi, Việt.

## Điều tra Mệnh Thủy và Hỏa lục cục

[Ma trận và hai kiểm thử ngũ hành của horoscope](../evidence/r18/elements.log) · [Cách đo](../scripts/audit-elements.py). Dùng 212 mẫu của R17, không dùng số lượng đã nhân 12 giờ. Tách hướng quan hệ, giữ cùng thứ tự Mệnh rồi Cục. Cả 25 cặp đều có ca. Đảo hai hành phải đảo vai trò sinh, được sinh hoặc khắc, bị khắc. Với 10 cặp khác hành không xét thứ tự, chỉ một cặp vi phạm ở lasotuvi, không cặp nào ở horoscope.

- [Ma trận lasotuvi](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/AmDuong.py#L350-L358) trả Thủy sinh Hỏa ở 12 ca, nhưng chiều ngược lại trả Hỏa bị Thủy khắc ở 7 ca. Vấn đề nằm tại quan hệ sinh khắc, không phải đổi Cục hay dịch nhãn.
- [Kiểm thử horoscope](https://github.com/littleduckcoding/horoscope/blob/16b26221bd385c970f6dc17b55841da202c69216/tests/test_nguhanh.py) bác bỏ tương sinh và xác nhận tương khắc. Đây là bằng chứng nội bộ của cùng nguồn. [Một giao diện khác lưu cục bộ](https://github.com/NguyenNhatTien333/lasotuvi/blob/f18e90ed9330856bf76babd6c367f189f4986a28/src/components/InfoPanel.tsx#L53-L76) cũng gợi hướng tương khắc nhưng dùng nhánh mặc định chung cho quan hệ đảo và chưa thấy giấy phép rõ ràng. Chỉ đọc để đánh giá, không nhập mã hoặc lời luận.
- **HOLD 12 ca**. Bằng chứng kỹ thuật nghiêng về lỗi ô ma trận lasotuvi. Chưa có xác nhận tác giả hoặc tài liệu nghiệp vụ đã thẩm định để sửa quy tắc. Bảo toàn cảnh báo, hai kết quả và toàn bộ fixture cũ. Không tự điền độ sáng Thiên Phủ.

## Kho tri thức

Giữ 109 mục sao và dấu hóa, 29 cặp đồng cung, ba nhóm tam hợp. Thêm sáu cặp giáp cung gồm Tả Hữu, Xương Khúc, Khôi Việt, Long Phượng, Thai Tọa và Quang Quý. Để hiện gợi ý, hai sao phải ở hai cung kề khác phía của cung đang xét, kể cả khi đi qua Tý. Chỉ dùng sao thực an trong lá số chính. Mở "Vị trí các sao trong tổ hợp" để biết từng chi hoặc tra nhóm "Giáp cung" ngoại tuyến không cần hồ sơ.

Kiểm điều kiện hiện và ẩn ở đủ 12 cung trên các mẫu gốc và tháng kế. Nguồn Python xác nhận vị trí. Câu hỏi chiêm nghiệm do ZIVYRA tự biên soạn, chờ duyệt. Không tuyên bố thành cách, phá cách, cát hung hoặc kết quả chắc chắn. HOLD kết luận cách cục cho đến khi có nguồn hợp lệ.

## Chuyển bản SQLite và journal

- Công cụ Node cục bộ dùng registry riêng từng shard và chính sách. R17 chỉ so định danh nguồn. R18 thêm số thế hệ tăng cả khi rollback. Trong giao dịch BEGIN IMMEDIATE, kiểm đồng thời định danh và thế hệ rồi mới ghi. A1 → B2 → A3 từ chối yêu cầu chuyển, rollback hoặc mở có ghim A1. Phiên đọc A1 đã mở vẫn đọc đủ 100 dòng. C4 chỉ được kích hoạt từ A3.
- **Thay đổi API ghi**. Dùng kết quả trả về của switchIndex làm nguồn tiếp theo, không dùng lại mô tả tệp thiếu generation. Sau khi khởi động lại, openActive với đúng mô tả nguồn cung cấp generation. Giữ cùng số thế hệ khi thử lại, không tự làm mới một yêu cầu lỗi thời. Tệp registry R17 ba cột được đọc ở thế hệ 0 và nâng schema bên trong giao dịch chuyển thành công. Chặn thế hệ sai, tràn số và schema mới chưa hỗ trợ. Tệp frame không đổi.
- [Thử lặp](../evidence/r18/stress.log) gồm hai tiến trình tranh ghi, SIGKILL, quay lui, schema cũ và journal. Buộc SQLite đẩy trang chưa commit ra đĩa với cache nhỏ rồi ngắt tiến trình. Bản journal cắt còn 28 byte bị từ chối trước khi mở registry. Thử phục hồi bằng cách đặt lại chính bản sao journal nguyên vẹn của giao dịch thử. SQLite hoàn tác và tệp registry khớp từng byte trước gián đoạn. Không tự tái tạo journal hỏng.
- Chỉ áp dụng cho thư mục riêng, bản hoàn tất bất biến, SQLite rollback journal mặc định DELETE. Kiểm tra đầu đoạn journal đầu tiên không phát hiện mọi hư hỏng. Không cam kết phục hồi khi mất journal, mất điện vật lý hoặc phục hồi đồng thời toàn bộ registry về bản sao cũ. Không có migration dịch vụ thật.

## Chạy lại

Từ zivyra, VN và HOROSCOPE là đường dẫn checkout sạch đúng SHA ghim trong script.

```sh
set -eo pipefail
python -B scripts/reference-minors.py "$VN" "$HOROSCOPE" | cmp tests/fixtures/minors.json -
python scripts/audit-minors.py | cmp evidence/r18/minors.csv -
python -B scripts/audit-elements.py "$VN" "$HOROSCOPE"
node --test tests/minors.test.mjs tests/reading.test.mjs tests/index.test.mjs
bash scripts/local-qa.sh
timeout 115 python -u scripts/pwa-qa.py
```

## Tiến độ toàn dự án và bằng chứng

| Phạm vi | Trạng thái kiểm tra tại máy | Việc còn lại |
|---|---|---|
| R00–R02 | R00 chưa có hồ sơ trong clone. R01 và R02 giữ nguyên. Khởi đầu đúng HEAD 1dd27d97772912648cd44eac0f50bf84df259683, tree bfefd630cbc1735d05cc78ea233bfe92bf3660b3, parent 521a6459bc16ebf60d8561725e6b192b9876cb1c. [R17 chạy lại](../evidence/r18/baseline.log) đạt 136/136, SQL và adapter 2/2. | Bảo toàn lịch sử. |
| Lịch và lõi R03, R09–R18 | [Tái tạo mẫu](../evidence/r18/references.log) khớp năm tệp R09–R17 và 27.394 ngày so với Lich_HND. [R18](../evidence/r18/recheck.log) tái tạo trùng từng byte mẫu phụ tinh và CSV. Ba múi giờ hệ thống cùng kết quả. | HOLD quy tắc giờ Tý, sát ranh giờ mặt trời, vùng lịch sử, trường phái, các khác biệt và dữ liệu thiếu đã nêu. |
| Kho dữ liệu R04, R12–R18 | 4/66 tài sản đã đối chiếu SHA trên bản có sẵn, gồm ba tệp mô tả và 2.488.070 dòng chỉ mục lịch. 0/60 shard. SQLite thử sáu tình huống mỗi vòng, ba vòng đều qua. | HOLD quyền theo trường, trích dẫn, attribution, ánh xạ khóa Ouranic và benchmark shard thật. Xem [R04](R04.md). |
| R05–R06 | 109 mục, 29 cặp đồng cung, ba nhóm tam hợp và sáu cặp giáp cung. Tra được khi ngoại tuyến. Chromium headless 1440, 768, 360 px kiểm chứng PNG, PDF, CSP, XSS, IndexedDB, mạng, sửa dữ liệu và PWA nhiều thẻ. | WAIT thử cài trên thiết bị vật lý. HOLD thẩm định các gợi ý và cách cục. |
| R07–R08 | PGlite với Auth mô phỏng và adapter local. [Typecheck và 27 lệnh upstream](../evidence/r18/upstream.log) tại 048daec203f9073a12246fadf579318942d650bf trong clone riêng. | WAIT kiểm quyền trong môi trường thích hợp có phê duyệt. HOLD hạ tầng thật, RC và phát hành. |

- **PASS** · [Kiểm sơ bộ 153/153](../evidence/r18/verification.log) và [PWA](../evidence/r18/pwa.log) trên bản tách riêng. Sau khi thêm kiểm tra generation, [kiểm lại 154/154](../evidence/r18/recheck.log) và [QA cuối tại repo](../evidence/r18/final.log). [9 SHA-256](../evidence/r18/dist.log) trùng giữa các lần build và bản thử web. npm audit cả hai lock không báo lỗ hổng tại thời điểm chạy.
- **FAIL** · Không còn kiểm thử thất bại trong các lượt cuối. Các lỗi ép tạo để kiểm tra phục hồi có điều kiện mong đợi riêng. Kết quả khác nhau giữa hai nguồn vẫn là vấn đề nghiệp vụ cần giải quyết.
- **WAIT R19** · So Địa Không, Địa Kiếp, Kình Dương, Đà La, Hỏa Tinh, Linh Tinh theo giới tính, âm dương năm và giờ sau khi xác nhận định danh từng nguồn. Thử SQLite với journal nhiều đoạn, thiếu trang và bản sao nhất quán. Tiếp tục tra cứu tổ hợp khi có nguồn phù hợp.
- **HOLD** · Giữ toàn bộ giới hạn ở các mốc trước. Không thay kết luận của chuyên gia bằng thống kê khớp. Chưa có nghiệm thu sản phẩm, chưa chạy migration thật, chưa deploy.

## Tài nguyên

- Node 24.22.3. Bản dựng 1.013.480 byte, tăng 3.765 byte so với R17. Hai thư mục phụ thuộc lần lượt 20.872.338 và 27.382.631 byte. Mẫu 14 sao chỉ nằm trong tests. Dung lượng trống tại lần đo trong recheck.log là 6.691.659.776 byte trên ổ dùng chung. Cuối final.log, máy có hạn mức tương đương 2 CPU, bộ nhớ dùng 356.265.984 trên 8.589.934.592 byte tại thời điểm đo.
- Bộ đo tổng hợp 8.640 khóa có chỉ mục 4.198.400 byte, thời gian tạo khoảng 6,29 giây, mở lại 74 ms, đọc và kiểm toàn bộ 2,21 giây, RSS đỉnh 139.708 KiB. Bài 24 dòng lớn có RSS đỉnh 209.816 KiB. Không ngoại suy thành tốc độ truy vấn dữ liệu thật.
- FREE ONLY, chi phí phát sinh 0 USD. Kho nén công bố 38.577.854.830 byte vượt chỗ trống hiện có, chưa kể chỉ mục, nhật ký và bản quay lui. Chỉ cân nhắc máy và dung lượng sẵn có sau khi xác minh quyền. Không tải shard mới, không bật dịch vụ trả phí hay tự động hóa. Chưa đo hạn mức tài khoản ngoài môi trường. Xem [checkpoint](../CHECKPOINT.md) và [prompt R19](../SESSION-RECOVERY.md) để tiếp tục.
