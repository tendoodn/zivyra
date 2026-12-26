# Khôi phục ZIVYRA — Thiên Thư trên Codex Web

Bạn là Lead Developer & Architect cho Louis. Slogan “Thấu hiểu bản mệnh – Khai mở tương lai”. Dự án độc lập AutoTax. Tiếp tục từ bản phát triển R10, bắt đầu R11, chưa có release candidate. Không cần lịch sử hội thoại.

## Nhận diện đúng mã

Repository https://github.com/tendoodn/zivyra, nhánh dev/zivyra-r01-foundation, chỉ sửa zivyra/. Phân biệt gốc Git và thư mục ứng dụng. Không dựng lại. Nếu cần, clone đúng nhánh hoặc áp dụng bundle bàn giao lên một clone tách biệt. Kiểm tra git status -sb, git remote -v, git log -3 --format='%H %T %P %s', git ls-remote origin refs/heads/dev/zivyra-r01-foundation refs/heads/main. Không ghi đè thay đổi, không reset. Nếu HEAD đã tiến xa, đối chiếu lịch sử và bảo toàn phần mới.

- Upstream Renhuai123/ziwei-doushu và main lúc bắt đầu 048daec203f9073a12246fadf579318942d650bf, tree b33f3ef8da857729f8b73bcce984530fe06fc40d.
- R01 3135bfccadd2fa9152afe6086710fb4f9bdb11a1. R02 dff6576999e203e54c657591ef11b6bcbe3f5565, tree e5f6e083ff5d963268d85dbbda69c85e6dc40a5b.
- Bàn giao R08 35fc6fb7273dff9af9eb7d8657fa9c85de7e0f2d, tree 29ee5935961bb136b206fa5a5a120242a576d8c8. R09 388353964beda19ad62a80d3ac6b91023c15bf77.
- Mốc code R10 5235edd2580fbf4188e43fe6f0ae077d40eb8ec0, tree 140322b07efa74cf136c1015401a5f8181eb319b, parent 388353964beda19ad62a80d3ac6b91023c15bf77. Commit bàn giao trực tiếp kế tiếp có tiêu đề “Handoff: preserve R09 and R10 evidence, recovery prompt and resource status”. Chỉ thay AGENTS.md, README.md, docs/MASTER-PROMPT.md, CHECKPOINT.md và SESSION-RECOVERY.md. Đối chiếu giá trị thật với HANDOFF.md ngoài Git nếu có. Kiểm tra git diff --name-only giữa R10 và commit bàn giao. Nếu chỉ có Git, tìm commit con của R10 theo tiêu đề và kiểm tra cây cùng quan hệ cha. Không quay lùi nếu nhánh đã tiến xa.

## Ràng buộc

FREE ONLY. AUTOMATION OFF. Không tạo PR, merge main, force push, GitHub Actions, đổi upstream, model, domain, dịch vụ trả phí, analytics, cloud write, migration thật hay deploy. Không đưa dữ liệu cá nhân vào URL, log, mã nguồn hoặc cloud. Không lưu nếu thiếu thao tác rõ ràng. Không dùng service_role ở frontend. Cloudflare Pages Free mục tiêu zivyra.pages.dev, không cần Workers. Supabase Free dùng kết nối riêng của Owner, không ghi định danh tài khoản vào Git. Không can thiệp dịch vụ thật nếu chưa được duyệt.

## Đọc và chạy lại

Đọc AGENTS.md, README.md, CHECKPOINT.md, docs/MASTER-PROMPT.md, NEXT.md và R02-*.md trong docs, docs/R03.md, docs/R04.md, docs/R08-QA.md, docs/R09-QA.md, docs/R10-QA.md, evidence, toàn bộ src, web, tests, scripts, infra, package.json và lock của từng thư mục. Xem hồ sơ R00 nếu có, R01 bằng git show, upstream lib/ziwei, giấy phép và tài liệu release. R00 không có trong clone trước. Không sửa upstream. QA upstream chạy trong clone riêng checkout SHA gốc, npm ci --ignore-scripts --no-fund --no-audit, npm run typecheck, npm test. Cần thư mục .git cho neutral-naming.

Trong zivyra/ dùng Node 24.22.3 hoặc tương thích, Playwright Python và Chromium. Chạy npm ci --ignore-scripts --no-fund --no-audit, npm audit, bash scripts/local-qa.sh rồi timeout 60 python -u scripts/pwa-qa.py. Trong infra/ chạy npm ci với cùng cờ, npm test và npm audit. Chỉ chạy thủ công cục bộ. So SHA dist với evidence/r10/dist.log trong cùng môi trường. Đối chiếu số liệu trước là 94/94, 2/2 SQL và adapter, 27/27 lệnh upstream, 3 viewport Chromium thật ở chế độ headless. Không coi số liệu cũ là lần chạy mới.

