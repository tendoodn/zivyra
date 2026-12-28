// Manual, metadata-only measurement. Never downloads or opens a shard.
import { createHash } from 'node:crypto';
import { statfs, readFile } from 'node:fs/promises';
import { validateCatalog } from '../src/catalog.mjs';
const catalog = JSON.parse(await readFile(new URL('../evidence/release-assets.json', import.meta.url)));
const { totalBytes, shards } = validateCatalog(catalog);
const { blocks, bsize, bavail } = await statfs(process.argv[2] ?? '.', { bigint: true });
const available = bavail * bsize;
const missing = (size) => (BigInt(size) > available ? Number(BigInt(size) - available) : 0);
let unpacked;
if (process.argv[3]) {
  const input = await readFile(process.argv[3]);
  const pinned = catalog.assets.find((asset) => asset.name === 'MANIFEST.json');
  if (
    input.length !== pinned.size ||
    'sha256:' + createHash('sha256').update(input).digest('hex') !== pinned.digest
  )
    throw Error('Expected the pinned final-edition manifest');
  const manifest = JSON.parse(input);
  const sizes = manifest.shards.map((entry) => entry.rawBytes);
  unpacked = {
    manifestSha256: pinned.digest,
    bytes: {
      smallestRawShard: Math.min(...sizes),
      largestRawShard: Math.max(...sizes),
      additionalSpaceForSmallestRawShardOnly: missing(Math.min(...sizes)),
      rawRelease: manifest.totals.rawBytes,
    },
  };
}
console.log(
  JSON.stringify(
    {
      bytes: {
        volume: Number(blocks * bsize),
        available: Number(available),
        compressedRelease: totalBytes,
        additionalSpaceForCompleteCopy: missing(totalBytes),
        largestAsset: Math.max(...catalog.assets.map((a) => a.size)),
      },
      unpacked,
      shards,
      downloaded: 0,
      scope: 'Separate storage scenarios. Excludes index, work files and reserve. Field rights on HOLD.',
    },
    null,
    2,
  ),
);
