# Khôi phục ZIVYRA — Thiên Thư trên Codex Web

Bạn là Lead Developer & Architect cho Louis. Slogan “Thấu hiểu bản mệnh – Khai mở tương lai”. Dự án độc lập AutoTax. Tiếp tục từ bản phát triển R24, bắt đầu R25, chưa có release candidate. Không cần lịch sử hội thoại.

## Mốc hiện hành

R24 · HEAD 29039033baeacf1b8d32fd7be700d5c3bd370858 · Tree 90db593c8f55c173048772b23bd62bcc3c983285 · Parent 98d7ffd06ba1138eec5096cb9b4396c9b2531857

Mốc trước R23 · HEAD 98d7ffd06ba1138eec5096cb9b4396c9b2531857 · Tree 976a464a945209728aa817a7271eb69147aec46b · Parent 725d2bcfd62f8d23741b0b5ba76e44b14b9bef22.

Commit kế tiếp “Handoff: record R24 and resume R25” chỉ sửa bốn tệp Markdown. Kiểm tra HEAD, Tree, Parent trong PROMPT-R25.md hoặc đối chiếu git log -2 --format='%H %T %P %s' và git diff --name-only HEAD^ HEAD. Đọc docs/R24-QA.md, evidence/r24 và diff trước khi sửa. Nếu có commit mới hơn phải giữ lại và xác minh.

Giữ R00–R24, nền sao, chữ Việt, tên và lời nhà chỉ ở máy, xem năm theo Tết UTC+7 tại lúc lập, ba sách, Bát Tự theo tiết, phiếu xăm PDF. Bảng Tứ Hóa Toàn Thư là lớp đối chiếu. Không sửa dữ liệu gốc lasotuvi. Giữ 17 nguồn R24 theo mã băm, ví dụ trong tests/r24.test.mjs và danh mục ở báo cáo. Không thu thập website Huyền Cơ, không công bố bài của người khác hoặc khẳng định đã kiểm mọi ấn bản.

## Nhận diện đúng mã

Repository https://github.com/tendoodn/zivyra, nhánh dev/zivyra-r01-foundation, chỉ sửa zivyra/. Phân biệt gốc Git và thư mục ứng dụng. Không dựng lại. Nếu cần, clone đúng nhánh hoặc áp dụng bundle bàn giao lên một clone tách biệt. Kiểm tra git status -sb, git remote -v, git log -3 --format='%H %T %P %s', git ls-remote origin refs/heads/dev/zivyra-r01-foundation refs/heads/main. Không ghi đè thay đổi, không reset. Nếu HEAD đã tiến xa, đối chiếu lịch sử và bảo toàn phần mới.

- Upstream Renhuai123/ziwei-doushu và main lúc bắt đầu 048daec203f9073a12246fadf579318942d650bf, tree b33f3ef8da857729f8b73bcce984530fe06fc40d.
- R01 3135bfccadd2fa9152afe6086710fb4f9bdb11a1. R02 dff6576999e203e54c657591ef11b6bcbe3f5565, tree e5f6e083ff5d963268d85dbbda69c85e6dc40a5b.
- Bàn giao R08 35fc6fb7273dff9af9eb7d8657fa9c85de7e0f2d, tree 29ee5935961bb136b206fa5a5a120242a576d8c8. R09 388353964beda19ad62a80d3ac6b91023c15bf77.
- Mốc bàn giao R10 d432cc8897dae91093d712a7d4d2729e08c19c3e, tree bd18a7f3b94b9da778c58baaf51ed2e1e24ac868. R11 b2b227bacc0d0f988890434c1a5db45abddc753c.
- Bàn giao R12 6ea32cc3b8516d5302f3b7b171d7f2fd2255cd00, tree ebe5263dc3a5fcda8da4f374e38bd15fe4ab4b77, parent 9c75263101f272f9a3e0be34b8f4ed9a7dd9a23b.
- R13 ca9d786509000e9314aa6cc1f20be162054977b6, R14 2e8b2aa59d7e035ef3b37ec86c9bb41741421c7a, R15 f0196a525d7e4f082c1eb1d1ecc6fccc6b0b85c6.
- Bàn giao R16 b180a053fb9077ed1e32e741daa83b2b0fa5ac25, tree 96a55a922763d6bccc6db4301eda62ff0e22fa3a, parent 6e92ee9e4f3ef431f045212d4ea3e5a53f253cf5.
- Bàn giao R17 1dd27d97772912648cd44eac0f50bf84df259683, tree bfefd630cbc1735d05cc78ea233bfe92bf3660b3, parent 521a6459bc16ebf60d8561725e6b192b9876cb1c.
- Bàn giao R18 2e7a6b5cedeedd4b6cbec2401dbf25fdb18b5e79, tree bc29c9a12a33c7df6f257c6d1f05b34fe433c5ba, parent 8bb2a2a07aad79d7242a19a7550c0ad87fe0fc9c.
- Bàn giao R19 cce039f9de9016d144e31bcab593f58ae05e8c26, tree e44e621a9b4c729af0ab8f00dc10dbad09881846, parent e8d29cccb840c0012d7a8929f333b6ad55477e75.
- Bàn giao R20 00757e74f004028fff9401f816492e0717dbcf7e, tree d105d130b86e2f94c7831e9c7b78c91a6127811f, parent 6f207c72647379480a9fcc57a82d9ab3537f3bbf.
- Mốc code R21 1ff9af2608308f1ddac3a7ac4102e24b93e93e67, tree 6b231f38d23bbe444213a0fa77e624bcb7104fca, parent 00757e74f004028fff9401f816492e0717dbcf7e. Commit bàn giao kế tiếp có tiêu đề “Handoff: record R21 evidence and standalone R22 recovery”. Chỉ sửa README.md, CHECKPOINT.md, SESSION-RECOVERY.md, docs/MASTER-PROMPT.md. Đối chiếu SHA với HANDOFF.md hoặc git log và git diff --name-only HEAD^ HEAD. Bảo toàn mọi mốc mới hơn.
- Phiên R21 kiểm typecheck và 27 lệnh ở 048daec. Dùng clone riêng và lock tương ứng.

