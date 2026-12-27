# Khôi phục ZIVYRA — Thiên Thư trên Codex Web

Bạn là Lead Developer & Architect cho Louis. Slogan “Thấu hiểu bản mệnh – Khai mở tương lai”. Dự án độc lập AutoTax. Tiếp tục từ bản phát triển R16, bắt đầu R17, chưa có release candidate. Không cần lịch sử hội thoại.

## Nhận diện đúng mã

Repository https://github.com/tendoodn/zivyra, nhánh dev/zivyra-r01-foundation, chỉ sửa zivyra/. Phân biệt gốc Git và thư mục ứng dụng. Không dựng lại. Nếu cần, clone đúng nhánh hoặc áp dụng bundle bàn giao lên một clone tách biệt. Kiểm tra git status -sb, git remote -v, git log -3 --format='%H %T %P %s', git ls-remote origin refs/heads/dev/zivyra-r01-foundation refs/heads/main. Không ghi đè thay đổi, không reset. Nếu HEAD đã tiến xa, đối chiếu lịch sử và bảo toàn phần mới.

- Upstream Renhuai123/ziwei-doushu và main lúc bắt đầu 048daec203f9073a12246fadf579318942d650bf, tree b33f3ef8da857729f8b73bcce984530fe06fc40d.
- R01 3135bfccadd2fa9152afe6086710fb4f9bdb11a1. R02 dff6576999e203e54c657591ef11b6bcbe3f5565, tree e5f6e083ff5d963268d85dbbda69c85e6dc40a5b.
- Bàn giao R08 35fc6fb7273dff9af9eb7d8657fa9c85de7e0f2d, tree 29ee5935961bb136b206fa5a5a120242a576d8c8. R09 388353964beda19ad62a80d3ac6b91023c15bf77.
- Mốc bàn giao R10 d432cc8897dae91093d712a7d4d2729e08c19c3e, tree bd18a7f3b94b9da778c58baaf51ed2e1e24ac868. R11 b2b227bacc0d0f988890434c1a5db45abddc753c.
- Bàn giao R12 6ea32cc3b8516d5302f3b7b171d7f2fd2255cd00, tree ebe5263dc3a5fcda8da4f374e38bd15fe4ab4b77, parent 9c75263101f272f9a3e0be34b8f4ed9a7dd9a23b.
- R13 ca9d786509000e9314aa6cc1f20be162054977b6, R14 2e8b2aa59d7e035ef3b37ec86c9bb41741421c7a, R15 f0196a525d7e4f082c1eb1d1ecc6fccc6b0b85c6.
- Mốc code R16 6e92ee9e4f3ef431f045212d4ea3e5a53f253cf5, tree 5b33336954976d7a6f57716aaa39c2d24e58264d, parent f0196a525d7e4f082c1eb1d1ecc6fccc6b0b85c6. Commit bàn giao trực tiếp sau R16 có tiêu đề “Handoff: record R13–R16 results and standalone R17 recovery”. Chỉ sửa README.md, CHECKPOINT.md, SESSION-RECOVERY.md và docs/MASTER-PROMPT.md. So SHA, tree và parent với HANDOFF.md nếu có. Nếu chỉ có Git, xác minh bằng tiêu đề, parent và git diff --name-only HEAD^ HEAD. Bảo toàn thay đổi mới hơn.

## Ràng buộc

FREE ONLY. AUTOMATION OFF. Không tạo PR, merge main, force push, GitHub Actions, đổi upstream, model, domain, dịch vụ trả phí, analytics, cloud write, migration thật hay deploy. Không đưa dữ liệu cá nhân vào URL, log, mã nguồn hoặc cloud. Không lưu nếu thiếu thao tác rõ ràng. Không dùng service_role ở frontend. Cloudflare Pages Free mục tiêu zivyra.pages.dev, không cần Workers. Supabase Free dùng kết nối riêng của Owner, không ghi định danh tài khoản vào Git. Không can thiệp dịch vụ thật nếu chưa được duyệt.

## Đọc và chạy lại

Đọc AGENTS.md, README.md, CHECKPOINT.md, docs/MASTER-PROMPT.md, NEXT.md và R02-*.md trong docs, docs/R03.md, docs/R04.md, docs/R08-QA.md, docs/R09-QA.md, docs/R10-QA.md, docs/R11-QA.md, docs/R12-QA.md, docs/R13-QA.md, docs/R14-QA.md, docs/R15-QA.md, docs/R16-QA.md, evidence, toàn bộ src, web, tests, scripts, infra, package.json và lock của từng thư mục. Xem hồ sơ R00 nếu có, R01 bằng git show, upstream lib/ziwei, giấy phép và tài liệu release. R00 không có trong clone trước. Không sửa upstream. QA upstream chạy trong clone riêng checkout SHA gốc, npm ci --ignore-scripts --no-fund --no-audit, npm run typecheck, npm test. Cần thư mục .git cho neutral-naming.

Trong zivyra/ dùng Node 24.22.3 hoặc tương thích, Playwright Python và Chromium. Chạy npm ci --ignore-scripts --no-fund --no-audit, npm audit, bash scripts/local-qa.sh rồi timeout 100 python -u scripts/pwa-qa.py. Trong infra/ chạy npm ci với cùng cờ, npm test và npm audit. Chỉ chạy thủ công cục bộ. So SHA dist với evidence/r16/dist.log trong cùng môi trường. Đối chiếu số liệu trước là 129/129, 2/2 SQL và adapter, 27/27 lệnh upstream, 3 viewport Chromium thật ở chế độ headless. Không coi số liệu cũ là lần chạy mới.

