import { createZstdCompress } from 'node:zlib';
import { createWriteStream } from 'node:fs';
import { mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createHash } from 'node:crypto';
import { frameIndex, openFrameIndex, pointer } from '../src/offline-index.mjs';
import fixture from '../tests/fixtures/horoscope.json' with { type: 'json' };
import assert from 'node:assert/strict';

// The grid repeats the 100 frozen Python samples under synthetic ordinal keys.
// It exercises all 8,640 key shapes, not a VN-to-Ouranic mapping or real corpus.
const grid = process.argv.includes('--grid');
const policy = grid ? 'qa-ordinal-v1' : 'qa-ascii-v1';
const dir = await mkdtemp(join(tmpdir(), 'zivyra-bench-')),
  path = join(dir, 'test.zst'),
  output = join(dir, 'index.sqlite'),
  hash = createHash('sha256');
const pad = (x) => String(x).padStart(2, '0');
let raw = 0;
function* slots() {
  let i = 0;
  for (let m = grid ? 1 : 5; m <= (grid ? 12 : 5); m++)
    for (let d = grid ? 1 : 17; d <= (grid ? 30 : 17); d++)
      for (let h = 0; h < 12; h++)
        for (const gender of ['male', 'female']) {
          const k = pointer({ k: '01-' + pad(m) + '-' + pad(d), jz: 1, lm: m, ld: d }, h, gender);
          yield { k, i: i++ };
        }
}
function* records() {
  for (const { k, i } of slots()) {
    const row = grid
      ? {
          k,
          source: 'littleduckcoding/horoscope@' + fixture.revision,
          chart: fixture.charts[i % fixture.charts.length],
        }
      : { k, text: 'a'.repeat(4550000) };
    const line = Buffer.from(JSON.stringify(row) + '\n');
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
  const spec = {
    digest: 'sha256:' + hash.digest('hex'),
    shard: 1,
    rawSize: raw,
    expectedRows: grid ? 8640 : 24,
    policy,
  };
  const sourceBytes = (await stat(path)).size;
  const start = performance.now();
  const built = await frameIndex(path, spec.digest, output, 1, raw, spec.expectedRows, { policy });
  await built.close();
  const indexMs = performance.now() - start;
  await rm(path);
  const openStart = performance.now();
  const idx = await openFrameIndex(output, spec);
  try {
    const readStart = performance.now();
    for (const { k, i } of slots()) {
      const row = await idx.read(k);
      if (grid) assert.deepEqual(row.chart, fixture.charts[i % fixture.charts.length]);
      else assert.equal(row.text.length, 4550000);
    }
    assert.equal(await idx.read('02-05-18-0-male'), null);
    console.log('Synthetic keys, sizes and compression not representative of release', policy, idx.stats, {
      sourceBytes,
      indexBytes: idx.bytes,
      indexMs,
      reopenMs: readStart - openStart,
      readAndCheckMs: performance.now() - readStart,
      peakKiB: process.resourceUsage().maxRSS,
    });
  } finally {
    await idx.close();
  }
} finally {
  await rm(dir, { recursive: true, force: true });
}