## Trạng thái tên miền và giao diện

https://zivyra.pages.dev/ là bản thử Pages Direct Upload R24 · e0bbd1dd-3dd7-450c-81e5-5bde0185697f. Bản trước R23 · e488f776-ee13-454a-ba20-d6b1751190a5. Giữ chín tệp shell PWA và duy nhất đường /api/gieo-que nhận POST trống cùng nguồn, trả 18 mặt xu và thời gian. Không gửi câu hỏi, dữ liệu sinh, biển hoặc SIM. Giữ chế độ ngoại tuyến tự chọn, không tự gieo lại. Phê duyệt của Louis áp dụng riêng R24. Không tự cập nhật cloud ở R25.

## Ràng buộc

FREE ONLY. AUTOMATION OFF. Không tạo PR, merge main, force push, GitHub Actions, đổi upstream, model, domain, dịch vụ trả phí, analytics, cloud write, migration thật hay deploy. Không đưa dữ liệu cá nhân vào URL, log, mã nguồn hoặc cloud. Không lưu nếu thiếu thao tác rõ ràng. Không dùng service_role ở frontend. Cloudflare Pages Free đã có bản thử ở zivyra.pages.dev, không cần Workers. Supabase Free dùng kết nối riêng của Owner, không ghi định danh tài khoản vào Git. Không can thiệp dịch vụ thật nếu chưa được duyệt.

## Đọc và chạy lại

Đọc AGENTS.md, README.md, CHECKPOINT.md, docs/MASTER-PROMPT.md, NEXT.md và R02-*.md trong docs, docs/R03.md, docs/R04.md, docs/R08-QA.md, docs/R09-QA.md, docs/R10-QA.md, docs/R11-QA.md, docs/R12-QA.md, docs/R13-QA.md, docs/R14-QA.md, docs/R15-QA.md, docs/R16-QA.md, docs/R17-QA.md, docs/R18-QA.md, docs/R19-QA.md, docs/R20-QA.md, docs/R21-QA.md, docs/R22-QA.md, docs/R23-QA.md, docs/R24-QA.md, evidence, toàn bộ pages, src, web, tests, scripts, infra, package.json và lock của từng thư mục. Xem hồ sơ R00 nếu có, R01 bằng git show, upstream lib/ziwei, giấy phép và tài liệu release. R00 không có trong clone trước. Không sửa upstream. QA upstream chạy trong clone riêng checkout SHA gốc, npm ci --ignore-scripts --no-fund --no-audit, npm run typecheck, npm test. Cần thư mục .git cho neutral-naming.

Trong zivyra/ dùng Node 24.22.3 hoặc tương thích, Playwright Python và Chromium. Chạy npm ci --ignore-scripts --no-fund --no-audit, npm audit, bash scripts/local-qa.sh rồi timeout 180 python -u scripts/pwa-qa.py. Trong infra/ chạy npm ci với cùng cờ, npm test và npm audit. Chỉ chạy thủ công cục bộ. So SHA dist với evidence/r24/dist.log trong cùng môi trường. Đối chiếu số liệu trước là 222/222, 2/2 SQL và adapter, 27/27 lệnh upstream, 3 viewport Chromium thật ở chế độ headless. Không coi số liệu cũ là lần chạy mới.

