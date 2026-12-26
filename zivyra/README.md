# ZIVYRA R02 — Core & Application Foundation (candidate)
Independent Vietnamese Zi Wei Dou Shu application, Oriental Zen (Thiên Thư). This subdirectory is isolated from the upstream fork.
Baseline: upstream 048daec203f9073a12246fadf579318942d650bf; R01 development checkpoint 3135bfccadd2fa9152afe6086710fb4f9bdb11a1.

## Run locally
Node >=22, npm pinned lockfile. No GitHub Actions or hosting required.
```sh
cd zivyra
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run dataset:check
npm run build
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```
Open http://127.0.0.1:8080. The simple static server does not apply Cloudflare headers; for local CSP browser QA use scripts/browser-qa.py (Python Playwright and an installed Chromium, CHROMIUM_PATH optionally set). R02 serves locally without external APIs; a service worker/PWA and offline reload from a hosted origin are not implemented. Do not distribute dist as production.

## Implementation
- src/calendar-vn.mjs: independent astronomical civil-day conversion UTC+7 (1976–2050 civil dates only; pre-unification historical time zones HOLD). CN reference uses lunar-javascript. Civil boundary and leap policy explicit.
- src/engine.mjs: fixed iztro profile with normalized lunar tuple, 12 palaces, 14 majors, tứ hóa, opposite, borrowed stars, decade ranges; no current-age or prediction calls. Reject if representability or invariants fail. VN surrogate reference is NOT a validated independent Vietnamese placement engine; read docs/R02-QA.md.
- web/: original local-first static HTML/CSS/ES modules, isolated fresh Worker for each submission, candidate labels, no network/storage/analytics, responsive layout. Untranslated stars have explicit fallback. CSP in web/_headers. 
- R01 source/catalog unchanged; complete corpus 66 assets / 60 shards / 38.58 GB remains metadata only. No real payload, no license clearance/no interpretation. 
- docs/R02-QA.md, docs/R02-INTEGRATION.md, docs/MASTER-PROMPT.md and evidence/: handoff and gates.

FREE ONLY. Automation OFF. No changes to external services, upstream source, main, deployment, domains, payments, or account settings. No credentials committed. Candidate for engineering review only.
