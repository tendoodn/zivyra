# R02 implementation decisions
- Small static vanilla HTML/CSS/JS + esbuild rather than R00's proposed React/Vite/TS; only three runtime packages, lower application overhead, isolated from upstream Next stack. No claim of long-term framework preference; review with Owner if app complexity grows.
- Native astronomical calculation rather than Chinese date table reuse; pinned Astronomy Engine license MIT inspected. Fixed UTC+7 is an explicit candidate convention, not historical legal time.
- Do not port school tables until independently audited; use pinned standard iztro reference and fail closed for unrepresentable dates. No claims of verified interpretive accuracy.
- No illustrations copied: original CSS orbit design and system fonts, no third-party images/fonts or network asset calls. Logo provisional.
- R02 no service worker, database schema migration, login/payment implementation or external integration; static deploy-ready files for local QA only.
