# ZIVYRA · Bàn giao dữ liệu ngày 01/01/2027

Chỉ tiếp tục khi Louis chủ động yêu cầu. Dùng Codex Desktop hoặc Claude trên máy có dung lượng phù hợp. Không hẹn giờ. Mốc R28 là ảnh chụp phục vụ đối chiếu. Nếu đã có bản mới hơn, đọc SESSION-RECOVERY.md của bản mới nhất rồi giữ nguyên phần phát triển tiếp theo. Dự án tendoodn/zivyra, nhánh dev/zivyra-r01-foundation, thư mục zivyra. Không tác động main, Pages, Supabase, CI hay dịch vụ trả phí.

## Việc đầu tiên trên máy nhận

Mở thư mục chứa scripts và evidence của bộ kiểm tra, dùng Node.js 24 (đã kiểm 24.22.3), không cần npm install. Chọn thư mục riêng trên đúng ổ dự định giữ dữ liệu, không dùng thư mục chứa hồ sơ người thật. Tệp phải ở ngay trong thư mục đó, giữ nguyên tên. Dừng tiến trình đang ghi vào đó trước khi kiểm. Không chạy query-offline.mjs của bên ngoài. Thay DIR trong các lệnh dưới bằng đường dẫn tuyệt đối tới thư mục đã có, kể cả khi còn trống.

```sh
node --test tests/desktop.test.mjs
node scripts/desktop-check.mjs "DIR"
```

Lệnh thứ hai chỉ đọc. Nó không gửi dữ liệu đi, tải, xóa, giải nén hay ghi đè. Báo cáo có tên, URL gốc, số byte dự kiến, SHA-256 và trạng thái của từng tệp. Thư mục rỗng phải báo thiếu 66. Tệp không nằm trong danh mục không được tính. Nếu chuyển báo cáo ra tệp, lưu ngoài thư mục dữ liệu. Không đăng đường dẫn riêng lên Git.

| Mã thoát | Cách xử lý |
|---|---|
| 0 | Đủ byte, khớp SHA-256 cả 66. Vẫn phải duyệt quyền. |
| 1 | Lỗi đọc hoặc cấu hình. Xem lại phiên bản Node, ổ đĩa và thư mục. |
| 2 | Còn thiếu. Ghi tên tệp thiếu và số byte. Đây là kết quả chờ đợi trên máy chưa có bộ dữ liệu. |
| 3 | Có xung đột. Giữ nguyên tệp, kiểm lại nguồn, liên kết tượng trưng, kích thước hoặc SHA-256. |

Đối chiếu bytes.requiredWithoutDeletingFiles với bytes.available. shortfall là phần thiếu trên ổ đã chọn khi giữ lại cả tệp lỗi. Chừa thêm chỗ tạm, chỉ mục, dự phòng hệ thống và phục hồi. Không dùng dung lượng Cloud cũ để quyết định trên máy này.

## Cơ sở so sánh

- [Ouranic · 王多鱼AI](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition), final-edition, ouranic-v3.2. Xem [phân loại quyền](R04.md). Đã tổng hợp số lượng và dung lượng từ danh mục, không kèm văn bản lá số hay bộ dữ liệu gốc.
- [Kiểm kê Cloud R28](../evidence/r28/cloud-inventory.json) xác thực 12.909.020 byte của MANIFEST.json, SHA256SUMS.txt, query-offline.mjs và solar-to-universal-bc4713-ad2099.jsonl.zst. Chưa chuyển bốn tệp ấy sang máy nhận.
- Thiếu 60 tệp jiazi nén gồm 38.563.933.068 byte và hai tệp global-true-solar-time.jsonl.zst, yangzhai-64-tianji.json.zst. Tổng thiếu 38.564.945.810 byte. Trên máy trống cần 38.577.854.830 byte chỉ cho bộ nén. Một phần lớn nhất sau giải nén là 39.499.511.611 byte. Tổng 60 phần thô là 2.362.348.330.494 byte. Không giải nén hàng loạt.
- [Độ phủ khóa](../evidence/r28/coverage.csv) phục vụ tra cứu đúng phần. 518.400 khóa lý thuyết, 511.560 khóa khác nhau trong phạm vi 1976–2050. Không suy ra đã có lời luận. Giờ, ngày, tháng nhuận và hệ phái của Ouranic cần đối chứng trước khi nối với lá số Việt.

