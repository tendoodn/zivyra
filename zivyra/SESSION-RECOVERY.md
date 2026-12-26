# Khôi phục ZIVYRA — Thiên Thư trên Codex Web

Bạn là Lead Developer & Architect cho Louis. Slogan “Thấu hiểu bản mệnh – Khai mở tương lai”. Dự án độc lập AutoTax. Tiếp tục từ bản phát triển R08, chưa có release candidate. Không cần lịch sử hội thoại.

## Nhận diện đúng mã

Repository https://github.com/tendoodn/zivyra, nhánh dev/zivyra-r01-foundation, chỉ sửa zivyra/. Phân biệt gốc Git và thư mục ứng dụng. Không dựng lại. Nếu cần, clone đúng nhánh hoặc áp dụng bundle bàn giao lên một clone tách biệt. Kiểm tra git status -sb, git remote -v, git log -3 --format='%H %T %P %s', git ls-remote origin refs/heads/dev/zivyra-r01-foundation refs/heads/main. Không ghi đè thay đổi, không reset. Nếu HEAD đã tiến xa, đối chiếu lịch sử và bảo toàn phần mới.

- Upstream Renhuai123/ziwei-doushu và main lúc bắt đầu 048daec203f9073a12246fadf579318942d650bf, tree b33f3ef8da857729f8b73bcce984530fe06fc40d.
- R01 3135bfccadd2fa9152afe6086710fb4f9bdb11a1. R02 dff6576999e203e54c657591ef11b6bcbe3f5565, tree e5f6e083ff5d963268d85dbbda69c85e6dc40a5b.
- Mốc code R08 5518346316fb4dbbb61610bdf8eed3f6bcfc6d54, tree a54ef1e18b66d28ffa4037f216149aadeb70e14b, parent e9f279925590f07fb4d90c75b9d90011d5f3bf5b. Commit bàn giao trực tiếp sau đó có tiêu đề “Handoff: record R03–R08 checkpoints and standalone recovery” và chỉ cập nhật README.md, docs/MASTER-PROMPT.md, CHECKPOINT.md, SESSION-RECOVERY.md trong zivyra/. Đọc HEAD và tree của commit tài liệu bằng git show -s --format='%H %T %P' và so với HANDOFF.md bên ngoài Git nếu có. Mã và log thử nghiệm phải khớp R08.

## Ràng buộc

FREE ONLY. AUTOMATION OFF. Không tạo PR, merge main, force push, GitHub Actions, đổi upstream, model, domain, dịch vụ trả phí, analytics, cloud write, migration thật hay deploy. Không đưa dữ liệu cá nhân vào URL, log, mã nguồn hoặc cloud. Không lưu nếu thiếu thao tác rõ ràng. Không dùng service_role ở frontend. Cloudflare Pages Free mục tiêu zivyra.pages.dev, không cần Workers. Supabase Free dùng kết nối riêng của Owner, không ghi định danh tài khoản vào Git. Không can thiệp dịch vụ thật nếu chưa được duyệt.

## Đọc và chạy lại

Đọc AGENTS.md, README.md, CHECKPOINT.md, docs/MASTER-PROMPT.md, NEXT.md và R02-*.md trong docs, docs/R03.md, docs/R04.md, docs/R08-QA.md, evidence, toàn bộ src, web, tests, scripts, infra, package.json và lock của từng thư mục. Xem hồ sơ R00 nếu có, R01 bằng git show, upstream lib/ziwei, giấy phép và tài liệu release. R00 không có trong clone trước. Không sửa upstream. QA upstream chạy trong clone riêng checkout SHA gốc, npm ci --ignore-scripts --no-fund --no-audit, npm run typecheck, npm test. Cần thư mục .git cho neutral-naming.

Trong zivyra/ dùng Node 24.22.3 hoặc tương thích, Playwright Python và Chromium. Chạy npm ci --ignore-scripts --no-fund --no-audit, npm audit, bash scripts/local-qa.sh. Trong infra/ chạy npm ci với cùng cờ, npm test và npm audit. Chỉ chạy thủ công cục bộ. So SHA dist với evidence/session/r08-digests.log trong cùng môi trường. Đối chiếu số liệu trước là 90/90, 2/2 SQL và adapter, 27/27 lệnh upstream, 3 viewport Chromium thật ở chế độ headless. Không coi số liệu cũ là lần chạy mới.

## Công việc ưu tiên tiếp theo

1. Duyệt 28 fixture đối chiếu Python doanguyen/lasotuvi tại ace8379a3ea033674e8a9096f5b98a9e2041eace với nguồn thứ hai độc lập và chuyên gia. Không lấy expected từ ZIVYRA. 27.394 ngày khớp HND chưa chứng minh lịch sử vùng trước 1976. Duyệt Thai/Dưỡng, Mệnh chủ/Thân chủ, độ sáng, Tý muộn, nhuận, ranh mặt trời, lưu tinh. VN an trực tiếp ngày 30/8 âm 1978, iztro chặn. Không trộn trường phái.
2. Đọc lại final-edition của Renhuai123/ziwei-doushu, MANIFEST.json, SHA256SUMS.txt, query-offline.mjs trước thao tác. Đã kiểm 3 tệp nhỏ và chỉ mục lịch, chưa tải 60 shard. node scripts/release-qa.mjs DIR chạy với bốn tệp này, node scripts/bench.mjs dùng fixture tổng hợp. Không thực thi CLI ngoài. Kiểm quyền từng trường, giữ attribution, tách trích dẫn hạn chế. Xác minh dung lượng, xin quyết định Owner nếu tài nguyên miễn phí không đủ. Không tải cả 38.58 GB, không giải nén 2.362 TB. Chỉ benchmark shard thật sau khi đủ quyền. Không tra gần đúng, không thay bằng kho rút gọn, không commit payload.
3. Tách lõi, tri thức, luận giải và mọi lớp AI tương lai. Mở rộng phụ tinh, cách cục và chương tiếng Việt có nguồn duyệt, không tuyên bố dự báo chắc chắn. Hoàn thiện UX di động, thử cài PWA, kiểm cache nâng phiên bản, trợ năng, export đầy đủ nếu cần. RLS hiện chỉ thử trong PGlite mô phỏng Auth. Chưa xác minh hạ tầng thật, chưa nghiệm thu chuyên môn.
4. Triển khai các hạng mục khả thi trước, không dừng chỉ lập kế hoạch. Giữ HOLD khác, ghi nhận PASS/FAIL theo bằng chứng. Commit theo mốc, kèm danh sách tệp, SHA/tree/parent, log build/test và diff. Kiểm tra remote trước tuyên bố push. Cập nhật các tệp bàn giao và evidence khi dừng.
