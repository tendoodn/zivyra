# ZIVYRA — Checkpoint R03–R12

Repository https://github.com/tendoodn/zivyra · nhánh dev/zivyra-r01-foundation · ứng dụng zivyra/.

**Mới nhất · R12** [Tiến độ và tài nguyên](docs/R12-QA.md) · [Giờ Tý và đối chiếu trường phái](docs/R11-QA.md) · [Prompt R13](SESSION-RECOVERY.md). Hai mốc mới ở cuối tệp. Từng bản diff kèm gói bàn giao.

Mốc đầu R02 dff6576999e203e54c657591ef11b6bcbe3f5565, tree e5f6e083ff5d963268d85dbbda69c85e6dc40a5b. Đã commit cục bộ các mốc bên dưới. Đối chiếu trạng thái push trong HANDOFF.md ngoài Git hoặc git ls-remote. Chưa deploy, chưa có RC. [QA, quyết định và hạng mục còn lại](docs/R08-QA.md) · [Khôi phục](SESSION-RECOVERY.md). Các patch kèm gói bàn giao theo tên RNN.patch. Lấy lại diff ở gốc Git bằng git diff --binary PARENT HEAD -- zivyra/. Mỗi mốc test/build PASS ở phạm vi nêu, nghiệm thu tổng thể HOLD.

## R03 · 20 tệp

An sao Việt trực tiếp và quy ước giờ riêng. PASS 85 test. HOLD nguồn chuẩn độc lập ngoài bản Python, sai khác trường phái và lịch sử vùng. Tiếp tục thẩm định.

- HEAD `d68498fcdf1fa5f3225ca9e40afe2d731af5aff2`
- Tree `46ec30650996766ab2391ac1d029c6e2748ba3c6`
- Parent `dff6576999e203e54c657591ef11b6bcbe3f5565`
- [Test](evidence/session/r03-test.log) · [Build](evidence/session/r03-build.log) · R03.patch

Tệp thay đổi trong zivyra/

- `docs/R03.md`
- `docs/lasotuvi-MIT.txt`
- `evidence/session/baseline.log`
- `evidence/session/calendar.log`
- `evidence/session/r03-build.log`
- `evidence/session/r03-test.log`
- `evidence/session/r03-tz.log`
- `evidence/session/timezone.log`
- `evidence/session/upstream-archive.log`
- `scripts/build.mjs`
- `scripts/check-calendar.mjs`
- `scripts/determinism.mjs`
- `scripts/reference-vn.py`
- `src/engine.mjs`
- `src/solar-clock.mjs`
- `src/vn-profile.mjs`
- `src/vn-tables.mjs`
- `tests/fixtures/vn.json`
- `tests/vn.test.mjs`
- `web/labels.mjs`

## R04 · 9 tệp

Chỉ mục Zstd có giới hạn, truy vấn chính xác. PASS 87 test. HOLD 60 shard. Cần duyệt quyền trích dẫn và dung lượng trước thử shard.

- HEAD `c45c79756023a32d9c2177be867bbd6ea578a95b`
- Tree `81d7241883527928fd8a7b167f0a6b5c5b45b462`
- Parent `d68498fcdf1fa5f3225ca9e40afe2d731af5aff2`
- [Test](evidence/session/r04-test.log) · [Build](evidence/session/r04-build.log) · R04.patch

Tệp thay đổi trong zivyra/

- `docs/R04.md`
- `evidence/session/r04-bench.log`
- `evidence/session/r04-build.log`
- `evidence/session/r04-index.log`
- `evidence/session/r04-test.log`
- `scripts/bench.mjs`
- `scripts/release-qa.mjs`
- `src/offline-index.mjs`
- `tests/index.test.mjs`

## R05 · 5 tệp

Luận giải cơ bản tự biên soạn, không AI. PASS 88 test. HOLD duyệt thuật ngữ. Mở rộng tổ hợp và phụ tinh.

