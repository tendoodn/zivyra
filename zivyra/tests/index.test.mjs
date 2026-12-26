import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { zstdCompressSync } from 'node:zlib';
import { frameIndex, scan, pointer } from '../src/offline-index.mjs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
test('release key is exact and hour is unpadded', () => {
  const row = { k: '01-05-17', jz: 1, lm: 5, ld: 17 };
  assert.equal(pointer(row, 0, 'male'), '01-05-17-0-male');
  assert.throws(() => pointer(row, 12, 'male'));
  assert.throws(() => pointer({ ...row, jz: 2 }, 0, 'female'));
});
test('bounded synthetic zstd, exact or null, fail closed on duplicate, tamper, truncated input, oversize', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'frames-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const path = join(dir, 'source'),
    key = '01-05-17-10-male';
  const line = JSON.stringify({ k: key, chapter: 'Nội dung '.repeat(4000) }) + '\n';
  const raw = Buffer.from(line + line.replace('10-male', '10-female'));
  async function source(bytes) {
    const buf = zstdCompressSync(bytes);
    await writeFile(path, buf);
    return 'sha256:' + createHash('sha256').update(buf).digest('hex');
  }
  const hash = await source(raw),
    idx = await frameIndex(path, hash, join(dir, 'frames'), 1, raw.length, 2);
  try {
    assert.deepEqual(await idx.read(key), JSON.parse(line));
    assert.equal(await idx.read('01-05-17-9-male'), null);
  } finally {
    await idx.close();
  }
  await assert.rejects(
    scan(path, 'wrong', () => {}),
    /Digest/,
  );
  await assert.rejects(
    scan(path, hash, () => {}, 64),
    /Line/,
  );
  await assert.rejects(
    scan(path, await source(line.trim()), () => {}),
    /newline/,
  );
  await assert.rejects(
    frameIndex(path, await source(line + line), join(dir, 'bad'), 1, Buffer.byteLength(line) * 2, 2),
    /duplicate/,
  );
});