Khi bốn tệp nhỏ đã có và khớp, chạy tiếp từ thư mục bộ kiểm tra. Hai lệnh cuối xuất JSON và CSV để so với evidence/r28/shards.json và evidence/r28/coverage.csv.

```sh
node scripts/release-qa.mjs "DIR"
node scripts/manifest-shards.mjs "DIR/MANIFEST.json"
node scripts/coverage.mjs "DIR"
```

## Điều kiện cho bước kế tiếp

Giữ HOLD cho phần chứa trích dẫn, ma trận Thiên Kỷ và nguồn tọa độ chưa rõ. Kiểm lại release, giấy phép từng trường, nghĩa vụ ghi công, NC-SA, quyền bản dịch và quyền sử dụng trong sản phẩm. Không coi đủ dung lượng hay đúng mã băm là được phép sử dụng. Không đưa dữ liệu vào Git, không chạy mã ngoài, không tra gần đúng, không tự tải cả bộ. Nếu thiếu quyền hoặc thiếu chỗ, báo riêng từng vướng mắc cho Louis.

Khi được phép và đủ tài nguyên, thử một phần có nguồn rõ, đọc luồng zstd trong vùng tạm riêng, giới hạn kích thước và đối chiếu đúng 8.640 khóa duy nhất. So lịch, chính sách giờ Tý và tháng nhuận với mẫu tổng hợp. Thử dừng, phục hồi, chuyển thế hệ và quay lui chỉ mục trên bản sao. Đối chiếu scripts/bench.mjs và src/offline-index.mjs trong mã dự án đầy đủ. Chỉ đề xuất tích hợp sau khi có kết quả. Báo số tệp hợp lệ, thiếu, xung đột, dung lượng, quyền, nội dung đã kiểm và bước tiếp theo.

## Khoanh vùng 929 ngày cần đối chiếu

Trong gói bàn giao, mở doi-chieu-lich.html bằng trình duyệt trên máy bàn. Nếu trình duyệt quản lý chặn mở tệp HTML, tra [61 khoảng ngày](../evidence/r28/gaps.csv) hoặc [số liệu từng năm](../evidence/r28/calendar.csv). Có thể tạo lại báo cáo bằng lệnh sau, dùng tên tệp mới để bảo toàn báo cáo cũ.

```sh
node scripts/calendar-report.mjs > lich-moi.html
```

Trong PowerShell cũ, dùng bộ chuyển hướng của cmd hoặc lưu đầu ra UTF-8. So cùng ngày dương trước điều chỉnh giờ, tách tháng nhuận từ ngày 16. Cột jiazi chỉ năm can chi, month chỉ tháng hiệu dụng, day chỉ ngày âm. Hai đầu mỗi khoảng đều được tính. Ví dụ 21/01 đến 19/02/1985 lệch năm can chi và tháng. Không dùng khoảng này để tự động sửa lịch Việt. Cần kiểm riêng cả các ngày trùng khóa trước khi ghép lời luận. Phần này chỉ là báo cáo thử nghiệm của R28, độc lập với kho nội dung.

Để lập lại kết quả từ đầu, dùng mã dự án đầy đủ đã cài theo khóa, scripts/compare-calendar-index.mjs, scripts/reference-vn.py và scripts/check-calendar-gaps.py theo docs/R28-QA.md. Bộ kiểm tra gọn chỉ cần Node và các số liệu đã tính sẵn.

## R29 · Kiểm giờ Tý trước khi thử liên kết dữ liệu