- HEAD `440399272e98ade85e6222fb295b7f290d8daab1`
- Tree `7c901a4e3c33ffd83b62c856d80d8253d32c33a6`
- Parent `c45c79756023a32d9c2177be867bbd6ea578a95b`
- [Test](evidence/session/r05-test.log) · [Build](evidence/session/r05-build.log) · R05.patch

Tệp thay đổi trong zivyra/

- `evidence/session/r05-build.log`
- `evidence/session/r05-test.log`
- `src/interpretation.mjs`
- `src/knowledge.mjs`
- `tests/reading.test.mjs`

## R06 · 16 tệp

Bàn số, lưu tùy chọn, ghim so sánh, PNG/PDF và offline. PASS 88 test và 3 viewport. HOLD cài PWA và thử thiết bị thật.

- HEAD `6dd4bb5bcd403695710a7514af12073a17ca2c8e`
- Tree `0bdf42c6f001f07fdaeeee97dc4e8fb671fce517`
- Parent `440399272e98ade85e6222fb295b7f290d8daab1`
- [Test](evidence/session/r06-test.log) · [Build](evidence/session/r06-build.log) · R06.patch

Tệp thay đổi trong zivyra/

- `.gitignore`
- `evidence/session/r06-browser.log`
- `evidence/session/r06-build.log`
- `evidence/session/r06-test.log`
- `evidence/session/verified-upstream.log`
- `scripts/browser-qa.py`
- `scripts/build.mjs`
- `web/_headers`
- `web/app.mjs`
- `web/export.mjs`
- `web/icon.svg`
- `web/index.html`
- `web/library.mjs`
- `web/manifest.webmanifest`
- `web/styles.css`
- `web/sw.js`

## R07 · 9 tệp

SQL dự thảo chỉ cho giao diện, adapter opt-in. PASS 88 test và 2 kiểm tra riêng. HOLD kết nối, Auth thật và mọi thao tác từ xa.

- HEAD `e9f279925590f07fb4d90c75b9d90011d5f3bf5b`
- Tree `262a3192bfa52bd363950c6aad1606bf617e2407`
- Parent `6dd4bb5bcd403695710a7514af12073a17ca2c8e`
- [Test](evidence/session/r07-test.log) · [Build](evidence/session/r07-build.log) · R07.patch

Tệp thay đổi trong zivyra/

- `evidence/session/r07-build.log`
- `evidence/session/r07-rls.log`
- `evidence/session/r07-test.log`
- `infra/README.md`
- `infra/package-lock.json`
- `infra/package.json`
- `infra/preferences.draft.sql`
- `infra/preferences.mjs`
- `infra/rls.test.mjs`

## R08 · 46 tệp

Ghim i18next đã vá, kiểm build và riêng tư. PASS 90 test và 2 kiểm tra riêng. HOLD phát hành. Cần xử lý các cổng ở QA trước RC.

- HEAD `5518346316fb4dbbb61610bdf8eed3f6bcfc6d54`
- Tree `a54ef1e18b66d28ffa4037f216149aadeb70e14b`
- Parent `e9f279925590f07fb4d90c75b9d90011d5f3bf5b`
- [Test](evidence/session/r08-test.log) · [Build](evidence/session/r08-build.log) · R08.patch

Tệp thay đổi trong zivyra/

