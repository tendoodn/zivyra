#!/usr/bin/env bash
# Manual, local-only checks. Run from zivyra after npm ci. No cloud commands.
set -euo pipefail
npm test
npm run dataset:check
npm run build
hashes=$(sha256sum dist/*)
npm run build
echo "$hashes" | sha256sum -c -
node scripts/verify-dist.mjs
for tz in UTC Asia/Ho_Chi_Minh America/Los_Angeles; do
  echo "$tz"
  digest=$(TZ="$tz" node scripts/determinism.mjs)
  echo "$digest"
  if [[ "$tz" = UTC ]]; then first="$digest"; else test "$first" = "$digest"; fi
done
node scripts/solar-qa.mjs
node scripts/compare-profiles.mjs
node scripts/reference-digest.mjs
python -u scripts/browser-qa.py