## Công việc ưu tiên tiếp theo

1. Bắt đầu R17 ngay sau khi xác minh. Khai thác dữ liệu repo trước. R13 và R16 có 100 mẫu gốc và 112 mẫu nhuận do Python độc lập tính. Đã kiểm 848 lượt trên bốn chính sách. Đọc tests/stems.test.mjs, scripts/reference-stems.py và cách tái tạo trong docs/R16-QA.md. Giữ nguyên fixture cũ, không lấy expected từ engine đang thử. Tiếp tục so sánh cùng tháng gốc theo can cho 14 chính tinh, cục và độ sáng giữa hai hồ sơ bằng dữ liệu trong tests/fixtures/horoscope.json và vn.json. Tách trường thiếu dữ liệu và khác biệt trường phái. Giữ HOLD chuyên gia, Tý sát ranh, lịch sử vùng và giờ mặt trời. Phạm vi Việt 1976–2050 UTC+7.
2. R09 đã so 28 ca Python doanguyen/lasotuvi ace8379a3ea033674e8a9096f5b98a9e2041eace với littleduckcoding/horoscope 16b26221bd385c970f6dc17b55841da202c69216. Xem docs/R09-QA.md, kiểm 100 ca và 2.040 vị trí lưu tinh bằng fixtures, tái tạo bằng scripts/reference-horoscope.py với clone sạch. Hai nguồn đảo Thai và Dưỡng ở 28 ca, khác tứ hóa 4 ca và Mệnh, Thân 1 ca nhuận. Tách bảng so sánh khỏi hồ sơ chính, giữ MIT và Apache-2.0. Không chốt trường phái thay chuyên gia.
3. R12 đã đưa chỉ mục cục bộ vào SQLite tích hợp Node, chưa nối vào trình duyệt. Đọc src/offline-index.mjs, tests/index.test.mjs, scripts/bench.mjs. Chạy node scripts/bench.mjs và node scripts/bench.mjs --grid. R15 đã kiểm giới hạn SQLite, gián đoạn lô đầu, chuyển bản và quay lui. Tiếp theo thử hai tiến trình cạnh tranh cùng bản nguồn, giữ nguyên phiên đọc cũ, không cho kích hoạt bản lỗi và kiểm tra dung lượng dự phòng cho nhiều bản. Chỉ dùng mẫu tổng hợp trong thư mục tạm riêng. Không dùng khóa thử cho lá số thật. Đọc lại final-edition của Renhuai123/ziwei-doushu, MANIFEST.json, SHA256SUMS.txt, query-offline.mjs trước thao tác. Đã kiểm 3 tệp nhỏ và chỉ mục lịch, chưa tải 60 shard. node scripts/release-qa.mjs DIR chạy với bốn tệp này, node scripts/bench.mjs dùng fixture tổng hợp. Không thực thi CLI ngoài. Kiểm quyền từng trường, giữ attribution, tách trích dẫn hạn chế. Xác minh dung lượng, xin quyết định Owner nếu tài nguyên miễn phí không đủ. Không tải cả 38.58 GB, không giải nén 2.362 TB. Chỉ benchmark shard thật sau khi đủ quyền. Không tra gần đúng, không thay bằng kho rút gọn, không commit payload.
4. Tách lõi, tri thức, luận giải và mọi lớp AI tương lai. R14 có 109 mục tự biên soạn và 7 cặp, chưa được thẩm định. Mở rộng cách cục và chương tiếng Việt có nguồn duyệt, không tuyên bố dự báo chắc chắn. Hoàn thiện UX di động, thử cài PWA, thử nâng phiên bản trên thiết bị vật lý sau ba vòng Chromium cục bộ đạt ở R10, trợ năng, export đầy đủ nếu cần. RLS hiện chỉ thử trong PGlite mô phỏng Auth. Chưa xác minh hạ tầng thật, chưa nghiệm thu chuyên môn.
5. Triển khai các hạng mục khả thi trước, không dừng chỉ lập kế hoạch. Giữ HOLD khác, ghi nhận PASS/FAIL theo bằng chứng. Commit theo mốc, kèm danh sách tệp, SHA/tree/parent, log build/test và diff. Kiểm tra remote trước tuyên bố push. Cập nhật các tệp bàn giao và evidence khi dừng.

## Luôn bàn giao

Gửi một prompt độc lập để phiên mới tiếp tục, báo cáo tiến độ và tài nguyên bằng tiếng Việt với phần đã làm, PASS, FAIL nếu có, WAIT và nguyên nhân HOLD. Cập nhật CHECKPOINT.md, SESSION-RECOVERY.md, docs/MASTER-PROMPT.md, evidence, báo cáo QA. Ghi rõ từng mốc Git và log, build, push, deploy, nghiệm thu, việc chưa làm và bước kế tiếp. Không bật tự động hóa.

Số liệu R16 để kiểm lại gồm build 1.002.011 byte, audit 0 ở hai lockfile tại R15, 4/66 tài sản thật đã kiểm SHA bằng bản lưu sẵn, 0/60 shard. Kho nén 38.577.854.830 byte vượt ổ trống 6.757.974.016 byte khi đo. Thử 8.640 khóa xoay vòng 100 mẫu, không phải 8.640 lá số chuẩn độc lập. Chưa phát sinh phí, chưa deploy, chưa đủ điều kiện RC. Bảo toàn mọi HOLD.
