import { createZstdCompress } from 'node:zlib';
import { createWriteStream } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { createHash } from 'node:crypto';
import { frameIndex, pointer } from '../src/offline-index.mjs';
import assert from 'node:assert/strict';
const dir = await mkdtemp('data-bench-'),
  path = dir + '/test.zst',
  hash = createHash('sha256');
let raw = 0;
function* records() {
  for (let h = 0; h < 12; h++)
    for (const gender of ['male', 'female']) {
      const k = pointer({ k: '01-05-17', jz: 1, lm: 5, ld: 17 }, h, gender);
      const line = JSON.stringify({ k, text: 'a'.repeat(4550000) }) + '\n';
      raw += line.length;
      yield line;
    }
}
try {
  await pipeline(
    records(),
    createZstdCompress(),
    async function* (source) {
      for await (const data of source) {
        hash.update(data);
        yield data;
      }
    },
    createWriteStream(path),
  );
  const start = performance.now(),
    idx = await frameIndex(path, 'sha256:' + hash.digest('hex'), dir + '/frames', 1, raw, 24);
  try {
    const t = performance.now();
    for (let i = 0; i < 24; i++)
      assert.equal(
        (await idx.read('01-05-17-' + (i % 12) + '-' + (i < 12 ? 'male' : 'female'))).text.length,
        4550000,
      );
    assert.equal(await idx.read('01-05-18-0-male'), null);
    console.log('Synthetic repetitive ASCII, not representative compression', idx.stats, {
      indexMs: t - start,
      read24Ms: performance.now() - t,
      peakKiB: process.resourceUsage().maxRSS,
    });
  } finally {
    await idx.close();
  }
} finally {
  await rm(dir, { recursive: true, force: true });
}
