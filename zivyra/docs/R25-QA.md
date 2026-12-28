# ZIVYRA · Kiểm thử R25 và tài nguyên

**Bản phát triển trên GitHub, chưa phát hành.** Bản Pages được duyệt gần nhất là [R24](https://zivyra.pages.dev/). R25 giữ cấu hình Free, tắt tự động hóa. Phiên này chỉ thử ứng dụng cục bộ và đẩy nhánh phát triển. Không triển khai Pages, thay đổi dịch vụ, mở PR, sửa main hay chạy migration thật.

[Nhật ký đầu phiên](../evidence/r25/base.log) · [Kiểm thử](../evidence/r25/verification.log) · [Giao diện](../evidence/r25/ui.log) · [SHA-256 bản dựng](../evidence/r25/dist.log) · [Tệp đã sửa](../CHECKPOINT.md)

## Dung lượng ở đâu?

Con số gần 6 GB là **phần còn trống trên ổ của môi trường Codex Cloud chứa /workspace**. Đây không phải dung lượng còn thiếu, ổ máy cá nhân, hạn mức GitHub hay dung lượng Cloudflare. 1 GB trong báo cáo này bằng 1.000.000.000 byte. Các phép đo dùng số khối còn khả dụng cho tài khoản hiện tại.

| Tại thời điểm đo | Dung lượng |
| --- | ---: |
| Tổng ổ | 8,42 GB |
| Trống lúc vào phiên | 5,96 GB |
| Bản nén đầy đủ, 66 tệp | 38,58 GB |
| Cần thêm lúc vào phiên, chỉ để chứa bản nén | 32,62 GB |
| Trống khi chạy lại công cụ lúc QA | 5,90 GB |
| Cần thêm ở lần đo QA | 32,67 GB |
| Tệp nén lớn nhất | 655,09 MB |
| Một phần dữ liệu sau giải nén, nhỏ nhất đến lớn nhất | 39,26–39,50 GB |
| Toàn bộ dữ liệu thô theo MANIFEST | 2,362 TB |

[Phép đo lúc QA](../evidence/r25/storage.log) tách các kịch bản. Chưa cộng chỉ mục, tệp tạm, bản sao và dự phòng. Lệnh `node scripts/storage-qa.mjs /workspace` không tải dữ liệu. Có thể truyền thêm đường dẫn đến MANIFEST.json đã lưu để tính kích thước thô. Công cụ từ chối tệp sai mã băm.

**GitHub** đang lưu mã, danh mục, mã kiểm tra và bằng chứng. Kho gốc đã có [final-edition trên Releases](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition). [Git thường](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github) chặn tệp trên 100 MiB. [LFS Free](https://docs.github.com/en/billing/concepts/product-billing/git-lfs) có 10 GiB lưu trữ và 10 GiB băng thông. [Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) cho phép từng tệp dưới 2 GiB. Lưu ở đó vẫn cần nơi xử lý khi truy vấn. Giữ liên kết nguồn, không nhân bản bộ dữ liệu. Nếu có quyền và được duyệt, bước thử phù hợp là xử lý luồng với giới hạn bộ nhớ, đĩa, chi phí và kiểm toàn vẹn trước khi công bố chỉ mục. Chưa xác nhận khả năng phục vụ thật.

## Vòng Tràng Sinh

Hai bản [lasotuvi](https://github.com/doanguyen/lasotuvi/tree/ace8379a3ea033674e8a9096f5b98a9e2041eace) (MIT) và [horoscope](https://github.com/littleduckcoding/horoscope/tree/16b26221bd385c970f6dc17b55841da202c69216) (Apache-2.0) chạy **tách khỏi JS**. Giữ ghi công và giấy phép như R21. Mỗi nguồn tự xác định vị trí Mệnh, số Cục và thứ tự sao. [Trình xuất](../scripts/reference-minors.py) kiểm commit và cây làm việc sạch. [Dữ liệu kiểm thử](../tests/fixtures/life-cycle.json) giữ 12 chuỗi mỗi ngày và giới tính cho từng nguồn. Ký tự đầu là chi Mệnh, tiếp theo là số Cục, sau đó là 12 chi của mã 39–50. Chi ghi từ 0 đến B theo thứ tự Tý đến Hợi. Bản tháng kế tiếp chỉ xuất với tháng nhuận. Trình xuất từ chối mã trùng, thiếu chi hoặc xuất hiện độ sáng ngoài dự kiến.

[Đối chiếu độc lập bằng Python](../scripts/audit-life.py) · [Kết quả theo từng nhóm](../evidence/r25/life.csv) · [Kiểm thử JS](../tests/life.test.mjs)

- 213 ngày × 2 giới × 12 giờ chi = **5.112** lượt, đủ 60 can chi năm, 12 tháng, cả hai phía ngày 15 của 28 tháng nhuận. Kiểm bốn quy ước trên từng lượt cho ra **20.448** trường hợp. So riêng bàn số đang xem, lasotuvi ở tháng gốc và horoscope ở tháng gốc.
- Cùng tháng gốc, hai nguồn trùng cung Mệnh và số Cục. Thủy và Thổ khởi Thân, Mộc khởi Hợi, Kim khởi Tỵ, Hỏa khởi Dần. Dương nam và âm nữ đi thuận. Âm nam và dương nữ đi nghịch.
- Hai tên Tràng sinh và Trường Sinh chỉ cùng vị trí 39. Hai bên trùng **51.120/61.344 vị trí**. Toàn bộ 10.224 sai khác thuộc hai mã 49 và 50. Sau Tuyệt, lasotuvi đi Dưỡng rồi Thai, horoscope đi Thai rồi Dưỡng. Không có mức sáng chung để so. Giữ thứ tự gốc, không kết luận cát hung.
- Điểm khởi có thể giữ nguyên ngay cả khi đổi Cục vì Thủy và Thổ cùng khởi Thân. Ví dụ trong chính sách chia tháng, có 732 lần đổi Cục nhưng chỉ 658 lần đổi điểm khởi.

| Chính sách | Đổi Mệnh | Đổi Cục | Đổi điểm khởi | Số vị trí đổi vì tháng, so trong lasotuvi |
| --- | ---: | ---: | ---: | ---: |
| origin-month | 0 | 0 | 0 | 0 |
| prev-month | 0 | 0 | 0 | 0 |
| split, từ ngày 16 | 1.464 | 732 | 658 | 7.896 |
| next-month | 2.808 | 1.404 | 1.262 | 15.144 |

## Giao tiết, ngày và năm

[Phép so 900 mốc](../scripts/terms.mjs) dùng 12 tiết đổi tháng mỗi năm từ 1976 đến 2050. Nguồn đối chiếu là bảng JieQi trong lunar-javascript 1.7.7, đổi từ UTC+8 về UTC+7. Phía ứng dụng dùng kinh độ Mặt Trời từ astronomy-engine 2.1.19. Tìm giây nguyên đầu tiên chuyển tháng trong khoảng ba phút trước và sau mốc nguồn. Hai bộ tính độc lập cho phần giao tiết, không phải hai bộ lịch Việt độc lập.

**Chưa trùng tuyệt đối.** 720/900 mốc cùng phút lịch. 900/900 lệch không quá 60 giây, mức lệch lớn nhất đo được là 52 giây. [Danh sách 180 mốc](../evidence/r25/terms.log) ghi khi phút nguyên đầu tiên có thể nhập ở phía sau giao tiết khác nhau. Ứng dụng giữ nguyên phép tính gốc, nhắc đối chiếu khi cách ranh trong khoảng hai phút ở Bát Tự, Kinh Dịch và khi so cung phi tại Lập Xuân.

[Kiểm thử R25](../tests/r25.test.mjs) kiểm 23 giờ 59 phút 59,999 giây và đúng 0 giờ trước và tại 50 ngày mùng một, ngày rằm đã công bố của hai năm âm, kể cả tháng 6 nhuận. Can chi ngày đối chiếu độc lập, âm lịch Việt dùng [mốc đã chép](../tests/fixtures/published.mjs). Hai quy ước giờ Tý của Bát Tự vẫn tách riêng. Năm xem Tử Vi đổi lúc Tết ở Việt Nam.

Cung phi có thể nhập ngày giờ người đầu để so Tết với Lập Xuân. Khi hai lần đổi năm lệch nhau, hai kết quả hiện cạnh nhau. Phần hướng và ghép đôi vẫn theo Tết. Cảnh báo khi năm âm nhập tay khác năm tra theo ngày. Xem tuổi đối chiếu chia 9 với cộng dồn chữ số, cho phép xét thêm tuổi thứ hai khi cưới. Cách chỉ lấy chữ số cuối chưa có quy tắc được thẩm định. Bảng ngày tách điểm thần trực, 12 Trực và xung chi. Hạn năm, giờ, các lớp chưa có nguồn không tác động tổng điểm.

## Quẻ và căn cứ

[Chỉ mục Chu Dịch](https://zh.wikisource.org/wiki/周易) và 64 chương kinh văn cổ. [Trình kiểm ngoại tuyến](../scripts/zhou-source.py) đọc thứ tự Văn Vương, bảng phân cung và cặp hạ, thượng của từng chương. [Dấu vết 65 trang](../evidence/r25/zhou.csv) chỉ lưu mã băm HTML và các dữ kiện nhận diện. Bản HTML có thể thay đổi theo lần xuất trang. Không lưu bài viết, bản dịch hiện đại hay câu hỏi người dùng trong Git.

- **64/64** thứ tự, tên chữ Hán, quái dưới và trên, tám cung, tám vị trí trong từng cung, Thế và Ứng. Đã kiểm 384 vị trí can chi theo tám dòng Nạp Giáp do Louis cung cấp, dòng 34–41 trong bài Lục Hào. Tên các chương dẫn về nguyên văn khi chủ động bấm, không truyền dữ liệu lá số hay câu hỏi qua liên kết.
- Sáu tuần × mười ngày, 64 quẻ, mỗi quẻ sáu hào gốc và sáu hào biến đồng thời. Kiểm **46.080** lượt Tuần Không và Lục Thân theo cung gốc. Quẻ Càn hỏi văn thư có hai hào Phụ Mẫu. Kiểm cả trường hợp tĩnh và động, giữ cả hai vị trí, không chọn thay người đọc.
- Lời chiêm nghiệm hiện đại có nhãn tự biên soạn. Chỉ dẫn câu hào cụ thể giữ phạm vi [R24](R24-QA.md). Kiểm cấu trúc quẻ chưa phải hiệu đính toàn bộ lời kinh, lời hào hay đối chiếu mọi ấn bản.

## Kết quả kiểm thử và phạm vi

- **PASS nền R24** · [Ứng dụng và PWA](../evidence/r25/baseline.log) 222/222, 2/2 hạ tầng, kiểm lại mã băm 12 tệp R24 trước khi dựng R25. [Kiểm tra giao diện và sách nền](../evidence/r25/ui-base.log).
- **PASS R25** · [Kiểm thử và build](../evidence/r25/verification.log) 234/234, 2/2 PGlite mô phỏng Auth và adapter. Hai tệp khóa không có cảnh báo lỗ hổng từ npm audit. Dựng hai lần, cùng SHA-256, 12 tệp với tổng 1.280.753 byte. Cùng kết quả trong ba múi giờ. Giữ 27.394 ngày lịch, chế độ ngoại tuyến và 9 tài sản tĩnh cho PWA. [Kiểm lại sách](../evidence/r25/book-regression.log) sau khi cập nhật nhãn R25.
- **PASS Chromium** · [Kết quả trên máy cục bộ](../evidence/r25/ui.log) gồm 1.440, 768 và 360 px. Kiểm vùng cuộn, 12 cung, bảng Tràng Sinh, đổi tuổi, cảnh báo giao tiết, đường dẫn đến chương Chu Dịch, thay năm xem lúc Tết và các mục chọn ngày. Kiểm tra hàm gieo bằng trình phục vụ Pages cục bộ, lỗi 503 và lựa chọn gieo trên máy. Dùng dữ liệu mẫu. Kiểm trang 1, 2, 26, 48 của sách A5 48 trang và phiếu Thăng → Tỉnh A4 một trang bằng Poppler. Kiểm trên Chromium headless, chưa thử thiết bị vật lý.
- **PASS nguồn gốc** · [Nhật ký clone tách biệt](../evidence/r25/upstream.log), typecheck và 27/27 lệnh của commit 048daec203f9073a12246fadf579318942d650bf. [Các phép đối chiếu trước](../evidence/r25/legacy.log) và [phát lại sau sửa](../evidence/r25/replay.log) khớp Thái Tuế, bối cảnh và ngũ hành với R21. Đã kiểm SHA-256 của MANIFEST, SHA256SUMS, mô tả lệnh truy vấn và tệp lịch nén, trong đó có 2.488.070 bản ghi. Không chạy mã truy vấn ngoài. Mới kiểm **4/66 tệp, 0/60 phần dữ liệu luận giải**.
- **PASS SQLite** · [Bộ kiểm tra](../tests/index.test.mjs) sử dụng dữ liệu tổng hợp. Lần lượt thay tệp đang dùng, tệp trước đó và sổ đăng ký bằng bản cùng nội dung, cùng kích thước sau khi quét. Kiểm tra dừng vì danh tính tệp đổi, lần kiểm mới đọc được và quay lui trong thư mục riêng. Phép so thông tin tệp đầu và cuối không khóa toàn bộ hệ thống tệp. Chỉ dùng trong thư mục tin cậy. Hai phép đo mẫu tổng hợp 24 và 8.640 hàng không đại diện cho dung lượng kho thật.
- **FAIL** · Không còn bài kiểm thử phần mềm thất bại. Độ khớp phút tuyệt đối giữa hai bộ tính chưa đạt. 180 mốc được giữ công khai trong bằng chứng, chưa có kết luận chọn nguồn.
- **WAIT** · Cần nguồn thiên văn thứ ba, chuyên gia duyệt thứ tự sao, ý nghĩa và các quy ước chưa thống nhất, thiết bị thật và quyết định riêng nếu muốn thay bản công khai.
- **HOLD** · Giữ Hỏa Linh năm Sửu, Tỵ, Dậu, Khôi Việt can Canh và đảo vị trí Đinh, Mậu, Nhâm, độ sáng Xương Khúc và Thiên Phủ, khác bảng Tứ Hóa can Canh, Nhâm, Mệnh Thủy và Hỏa lục cục (12/212 mẫu, 164/5.112 lượt), Thai và Dưỡng, giới hạn UTC+7 Việt Nam 1976–2050, lịch sử múi giờ, Tý và giờ thật sát ranh. Tách lớp Toàn Thư khỏi bản gốc. Chưa xác minh RLS thật hay duyệt thương mại. MANIFEST tách phần CC BY 4.0, trích dẫn CC BY-NC-SA 4.0 và phần thuộc phạm vi công cộng. Chưa nhập kho, không thay bằng dữ liệu gần đúng.

## Cách tái hiện

Dùng Node 24.22.3 hoặc tương thích, Chromium và Playwright Python. Trong thư mục ứng dụng chạy các bước ở [hướng dẫn khôi phục](../SESSION-RECOVERY.md). Kiểm tra kết quả độc lập bằng các lệnh sau. Hai thư mục Python là checkout sạch đúng commit. Thư mục ZH chứa zhou.html và 64 tệp có tên theo cột name trong zhou.csv với đuôi .html. Không cần tải các trang khi chạy kiểm thử thường lệ. META là thư mục riêng chứa bốn tệp đã lưu. Các tệp gốc và bản sao tài liệu người dùng không nằm trong Git.

```bash
set -eo pipefail
python -B scripts/reference-minors.py "$VN" "$HR" --life | cmp tests/fixtures/life-cycle.json -
python scripts/audit-life.py | cmp evidence/r25/life.csv -
python scripts/zhou-source.py "$ZH" | cmp evidence/r25/zhou.csv -
node scripts/terms.mjs | cmp evidence/r25/terms.log -
node scripts/storage-qa.mjs . "$META/MANIFEST.json"
node scripts/release-qa.mjs "$META"
node scripts/bench.mjs
node scripts/bench.mjs --grid
```

Bước kế tiếp ở R26 là kiểm nhóm phụ tinh theo cả hai nguồn, đối chiếu các phút còn lệch khi có nguồn và mở rộng hồ sơ hào động. Đọc [checkpoint](../CHECKPOINT.md) và PROMPT-R26.md trong gói bàn giao để xác minh mốc Git, nhánh dev, mã băm và phạm vi công khai.