Sau khi build, chạy node scripts/reading-sources.mjs. Phục vụ riêng dist tại http://127.0.0.1:3000/ bằng node scripts/serve-pages.mjs, chạy trong zivyra/ với QA_DIR trỏ thư mục tạm mới và QA_URL trỏ localhost. Chạy python -u scripts/r24-qa.py, python -u scripts/books-qa.py, python -u scripts/reading-qa.py, python -u scripts/reading-examples.py và python -u scripts/year-offline-qa.py. Cần Chromium, Playwright Python và pdftotext. Kiểm thêm hình PDF A5 và phiếu xăm bằng pdftoppm. Không ghi ngày sinh thật.

## Công việc ưu tiên tiếp theo

R25 tiếp tục xác minh mốc tiết khí đúng phút, ngày đổi 0 giờ và trường hợp âm nhuận. Kiểm chứng độc lập tám cung Nạp Giáp, Tuần Không và cách đọc nhiều Dụng Thần. Đối chiếu đủ 64 quẻ với văn bản có quyền, giới hạn lời diễn giải vào phần đã dẫn. Xét thêm các biến thể Kim Lâu, mốc cung phi và tách lớp chấm ngày còn thiếu. Không tự bổ sung kết luận cát hung.

1. Bắt đầu R25 ngay sau xác minh và chạy lại QA. Giữ R00–R24, ưu tiên nguồn trong repo. R17 so 14 chính tinh, R18 so 14 phụ tinh, R19 so sáu sát tinh, R20 so Lộc Tồn và Bác Sĩ. R21 so vòng Thái Tuế, tách sao gốc và lưu tinh. Đọc docs/R21-QA.md, tests/fixtures/thai-tue.json và tests/thai-tue.test.mjs. Chạy python scripts/audit-thai-tue.py và python scripts/audit-context.py rồi so evidence/r21. Tái tạo bằng scripts/reference-minors.py với hai checkout sạch và --thai-tue.
   Tiếp tục vòng Tràng Sinh giữa hai nguồn Python. Xác minh Tràng Sinh và Trường Sinh, Thai và Dưỡng, định danh 39–50, cách khởi theo năm cục và chiều an theo giới tính và âm dương năm. Tách thay đổi Mệnh và Cục vì tháng hiệu dụng khỏi khác biệt trường phái. Giữ 213 ngày, cả hai giới, 60 can chi năm, 12 chi giờ, bốn chính sách, tháng thường và nhuận. Không lấy expected từ engine đang thử. Giữ đủ mẫu cũ.
   HOLD Hỏa Linh năm Sửu, Tỵ, Dậu, Khôi Việt can Canh khác cặp cung, Đinh Mậu Nhâm đảo chỗ. Xương Khúc khác độ sáng, Thiên Phủ thiếu một nguồn, Mệnh Thủy và Hỏa lục cục khác 12/212 mẫu R17 nằm trong 164/5.112 lượt R20. Đọc evidence/r21/expanded.log, context.log và evidence/r20/schools.log. Chờ nguồn chuyên môn độc lập. Bảo toàn UTC+7 Việt 1976–2050, HOLD lịch sử vùng, Tý và giờ thật sát ranh.
