# R19 · Sáu sát tinh, tra cứu tiếng Việt và bản sao SQLite

[Git đầu phiên](../evidence/r19/git-base.log) · [199 tệp R18](../evidence/r19/inventory.log) · [QA nền](../evidence/r19/baseline.log) · [Ma trận theo năm, giới tính, tháng và giờ](../evidence/r19/malefics.csv) · [Bảng độ sáng](../evidence/r19/grades.log)

## Kết quả chính

Hai nguồn đặt Địa Không, Địa Kiếp, Kình Dương và Đà La trùng nhau trong 5.112 lượt. Hỏa Tinh và Linh Tinh khác vị trí trong 1.224 lượt, tất cả đều thuộc các năm Sửu, Tỵ, Dậu. Thay riêng tháng an sao không làm dịch chuyển sáu sao này trong mẫu. Độ sáng của cùng một sao tại cùng một chi trùng nhau ở mọi ô đã quan sát. Giữ cả hai nguồn trong phần đối chiếu. Không đổi quy tắc an sao của lá số chính.

### Mẫu và phương pháp

- [Bộ xuất Python](../scripts/reference-minors.py) dùng 213 ngày dương khác nhau từ R18, đủ 60 tổ hợp can chi năm. Giữ nguyên các mốc tháng Chạp đã công bố. Với mỗi ngày, tính nam và nữ riêng, đủ 12 chi giờ từ 00 đến 22 giờ cách nhau hai giờ, UTC+7, giờ dân sự. Tổng 426 tổ hợp ngày và giới tính, 5.112 lượt ngày, giới tính và giờ. Trong đó 117 ngày nhuận, 96 ngày thường. Chưa đại diện cho mọi phút, địa phương hoặc giờ mặt trời.
- [lasotuvi](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/App.py#L231-L248) theo [MIT](lasotuvi-MIT.txt), [horoscope](https://github.com/littleduckcoding/horoscope/blob/16b26221bd385c970f6dc17b55841da202c69216/core/tuvi/stars/sao.py#L1094-L1179) theo [Apache 2.0](horoscope-Apache-2.0.txt). Kiểm SHA và checkout sạch. Cả hai dùng cùng ngày âm gốc đã đối chiếu. Tính thêm tháng kế riêng cho lasotuvi với ngày nhuận. Không gán chính sách chia tháng cho horoscope. Đặt lại trạng thái độ sáng để tránh kết quả từ lần tính trước.
- [Mẫu cố định](../tests/fixtures/malefics.json) theo thứ tự 53 Địa Không, 54 Địa Kiếp, 52 Kình Dương, 51 Đà La, 56 Hỏa Tinh, 55 Linh Tinh. Sáu ký tự đầu là chi từ 0 đến B theo cơ số 12 bắt đầu từ Tý. Sáu ký tự sau là Đắc hoặc Hãm. [Kiểm thử](../tests/malefics.test.mjs) kiểm chéo 28 lá số cũ. [Tái tạo](../evidence/r19/export.log) và [so từng byte](../evidence/r19/recheck.log). Không lấy kết quả của JavaScript đang thử làm đáp án. Mẫu mới 260.884 byte chỉ dùng trong QA.
- Kiểm bốn chính sách origin-month, prev-month, split và next-month, tổng 20.448 lượt JS trên cùng tập 5.112 đầu vào. Các hàng nhóm trong CSV có giao nhau. Chỉ cộng các nhóm cùng một chiều. [Script thống kê](../scripts/audit-malefics.py) chạy từ mẫu Python đã lưu, không cần tải thêm.

### So sánh tại tháng gốc

| Nhóm | Lượt | Số vị trí | Vị trí khác | Độ sáng khác |
|---|---:|---:|---:|---:|
| Dương nam | 1.188 | 7.128 | 0 | 0 |
| Dương nữ | 1.188 | 7.128 | 0 | 0 |
| Âm nam | 1.368 | 8.208 | 1.224 | 1.020 |
| Âm nữ | 1.368 | 8.208 | 1.224 | 1.020 |
| Tổng | 5.112 | 30.672 | 2.448 | 2.040 |

- Theo năm, Sửu có 456 lượt khác, Tỵ 408, Dậu 360. Mỗi lượt có hai sao khác vị trí. Trong chín chi năm còn lại, hai nguồn khớp cả sáu vị trí. Tổng 28.224 vị trí trùng và 28.632 mức sáng trùng. Có 408 vị trí khác cung nhưng vẫn cùng mức sáng. Các ô chưa quan sát của Kình, Đà được đánh dấu gạch ngang trong grades.log.
- [Cung khởi lasotuvi](https://github.com/doanguyen/lasotuvi/blob/ace8379a3ea033674e8a9096f5b98a9e2041eace/lasotuvi/AmDuong.py#L507-L531) cho Sửu, Tỵ, Dậu là Tuất với Hỏa và Mão với Linh. Horoscope lần lượt dùng Mão và Tuất. Hai nguồn cùng cho Hỏa đi thuận với dương nam, âm nữ, đi nghịch với âm nam, dương nữ. Linh đi ngược Hỏa. Ví dụ 08/02/1985, giờ Tý, nam, Hỏa tại Tuất Hãm hoặc Mão Đắc. Ở các giờ khác cần tính theo hướng từng sao. Chưa chọn trường phái.
- Ghép cặp hai giới tính cùng ngày, cùng giờ tạo 2.556 cặp mỗi nguồn. Đổi giới tính làm đổi 4.260/15.336 vị trí, đều là Hỏa và Linh, trừ giờ Tý và Ngọ. Cả hai nguồn ghi nhận 1.560 mức sáng đổi khi chuyển giới tính, phân bố theo sao khác nhau.
- Khi so hai nguồn trong tháng thường, có 1.008 vị trí khác. Trong tháng nhuận có 1.440. Giữ nguyên một nguồn và chỉ đổi tháng, split chuyển 1.464 lượt, next-month chuyển 2.808, không có vị trí hay mức sáng nào của sáu sao thay đổi. Kết quả của 14 phụ tinh R18 vẫn tách riêng.

## Đính chính và điều tra các HOLD

[Bảng đối chiếu bổ sung](../evidence/r19/held.log) · [Chương trình đọc dữ liệu cục bộ](../scripts/audit-held.mjs). Dùng hai thư viện đã khóa phiên bản chỉ để xem thêm quy ước. Không nhập kết quả vào hồ sơ Việt.

- **Đính chính R18 về Khôi Việt.** Trong 1.080 lượt khác vị trí cả hai sao, 840 lượt Đinh, Mậu, Nhâm là đảo chỗ. Riêng 240 lượt can Canh, lasotuvi đặt Khôi tại Mùi và Việt tại Sửu. Horoscope đặt lần lượt tại Ngọ và Dần. iztro 2.6.1 cho Sửu và Mùi, tạo phương án thứ ba. Tổng 2.160 vị trí khác vẫn đúng. Đã bổ sung phân loại trong giao diện và [hồi quy](../tests/minors.test.mjs), không sửa fixture cũ.
- **Xương Khúc.** Phân nhóm theo cung sao tọa thay vì giờ sinh. Xương khác ở Mão, Thìn, Dậu, Hợi. Khúc khác ở Tý, Mão, Thìn, Tỵ. Mỗi sao còn 860 chênh lệch. Bảng iztro bắt đầu từ Dần và có nhiều mức. Giữ nguyên mã, không tự quy về hai mức Đắc/Hãm.
- **Mệnh Thủy và Hỏa lục cục.** [Kiểm lại 25 cặp](../evidence/r19/references.log), giữ 12 ca HOLD. Bảng Thập thần của lunar-javascript 1.7.7 cho Nhâm, Quý gặp Bính, Đinh là Tài, chiều ngược lại là Quan hoặc Sát. Phù hợp hướng Thủy khắc Hỏa trong Bát tự. Bảng này xét can ngày, không đủ để quyết định quan hệ Mệnh – Cục trong Tử Vi Việt Nam. Cần tài liệu chuyên môn được duyệt hoặc xác nhận tác giả về ô bất đối xứng.

## Kho tri thức và ứng dụng

Giữ 109 mục, ba nhóm tam hợp. Thêm Địa Không – Địa Kiếp, Hỏa Tinh – Linh Tinh đồng cung và Kình Dương – Đà La giáp cung. Tổng 31 cặp đồng cung và bảy cặp giáp cung. Chỉ hiện khi các sao thực an khớp hình học, có thể tra cứu ngoại tuyến. Hai sao giáp phải nằm ở hai phía. Vị trí đến từ hồ sơ chính. Câu hỏi gợi suy ngẫm do ZIVYRA tự biên soạn, chờ thẩm định. HOLD nhận định thành cách, phá cách và cát hung.

Mở phần đối chiếu theo tuổi rồi chọn “Sáu sát tinh theo năm và giờ”. Bảng dùng lại cấu trúc đối chiếu, ghi can chi năm, âm dương, giới tính, chi giờ và hai kết quả. Khi chuyển tháng, giao diện phân biệt ảnh hưởng của tháng với khác biệt giữa hai nguồn. Không đưa các chênh lệch vào lời luận.

## SQLite cục bộ

[Triển khai](../src/offline-index.mjs) · [Kiểm thử](../tests/index.test.mjs) · [Vòng đầu và benchmark](../evidence/r19/stress.log) · [Ba vòng sau khi bổ sung ca lỗi](../evidence/r19/journal.log).

- Đọc các đoạn rollback journal đã đồng bộ, kiểm kích thước trang và sector, số trang ban đầu, biên bản ghi, số trang từng bản ghi và checksum thưa của SQLite. Dùng lại một bộ đệm một trang. SQLite tự phục hồi. Không sửa trực tiếp tệp hỏng trong ứng dụng.
- Ép tràn cache, ngắt tiến trình bằng SIGKILL, thu được journal 24 đoạn đồng bộ, 127.496 byte. Lần lượt thử cắt đoạn sau, phá checksum, số trang bằng 0, mất bản ghi, xóa chữ ký đầu đoạn nhưng vẫn có số bản ghi. Kiểm truy vấn, chuyển bản và sao lưu từ chối trước khi SQLite làm mất journal. Thử riêng trường hợp thiếu trang cuối của cơ sở dữ liệu. Chỉ phục hồi từ đúng cặp tệp nguyên vẹn đã lưu trong thử nghiệm, kiểm trùng từng byte trước ghi.
- Hàm snapshotIndex(root, version, { reserveBytes }) cần generation từ lần chuyển gần nhất và Node có sqlite.backup, phiên kiểm thử dùng Node 24.22.3. Sao lưu registry bằng SQLite, so cả định danh và thế hệ, sao lưu bản đang dùng cùng bản quay lui trong thư mục riêng. Xác minh từng dòng trước khi đổi tên registry.pending thành tên chính thức. Thử giữ B2 khi nguồn sang C3, đọc đủ 100 dòng B và 100 dòng A sau rollback riêng. Cũng thử sao lưu khi tiến trình khác đang chờ commit. SIGKILL có thể để lại thư mục tạm, thiếu registry chính thức nên không mở được. Thử lại tạo thư mục độc lập.
- Chỉ thử trên thư mục riêng, bản dữ liệu đã đóng bất biến, một kênh, chế độ DELETE với synchronous FULL. Checksum SQLite không bao phủ mọi byte. Không bảo đảm phát hiện mất toàn bộ đoạn, journal bị thay thế đồng bộ hoặc mất điện vật lý. Không dùng với WAL, không tự động ghi đè dữ liệu đang chạy bằng bản sao, không bảo đảm dung lượng nếu tiến trình khác cũng ghi. Không áp dụng cho dịch vụ thật.

## Chạy lại

Từ zivyra/, hai biến VN và HOROSCOPE trỏ vào checkout sạch tại hai SHA ghim trong bộ xuất. Nếu thiếu clone, có thể dùng mẫu sẵn có và chạy từ dòng thống kê.

```sh
set -eo pipefail
python -B scripts/reference-minors.py "$VN" "$HOROSCOPE" --malefics | cmp tests/fixtures/malefics.json -
python -B scripts/reference-minors.py "$VN" "$HOROSCOPE" | cmp tests/fixtures/minors.json -
python -B scripts/audit-elements.py "$VN" "$HOROSCOPE"
python scripts/audit-malefics.py | cmp evidence/r19/malefics.csv -
node scripts/audit-held.mjs | cmp evidence/r19/held.log -
node --test tests/malefics.test.mjs tests/minors.test.mjs tests/reading.test.mjs tests/index.test.mjs
bash scripts/local-qa.sh
timeout 150 python -u scripts/pwa-qa.py
```

## Tiến độ toàn dự án

| Phạm vi | Kết quả thực chạy | Điều kiện còn thiếu |
|---|---|---|
| R00–R02 | Giữ các mốc trong Git, R00 chưa tìm thấy hồ sơ riêng. Nền R18 154/154, Chromium và PWA trước khi sửa. [Hạ tầng local](../evidence/r19/infra.log) 2/2. | Bảo toàn lịch sử. |
| R03, R09–R19 | Lịch 27.394 ngày khớp Lich_HND. Sáu bộ mẫu cũ trùng từng byte. 14 chính tinh, 14 phụ tinh R18 và sáu sát tinh được kiểm riêng. | HOLD các sai khác trên, 212 ô Thiên Phủ thiếu, Tý, lịch sử vùng, ranh giờ mặt trời và thẩm định độc lập. |
| R04, R12–R19 | Kiểm lại SHA của 4/66 tài sản có sẵn, gồm chỉ mục lịch 2.488.070 dòng. Chưa tải shard nào trong 60 shard. SQLite kiểm trên dữ liệu tổng hợp. | HOLD quyền từng trường, trích dẫn có hạn chế, attribution, khóa Ouranic, tài nguyên và benchmark thật. Xem [R04](R04.md). |
| R05–R06 | [QA cuối trên bản tách riêng](../evidence/r19/verification.log) kiểm 165/165, ba múi giờ hệ thống, Chromium headless 1440/768/360 px, PWA nhiều thẻ, mạng, CSP, XSS, IndexedDB, PNG và PDF. | WAIT thử thiết bị vật lý. HOLD cách cục và lời luận chuyên môn. |
| R07–R08 | PGlite với Auth mô phỏng và adapter local. [Upstream](../evidence/r19/upstream.log) kiểm typecheck và chuỗi 27 lệnh tại 048daec203f9073a12246fadf579318942d650bf. | WAIT môi trường test RLS được duyệt. HOLD dịch vụ thật, phát hành và RC. |

- **PASS kỹ thuật** · Dùng bản tách riêng từ đúng tree R18 cho các thử nghiệm, giữ nguyên thư mục làm việc Git trong lúc kiểm upstream. [SHA 13 tệp triển khai](../evidence/r19/implementation.log), [log kiểm lại tại nhánh](../evidence/r19/final.log) và [SHA bản dựng](../evidence/r19/dist.log). Hai bộ npm audit theo lock. Không thay phụ thuộc, không đổi mô hình.
- **FAIL** · Không còn kiểm thử thất bại trong lượt cuối. Những lỗi cố ý trong QA SQLite và HTTP 503 được kiểm theo kết quả mong đợi. Những điểm khác biệt nghiệp vụ vẫn cần xử lý.
- **WAIT R20** · Dùng dữ liệu có sẵn để đối chiếu vòng Lộc Tồn và Bác Sĩ giữa hai nguồn sau khi kiểm định danh từng sao và quy tắc chiều an. Kiểm khả năng phân biệt sao Lộc Tồn và Bác Sĩ cùng vị trí, mở rộng gợi ý có nguồn. Thử phục hồi snapshot bị gián đoạn khi sao chép bản thứ hai, quản lý bản tạm trong hạn mức và tách biệt thế hệ của các thư mục. Tiếp tục thẩm định các HOLD độc lập, không đổi quy tắc khi chưa có căn cứ.
- **HOLD** · Chưa có xác nhận chuyên gia, chưa áp dụng migration thật, chưa triển khai hoặc công bố. Không dùng tỷ lệ khớp để suy ra tỷ lệ hoàn thành sản phẩm.

## Tài nguyên

- Node 24.22.3, hạn mức tương đương 2 CPU và 8 GiB RAM. Build 1.015.980 byte, tăng 2.500 byte so với R18. [Log trình duyệt](../evidence/r19/browser.log). Cuối final.log, ổ dùng chung còn 6.655.549.440 byte và bộ nhớ đang dùng 376.266.752 byte. Phụ thuộc ứng dụng và infra chiếm 20.872.338 và 27.382.631 byte. Hai lượt npm audit báo 0 lỗ hổng.
- Thử 8.640 khóa luân phiên trên mẫu tổng hợp. Chỉ mục 4.198.400 byte, tạo khoảng 3,91 giây, mở lại khoảng 106 ms, đọc và kiểm khoảng 2,15 giây, RSS đỉnh 134.424 KiB. Bài 24 dòng lớn có RSS đỉnh 186.356 KiB. Đây là số đo cục bộ khi dùng chung CPU. Chưa suy ra tốc độ kho thật.
- Dataset nén 38.577.854.830 byte vượt ổ trống, cần thêm chỗ cho chỉ mục, journal và bản quay lui. Phương án miễn phí chỉ xét ổ có sẵn sau khi duyệt quyền, làm từng shard có kiểm soát. Không tải kho lớn. Chi phí phiên 0 USD, không bật tự động hóa. Chưa đo hạn mức dịch vụ ngoài. Xem [checkpoint](../CHECKPOINT.md) và [prompt R20](../SESSION-RECOVERY.md).