- `docs/R08-QA.md`
- `evidence/session/r06-harness-initial.log`
- `evidence/session/r08-audit-before.log`
- `evidence/session/r08-browser.log`
- `evidence/session/r08-build.log`
- `evidence/session/r08-cross.log`
- `evidence/session/r08-digests.log`
- `evidence/session/r08-extra.log`
- `evidence/session/r08-pdf.log`
- `evidence/session/r08-test.log`
- `evidence/session/r08-upgrade.log`
- `evidence/session/r08-verification.log`
- `infra/README.md`
- `infra/preferences.draft.sql`
- `infra/preferences.mjs`
- `infra/rls.test.mjs`
- `package-lock.json`
- `package.json`
- `scripts/bench.mjs`
- `scripts/browser-qa.py`
- `scripts/build.mjs`
- `scripts/check-calendar.mjs`
- `scripts/compare-profiles.mjs`
- `scripts/determinism.mjs`
- `scripts/local-qa.sh`
- `scripts/reference-digest.mjs`
- `scripts/release-qa.mjs`
- `scripts/solar-qa.mjs`
- `scripts/verify-dist.mjs`
- `src/engine.mjs`
- `src/interpretation.mjs`
- `src/knowledge.mjs`
- `src/offline-index.mjs`
- `src/solar-clock.mjs`
- `src/vn-profile.mjs`
- `src/vn-tables.mjs`
- `tests/index.test.mjs`
- `tests/reading.test.mjs`
- `tests/vn.test.mjs`
- `web/app.mjs`
- `web/export.mjs`
- `web/index.html`
- `web/labels.mjs`
- `web/library.mjs`
- `web/styles.css`
- `web/sw.js`

## R09 · 17 tệp

Đối chiếu hai nguồn Việt, 100 ca và 2.040 vị trí lưu tinh. Tách trường phái. WAIT thẩm định các khác biệt. Tiếp theo bảo vệ thao tác sửa thông tin và offline. PASS 94/94, hai lần build, Chromium ba kích thước. Nghiệp vụ, toàn kho, cloud và phát hành HOLD. Chưa deploy.

- HEAD `388353964beda19ad62a80d3ac6b91023c15bf77`
- Tree `b317a830f57d96a6f0862464a79c8beea0794fac`
- Parent `35fc6fb7273dff9af9eb7d8657fa9c85de7e0f2d`
- [Test và build](evidence/r09/verification.log) · [SHA build](evidence/r09/dist.log) · [QA và quyết định](docs/R09-QA.md) · R09.patch

Tệp thay đổi trong zivyra/

- `docs/R09-QA.md`
- `docs/horoscope-Apache-2.0.txt`
- `evidence/r09/baseline.log`
- `evidence/r09/dist.log`
- `evidence/r09/horoscope.log`
- `evidence/r09/index.log`
- `evidence/r09/verification.log`
- `scripts/browser-qa.py`
- `scripts/build.mjs`
- `scripts/reference-horoscope.py`
- `scripts/verify-dist.mjs`
- `src/horoscope-reference.mjs`
- `src/vn-profile.mjs`
- `tests/fixtures/horoscope.json`
- `tests/horoscope.test.mjs`
- `web/app.mjs`
- `web/index.html`

## R10 · 13 tệp

Ẩn kết quả cũ, hủy Worker khi sửa, giữ ghim. Cập nhật PWA theo phạm vi và chờ đóng các thẻ. 3/3 vòng nâng cấp cục bộ PASS. WAIT thiết bị thật. Tiếp theo thử giờ Tý và phục hồi chỉ mục tổng hợp. PASS 94/94, hai lần build, Chromium ba kích thước. Nghiệp vụ, toàn kho, cloud và phát hành HOLD. Chưa deploy.

- HEAD `5235edd2580fbf4188e43fe6f0ae077d40eb8ec0`
- Tree `140322b07efa74cf136c1015401a5f8181eb319b`
- Parent `388353964beda19ad62a80d3ac6b91023c15bf77`
- [Test và build](evidence/r10/verification.log) · [SHA build](evidence/r10/dist.log) · [QA và quyết định](docs/R10-QA.md) · R10.patch

Tệp thay đổi trong zivyra/

- `docs/R10-QA.md`
- `evidence/r10/dist.log`
- `evidence/r10/harness-initial.log`
- `evidence/r10/harness-second.log`
- `evidence/r10/pwa.log`
- `evidence/r10/resources.log`
- `evidence/r10/upstream.log`
- `evidence/r10/verification.log`
- `scripts/browser-qa.py`
- `scripts/pwa-qa.py`
- `web/app.mjs`
- `web/index.html`
- `web/sw.js`

## Bàn giao tài liệu sau R10

