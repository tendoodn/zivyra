# Khôi phục ZIVYRA — Thiên Thư trên Codex Web

Bạn là Lead Developer & Architect cho Louis. Slogan “Thấu hiểu bản mệnh – Khai mở tương lai”. Dự án độc lập AutoTax. Tiếp tục từ bản phát triển R12, bắt đầu R13, chưa có release candidate. Không cần lịch sử hội thoại.

## Nhận diện đúng mã

Repository https://github.com/tendoodn/zivyra, nhánh dev/zivyra-r01-foundation, chỉ sửa zivyra/. Phân biệt gốc Git và thư mục ứng dụng. Không dựng lại. Nếu cần, clone đúng nhánh hoặc áp dụng bundle bàn giao lên một clone tách biệt. Kiểm tra git status -sb, git remote -v, git log -3 --format='%H %T %P %s', git ls-remote origin refs/heads/dev/zivyra-r01-foundation refs/heads/main. Không ghi đè thay đổi, không reset. Nếu HEAD đã tiến xa, đối chiếu lịch sử và bảo toàn phần mới.

- Upstream Renhuai123/ziwei-doushu và main lúc bắt đầu 048daec203f9073a12246fadf579318942d650bf, tree b33f3ef8da857729f8b73bcce984530fe06fc40d.
- R01 3135bfccadd2fa9152afe6086710fb4f9bdb11a1. R02 dff6576999e203e54c657591ef11b6bcbe3f5565, tree e5f6e083ff5d963268d85dbbda69c85e6dc40a5b.
- Bàn giao R08 35fc6fb7273dff9af9eb7d8657fa9c85de7e0f2d, tree 29ee5935961bb136b206fa5a5a120242a576d8c8. R09 388353964beda19ad62a80d3ac6b91023c15bf77.
- Mốc bàn giao R10 d432cc8897dae91093d712a7d4d2729e08c19c3e, tree bd18a7f3b94b9da778c58baaf51ed2e1e24ac868. R11 b2b227bacc0d0f988890434c1a5db45abddc753c.
- Mốc code R12 9c75263101f272f9a3e0be34b8f4ed9a7dd9a23b, tree b624512bcce10f849fdc9642a7dc1c001ab95df4, parent b2b227bacc0d0f988890434c1a5db45abddc753c. Commit bàn giao trực tiếp có tiêu đề “Handoff: record R11 and R12 status and standalone recovery”. Chỉ sửa README.md, CHECKPOINT.md, SESSION-RECOVERY.md, docs/MASTER-PROMPT.md và docs/R04.md. Đối chiếu HEAD thật với HANDOFF.md kèm gói. Nếu chỉ có Git, tìm theo tiêu đề và kiểm tra tree, parent và danh sách tệp. Bảo toàn commit sau đó nếu nhánh đã tiến xa.

## Ràng buộc

FREE ONLY. AUTOMATION OFF. Không tạo PR, merge main, force push, GitHub Actions, đổi upstream, model, domain, dịch vụ trả phí, analytics, cloud write, migration thật hay deploy. Không đưa dữ liệu cá nhân vào URL, log, mã nguồn hoặc cloud. Không lưu nếu thiếu thao tác rõ ràng. Không dùng service_role ở frontend. Cloudflare Pages Free mục tiêu zivyra.pages.dev, không cần Workers. Supabase Free dùng kết nối riêng của Owner, không ghi định danh tài khoản vào Git. Không can thiệp dịch vụ thật nếu chưa được duyệt.

## Đọc và chạy lại

Đọc AGENTS.md, README.md, CHECKPOINT.md, docs/MASTER-PROMPT.md, NEXT.md và R02-*.md trong docs, docs/R03.md, docs/R04.md, docs/R08-QA.md, docs/R09-QA.md, docs/R10-QA.md, docs/R11-QA.md, docs/R12-QA.md, evidence, toàn bộ src, web, tests, scripts, infra, package.json và lock của từng thư mục. Xem hồ sơ R00 nếu có, R01 bằng git show, upstream lib/ziwei, giấy phép và tài liệu release. R00 không có trong clone trước. Không sửa upstream. QA upstream chạy trong clone riêng checkout SHA gốc, npm ci --ignore-scripts --no-fund --no-audit, npm run typecheck, npm test. Cần thư mục .git cho neutral-naming.

Trong zivyra/ dùng Node 24.22.3 hoặc tương thích, Playwright Python và Chromium. Chạy npm ci --ignore-scripts --no-fund --no-audit, npm audit, bash scripts/local-qa.sh rồi timeout 80 python -u scripts/pwa-qa.py. Trong infra/ chạy npm ci với cùng cờ, npm test và npm audit. Chỉ chạy thủ công cục bộ. So SHA dist với evidence/r12/dist.log trong cùng môi trường. Đối chiếu số liệu trước là 102/102, 2/2 SQL và adapter, 27/27 lệnh upstream, 3 viewport Chromium thật ở chế độ headless. Không coi số liệu cũ là lần chạy mới.

## Công việc ưu tiên tiếp theo