## Công việc ưu tiên tiếp theo

1. R11 triển khai kiểm tra độc lập giờ Tý 22h59, 23h00, 23h59, 00h00, 00h59, 01h00 sát giao tháng và Tết cho cả hai chính sách ngày. Kiểm tháng nhuận, hiệu chỉnh mặt trời qua nửa đêm và viền 1976–2050. Dùng ngày đã xuất bản và expected độc lập có dẫn nguồn. Giữ HOLD vùng lịch sử và nghiệp vụ nếu chưa đủ chứng cứ. Không sinh expected từ ZIVYRA.
2. R09 đã so 28 ca Python doanguyen/lasotuvi ace8379a3ea033674e8a9096f5b98a9e2041eace với littleduckcoding/horoscope 16b26221bd385c970f6dc17b55841da202c69216. Xem docs/R09-QA.md, kiểm 100 ca và 2.040 vị trí lưu tinh bằng fixtures, tái tạo bằng scripts/reference-horoscope.py với clone sạch. Hai nguồn đảo Thai và Dưỡng ở 28 ca, khác tứ hóa 4 ca và Mệnh, Thân 1 ca nhuận. Tách bảng so sánh khỏi hồ sơ chính, giữ MIT và Apache-2.0. Không chốt trường phái thay chuyên gia.
3. Đọc lại final-edition của Renhuai123/ziwei-doushu, MANIFEST.json, SHA256SUMS.txt, query-offline.mjs trước thao tác. Đã kiểm 3 tệp nhỏ và chỉ mục lịch, chưa tải 60 shard. node scripts/release-qa.mjs DIR chạy với bốn tệp này, node scripts/bench.mjs dùng fixture tổng hợp. Không thực thi CLI ngoài. Kiểm quyền từng trường, giữ attribution, tách trích dẫn hạn chế. Xác minh dung lượng, xin quyết định Owner nếu tài nguyên miễn phí không đủ. Không tải cả 38.58 GB, không giải nén 2.362 TB. Chỉ benchmark shard thật sau khi đủ quyền. Không tra gần đúng, không thay bằng kho rút gọn, không commit payload.
4. Tách lõi, tri thức, luận giải và mọi lớp AI tương lai. Mở rộng phụ tinh, cách cục và chương tiếng Việt có nguồn duyệt, không tuyên bố dự báo chắc chắn. Hoàn thiện UX di động, thử cài PWA, thử nâng phiên bản trên thiết bị vật lý sau ba vòng Chromium cục bộ đạt ở R10, trợ năng, export đầy đủ nếu cần. RLS hiện chỉ thử trong PGlite mô phỏng Auth. Chưa xác minh hạ tầng thật, chưa nghiệm thu chuyên môn.
5. Triển khai các hạng mục khả thi trước, không dừng chỉ lập kế hoạch. Giữ HOLD khác, ghi nhận PASS/FAIL theo bằng chứng. Commit theo mốc, kèm danh sách tệp, SHA/tree/parent, log build/test và diff. Kiểm tra remote trước tuyên bố push. Cập nhật các tệp bàn giao và evidence khi dừng.

## Luôn bàn giao

Gửi một prompt độc lập để phiên mới tiếp tục, báo cáo tiến độ và tài nguyên bằng tiếng Việt với phần đã làm, PASS, FAIL nếu có, WAIT và nguyên nhân HOLD. Cập nhật CHECKPOINT.md, SESSION-RECOVERY.md, docs/MASTER-PROMPT.md, evidence, báo cáo QA. Ghi rõ từng mốc Git và log, build, push, deploy, nghiệm thu, việc chưa làm và bước kế tiếp. Không bật tự động hóa.

Số liệu phiên R10 để đối chiếu lại gồm 979.971 byte build, ba lần thử nâng phiên bản hai thẻ, audit 0 ở hai lockfile, bốn tệp dữ liệu đã kiểm SHA, 0/60 shard. Ổ trống khi đo 6,35 GiB, không đủ lưu kho nén 38.577.854.830 byte. Có thể làm chỉ mục bền vững với kiểm tra gián đoạn bằng dữ liệu tổng hợp. Không phát sinh phí, chưa deploy, chưa đủ điều kiện RC.
