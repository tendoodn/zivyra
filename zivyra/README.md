# ZIVYRA R01 — Foundation

Independent Vietnamese Zi Wei Dou Shu project, Oriental Zen (Thiên Thư). This isolated subdirectory preserves the upstream fork and its licenses. No changes to upstream source, default main, production, or CI.

Upstream reference: Renhuai123/ziwei-doushu at 048daec203f9073a12246fadf579318942d650bf, tree b33f3ef8da857729f8b73bcce984530fe06fc40d.

Node 22+; no dependencies:
```sh
cd zivyra
npm test
npm run dataset:check
# Optional local integrity check, only after obtaining authorized files:
node src/check-dataset.mjs /path/to/dataset
```

21 synthetic/metadata tests passed locally. This is not the upstream engine test suite. No real birth-chart engine, data retrieval, or interpretation is enabled. The full final-edition release is the intended source after manifest, rights, policy parity and storage checks. Catalog metadata lists 66 assets (60 shards, 38,577,854,830 bytes); no data payload is included.

Release notes grant CC BY 4.0 for independently authored readings/structure/index and separately identify restricted lecture quotations and GeoNames attribution. Root DATASET-LICENSE enumerates earlier tags, not final-edition. Verify the final-edition manifest and individual content provenance before use, adaptation or redistribution. Do not download or distribute the whole dataset until rights and storage are reviewed. Keep attribution and version information. No prediction claims; cultural reference only.

Design: cream paper, dark ink, muted bronze, red seal, original interface; no copied proprietary UI. Local-first, FREE ONLY, no telemetry, no external calls, no domain/deploy, no CI invocation. No PII in logs/URLs or synthetic fixtures.