2. R09 đã so 28 ca Python doanguyen/lasotuvi ace8379a3ea033674e8a9096f5b98a9e2041eace với littleduckcoding/horoscope 16b26221bd385c970f6dc17b55841da202c69216. Xem docs/R09-QA.md, kiểm 100 ca và 2.040 vị trí lưu tinh bằng fixtures, tái tạo bằng scripts/reference-horoscope.py với clone sạch. Hai nguồn đảo Thai và Dưỡng ở 28 ca, khác tứ hóa 4 ca và Mệnh, Thân 1 ca nhuận. Tách bảng so sánh khỏi hồ sơ chính, giữ MIT và Apache-2.0. Không chốt trường phái thay chuyên gia.
3. R12 đã đưa chỉ mục cục bộ vào SQLite tích hợp Node, chưa nối vào trình duyệt. Đọc src/offline-index.mjs, tests/index.test.mjs, scripts/bench.mjs. Chạy node scripts/bench.mjs và node scripts/bench.mjs --grid. R15 đã kiểm giới hạn SQLite, gián đoạn lô đầu, chuyển bản và quay lui. R17 đã thử hai tiến trình cạnh tranh, SIGKILL, retry và dung lượng dự phòng. R18 đã thử A → B → A, generation bắt buộc khi chuyển từ phiên đang có, schema R17 đọc ở thế hệ 0. Đã kiểm journal nguyên và bản cắt còn 28 byte. R19 đã kiểm journal 24 đoạn, mất trang, sao lưu khi hai tiến trình tranh ghi và rollback ở thư mục độc lập. R20 kiểm ngắt giữa lúc sao chép bản thứ hai, nhận diện bản sao không hoàn tất, kiểm hạn mức, phân biệt thế hệ giữa các thư mục và tránh dọn nhầm bản còn dùng. Dùng reader.version để chuyển sau khi mở lại. R21 đã kiểm bản sao sau công bố, mười lỗi và rollback. R23 thử đổi thế hệ trong lúc verifySnapshot, giữ nguồn nguyên vẹn, thử hot journal bằng dữ liệu tổng hợp. Tránh ghi vào bản hỏng. Chỉ dùng mẫu tổng hợp trong thư mục tạm riêng. Không dùng khóa thử cho lá số thật. Đọc lại final-edition của Renhuai123/ziwei-doushu, MANIFEST.json, SHA256SUMS.txt, query-offline.mjs trước thao tác. Đã kiểm 3 tệp nhỏ và chỉ mục lịch, chưa tải 60 shard. node scripts/release-qa.mjs DIR chạy với bốn tệp này, node scripts/bench.mjs dùng fixture tổng hợp. Không thực thi CLI ngoài. Kiểm quyền từng trường, giữ attribution, tách trích dẫn hạn chế. Xác minh dung lượng, xin quyết định Owner nếu tài nguyên miễn phí không đủ. Không tải cả 38.58 GB, không giải nén 2.362 TB. Chỉ benchmark shard thật sau khi đủ quyền. Không tra gần đúng, không thay bằng kho rút gọn, không commit payload.
4. Tách lõi, tri thức, luận giải và mọi lớp AI tương lai. Sau R21 có 109 mục sao và dấu hóa, 32 cặp đồng cung, bảy cặp xung chiếu, bảy nhóm tam hợp và bảy cặp giáp cung có thể tra cứu ngoại tuyến. Giữ nhãn tự biên soạn, chờ thẩm định. Không coi tổ hợp hình học là kết luận thành cách. Mở rộng cách cục và chương tiếng Việt có nguồn duyệt, không tuyên bố dự báo chắc chắn. Hoàn thiện UX di động, thử cài PWA, thử nâng phiên bản trên thiết bị vật lý sau ba vòng Chromium cục bộ đạt ở R10, trợ năng, export đầy đủ nếu cần. RLS hiện chỉ thử trong PGlite mô phỏng Auth. Chưa xác minh Supabase thật, chưa nghiệm thu chuyên môn.
5. Triển khai các hạng mục khả thi trước, không dừng chỉ lập kế hoạch. Giữ HOLD khác, ghi nhận PASS/FAIL theo bằng chứng. Commit theo mốc, kèm danh sách tệp, SHA/tree/parent, log build/test và diff. Kiểm tra remote trước tuyên bố push. Cập nhật các tệp bàn giao và evidence khi dừng.

## Luôn bàn giao

Gửi một prompt độc lập để phiên mới tiếp tục, báo cáo tiến độ và tài nguyên bằng tiếng Việt với phần đã làm, PASS, FAIL nếu có, WAIT và nguyên nhân HOLD. Cập nhật CHECKPOINT.md, SESSION-RECOVERY.md, docs/MASTER-PROMPT.md, evidence, báo cáo QA. Ghi rõ từng mốc Git và log, build, push, deploy, nghiệm thu, việc chưa làm và bước kế tiếp. Không bật tự động hóa.

Số liệu lịch sử R21 cần kiểm lại gồm 5.112 lượt đối chiếu Thái Tuế, 20.448 lượt JS, 61.344 vị trí gốc trùng, 30.672 vị trí lưu tinh, không có độ sáng chung. Build R24 xem evidence/r24/dist.log, audit 0 ở hai lockfile. 27.394 ngày lịch, 4/66 tài sản đã kiểm từ bản lưu, 0/60 shard. Kho nén 38.577.854.830 byte vượt ổ trống khoảng 6 GB khi đo. Không kích hoạt dịch vụ trả phí. Đã có bản thử Pages, chưa đủ điều kiện RC. Giữ mọi HOLD.