Commit con trực tiếp của R10 chỉ sửa AGENTS.md, README.md, docs/MASTER-PROMPT.md, SESSION-RECOVERY.md và CHECKPOINT.md. Không thay đổi tệp chạy. Xem SHA, tree, parent và xác minh remote trong HANDOFF.md đính kèm hoặc dùng git log -1 --format='%H %T %P' sau khi khôi phục. Bản diff gộp R09–R10 gồm cả tài liệu.

## R11 · 15 tệp

PASS 99/99. Kiểm tra giờ Tý, giao tháng và năm, nhuận, hiệu chỉnh mặt trời và sao mang hóa. Giữ riêng hai nguồn. WAIT chuyên gia và lịch sử vùng. Tiếp theo thử phục hồi chỉ mục. Hai lần build 9/9 tệp trùng, 981.468 byte. Chromium 1440, 768, 360 và PWA. Chưa deploy, chưa RC. HOLD nghiệp vụ, dữ liệu và dịch vụ thật.

- HEAD `b2b227bacc0d0f988890434c1a5db45abddc753c`
- Tree `0a283393974d7ead9e17fef327ab65232f6e401f`
- Parent `d432cc8897dae91093d712a7d4d2729e08c19c3e`
- [Test và build](evidence/r11/verification.log) · [SHA build](evidence/r11/dist.log) · [QA và quyết định](docs/R11-QA.md) · R11.patch

Tệp thay đổi trong zivyra/

- `docs/R11-QA.md`
- `evidence/r11/baseline.log`
- `evidence/r11/browser-initial.log`
- `evidence/r11/dist.log`
- `evidence/r11/pwa.log`
- `evidence/r11/verification.log`
- `scripts/browser-qa.py`
- `src/horoscope-reference.mjs`
- `tests/boundaries.test.mjs`
- `tests/fixtures/published.mjs`
- `tests/horoscope.test.mjs`
- `tests/vn.test.mjs`
- `web/app.mjs`
- `web/index.html`
- `web/styles.css`

## R12 · 11 tệp

PASS 102/102 và 2/2 infra. Chỉ mục SQLite có phục hồi, tra đủ 8.640 khóa mô phỏng. WAIT quyền, dung lượng và benchmark shard thật. Tiếp theo thử giới hạn đĩa và chuyển phiên bản. Hai lần build 9/9 tệp trùng, 981.468 byte. Chromium 1440, 768, 360 và PWA. Chưa deploy, chưa RC. HOLD nghiệp vụ, dữ liệu và dịch vụ thật.

- HEAD `9c75263101f272f9a3e0be34b8f4ed9a7dd9a23b`
- Tree `b624512bcce10f849fdc9642a7dc1c001ab95df4`
- Parent `b2b227bacc0d0f988890434c1a5db45abddc753c`
- [Test và build](evidence/r12/verification.log) · [SHA build](evidence/r12/dist.log) · [QA và quyết định](docs/R12-QA.md) · R12.patch

Tệp thay đổi trong zivyra/

- `docs/R12-QA.md`
- `evidence/r12/catalog.log`
- `evidence/r12/dist.log`
- `evidence/r12/fixtures.log`
- `evidence/r12/pwa.log`
- `evidence/r12/resources.log`
- `evidence/r12/upstream.log`
- `evidence/r12/verification.log`
- `scripts/bench.mjs`
- `src/offline-index.mjs`
- `tests/index.test.mjs`

## Bàn giao tài liệu sau R12

Commit con trực tiếp cập nhật README.md, CHECKPOINT.md, SESSION-RECOVERY.md, docs/MASTER-PROMPT.md và docs/R04.md. Xem SHA cuối, tree, parent, log push, tệp thay đổi, patch rời và gộp trong HANDOFF.md kèm gói. Mốc đầu phiên là d432cc8897dae91093d712a7d4d2729e08c19c3e, tree bd18a7f3b94b9da778c58baaf51ed2e1e24ac868.
