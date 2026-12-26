# ZIVYRA — Thiên Thư

Thấu hiểu bản mệnh – Khai mở tương lai.

Bản phát triển để thử nghiệm văn hóa. Độc lập AutoTax. FREE ONLY, automation OFF. Chưa nghiệm thu nghiệp vụ, chưa có release candidate hoặc triển khai. Xem [checkpoint](CHECKPOINT.md), [khôi phục](SESSION-RECOVERY.md), [QA R03–R08](docs/R08-QA.md) và [quyền dữ liệu](docs/R04.md).

## Chạy tại máy

Node 22.15+ có Zstd, đã thử trên Node 24.22.3. Từ thư mục zivyra trong repository, dùng lock riêng.
```sh
npm ci --ignore-scripts --no-fund --no-audit
npm test
npm run dataset:check
npm run build
python -m http.server 3000 --bind 127.0.0.1 --directory dist
```

Mở http://127.0.0.1:3000/ trên cùng máy. Server Python cơ bản không áp dụng _headers. Chạy bash scripts/local-qa.sh với Python Playwright và Chromium để thử CSP, build lặp lại, offline và tải tệp. Có thể đặt CHROMIUM_PATH và QA_DIR. Kết quả ảnh QA mặc định trong evidence/browser-local bị loại khỏi Git. Chạy npm audit riêng nếu có mạng. Bộ kiểm thử SQL có lock riêng dưới [infra](infra/README.md). Không áp dụng SQL cho dự án thật.

## Phạm vi

- HTML/CSS/JS, esbuild, Worker mới cho từng lần lập. Lịch Việt UTC+7 thử nghiệm 1976–2050, hồ sơ Việt doanguyen/lasotuvi hoặc iztro 2.6.1. Tham chiếu lịch Trung Quốc dùng UTC+8 và iztro. Giờ mặt trời tùy chọn có giới hạn. [Quy ước và nguồn](docs/R03.md).
- Mặc định web chọn Việt. API generateChart vẫn dùng iztro khi thiếu profile. Không dùng đầu ra hai hồ sơ để tra trực tiếp khóa Ouranic. Không sử dụng AI. Tách dữ kiện an sao và phần gợi ý chiêm nghiệm.
- Không gửi thông tin sinh qua mạng. Cache chỉ chứa shell tĩnh. Ghim giữ ở RAM. Chỉ lưu IndexedDB khi có thao tác lưu, không mã hóa riêng. Xóa bản lưu riêng với xóa màn hình. Tệp xuất có thể chứa thông tin nhạy cảm.
- Lịch sử R01–R02 trong docs/NEXT.md, docs/R02-*.md và evidence/r02-*. Phiên mới trong evidence/session. Không thay đổi mã upstream, CI, main, dịch vụ, thanh toán hoặc cấu hình tài khoản.