1. Bắt đầu R13 ngay sau kiểm tra. Tập trung dữ liệu có sẵn bên trong zivyra/. Không lấy dữ liệu lớn hoặc thay mẫu gốc. Dùng tests/fixtures/vn.json, horoscope.json và published.mjs. R11 đã chạy 2.400 ca dân sự, 24 biến thể giờ Tý quy về ba ngày Python, 15.150 lượt giờ mặt trời gồm 900 lượt HOLD. Giới hạn UTC+7 giai đoạn 1976–2050. Tiếp tục lập bảng đối chiếu đầy đủ theo can năm và chính sách nhuận, tách chênh lệch do tháng và do bảng tứ hóa. Mẫu 15/6/2012 giờ Thìn giữ tháng 4 nhuận khác với split. Giữ HOLD chuyên gia, không sinh đáp án từ engine cần kiểm tra.
2. R09 đã so 28 ca Python doanguyen/lasotuvi ace8379a3ea033674e8a9096f5b98a9e2041eace với littleduckcoding/horoscope 16b26221bd385c970f6dc17b55841da202c69216. Xem docs/R09-QA.md, kiểm 100 ca và 2.040 vị trí lưu tinh bằng fixtures, tái tạo bằng scripts/reference-horoscope.py với clone sạch. Hai nguồn đảo Thai và Dưỡng ở 28 ca, khác tứ hóa 4 ca và Mệnh, Thân 1 ca nhuận. Tách bảng so sánh khỏi hồ sơ chính, giữ MIT và Apache-2.0. Không chốt trường phái thay chuyên gia.
3. R12 đã đưa chỉ mục cục bộ vào SQLite tích hợp Node, chưa nối vào trình duyệt. Đọc src/offline-index.mjs, tests/index.test.mjs, scripts/bench.mjs. Chạy node scripts/bench.mjs và node scripts/bench.mjs --grid. Thử giới hạn đĩa, gián đoạn trước lô đầu, chuyển bản và quay lui an toàn trên dữ liệu tổng hợp. Không dùng khóa thử cho lá số thật. Đọc lại final-edition của Renhuai123/ziwei-doushu, MANIFEST.json, SHA256SUMS.txt, query-offline.mjs trước thao tác. Đã kiểm 3 tệp nhỏ và chỉ mục lịch, chưa tải 60 shard. node scripts/release-qa.mjs DIR chạy với bốn tệp này, node scripts/bench.mjs dùng fixture tổng hợp. Không thực thi CLI ngoài. Kiểm quyền từng trường, giữ attribution, tách trích dẫn hạn chế. Xác minh dung lượng, xin quyết định Owner nếu tài nguyên miễn phí không đủ. Không tải cả 38.58 GB, không giải nén 2.362 TB. Chỉ benchmark shard thật sau khi đủ quyền. Không tra gần đúng, không thay bằng kho rút gọn, không commit payload.
4. Tách lõi, tri thức, luận giải và mọi lớp AI tương lai. Mở rộng phụ tinh, cách cục và chương tiếng Việt có nguồn duyệt, không tuyên bố dự báo chắc chắn. Hoàn thiện UX di động, thử cài PWA, thử nâng phiên bản trên thiết bị vật lý sau ba vòng Chromium cục bộ đạt ở R10, trợ năng, export đầy đủ nếu cần. RLS hiện chỉ thử trong PGlite mô phỏng Auth. Chưa xác minh hạ tầng thật, chưa nghiệm thu chuyên môn.
5. Triển khai các hạng mục khả thi trước, không dừng chỉ lập kế hoạch. Giữ HOLD khác, ghi nhận PASS/FAIL theo bằng chứng. Commit theo mốc, kèm danh sách tệp, SHA/tree/parent, log build/test và diff. Kiểm tra remote trước tuyên bố push. Cập nhật các tệp bàn giao và evidence khi dừng.

## Luôn bàn giao

Gửi một prompt độc lập để phiên mới tiếp tục, báo cáo tiến độ và tài nguyên bằng tiếng Việt với phần đã làm, PASS, FAIL nếu có, WAIT và nguyên nhân HOLD. Cập nhật CHECKPOINT.md, SESSION-RECOVERY.md, docs/MASTER-PROMPT.md, evidence, báo cáo QA. Ghi rõ từng mốc Git và log, build, push, deploy, nghiệm thu, việc chưa làm và bước kế tiếp. Không bật tự động hóa.

Số liệu R12 để đối chiếu lại gồm build 981.468 byte, audit 0 ở hai lockfile, 4/66 tệp thật đã kiểm SHA bằng bản lưu sẵn, 0/60 shard. Kho nén 38.577.854.830 byte vượt ổ trống 6,33 GiB khi đo. Đã dừng tiến trình lập chỉ mục thử ở dòng 47, dùng lại 40 dòng và khôi phục đủ 100. 8.640 khóa benchmark xoay vòng 100 mẫu, không phải 8.640 lá số chuẩn độc lập. Chưa phát sinh phí, chưa deploy, chưa đủ điều kiện RC.