Mở doi-chieu-lich.html trong gói R29. Chọn ngày 20/03/1985 và lần lượt chọn giữ ngày hoặc sang hôm sau lúc 23 giờ. Nếu giữ ngày, kết quả khác tháng. Nếu đổi ngày, 21/03 trùng cả ba thành phần lịch. Đây là phép so sánh ở cùng ngày đã chuẩn hóa cho cả hai bên. Không dùng kết quả này để tự quyết định quy ước sinh.

[Danh sách mốc 23 giờ](../evidence/r29/zi.csv) ghi ngày dân sự ban đầu ở cột civilDay. Hai cột kế tiếp cho biết các trường lệch khi giữ ngày và sang ngày tiếp. Có 31 ngày từ trùng sang lệch, 31 ngày từ lệch sang trùng, 30 ngày đổi nhóm trường lệch. Dòng cuối là 31/12/2050, phải dừng khi đổi ngày. Nhãn same nghĩa là trùng ba trường lịch, không xác nhận nội dung bên trong kho. Danh sách khoảng bên dưới bảng tra vẫn tính theo ngày dùng để tra.

Trong mã dự án đầy đủ, chạy node scripts/audit-zi-calendar.mjs "DIR" sau khi cài theo khóa. Đầu ra chuẩn là bảng CSV, luồng lỗi chuẩn chứa thống kê JSON khi chạy thành công. So với [tổng kiểm](../evidence/r29/zi.json). Không chạy trên dữ liệu cá nhân, không nạp kho nội dung. Giữ nguyên phân loại quyền của R04.

## R30 · Phân biệt giờ đồng hồ và ngày an sao

Mở `doi-chieu-lich.html` trực tiếp khi máy ngoại tuyến. Chọn **Thử giờ mặt trời** và nhập 29/01/2025 lúc 00 giờ 05, kinh độ mẫu 105° Đông. Giờ hiệu chỉnh xấp xỉ 23 giờ 52 phút 29 giây ngày 28/01. Giữ ngày sẽ tra 28/01. Chọn sang hôm sau sẽ tra 29/01, tức mùng Một Tết. Thử 00 giờ 13 để thấy bảng dừng khi giờ hiệu chỉnh quá gần nửa đêm.

Các kinh độ dùng để thử, không định vị người xem. Quy ước UTC+7, từ 1976 đến 2050. [Kết quả đối chiếu](../evidence/r30/solar.json) chỉ áp dụng cho mẫu đã thử. Bảng không mở kho lá số. Có thể tái tạo bằng `node scripts/calendar-report.mjs > bang-thu.html` từ thư mục đã giải nén.

## R31 · Giờ mặt trời lúc chuyển tiết

Trong bảng tra ngoại tuyến, cuộn tới **Giờ mặt trời lúc chuyển tiết**. Chọn năm 2014, Kinh Trập, phút đầu. Lúc 23 giờ 02 ngày 05/03, Zivyra vừa qua mốc giao tiết, còn Lunar JS và ERFA chưa qua. Thử chuyển sang phút kế tiếp. Giờ mặt trời ở 102° Đông và 110° Đông có thể thuộc hai giờ chi khác nhau tại cùng một thời điểm.

Bảng dùng [900 mốc](../evidence/r31/gates.csv) tính từ đầu tháng dương lịch UTC+7 theo giây. Mỗi hàng ghi năm, tháng, tên tiết, giây đầu của ba nguồn, cờ gần ranh giờ chi, cờ khác phút đầu và số lượt dừng, đổi chi, đổi ngày trong 15 mẫu. Xem [kết quả tổng hợp](../evidence/r31/gates.json). Dữ liệu minh họa không yêu cầu nhập thông tin cá nhân.

## R32 · Lúc qua nửa đêm

Trong bảng tra, chọn một trong 80 lượt đổi ngày ngay dưới mục chuyển tiết. So ngày âm nếu sang ngày lúc 0 giờ và lúc 23 giờ. Các số liệu trong evidence/r32/midnight.csv dùng kinh độ mẫu, không gán tọa độ nơi sinh. Tái tạo từ kho mã bằng node scripts/solar-zi-gates.mjs sau khi cài thư viện theo tệp khóa.
