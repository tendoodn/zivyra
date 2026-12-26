// Local QA only. Node >=22.15 with zstd. Never included in the browser bundle.
import { createHash } from 'node:crypto';
import { createZstdDecompress, constants, zstdCompressSync, zstdDecompressSync } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { createReadStream } from 'node:fs';
import { open } from 'node:fs/promises';
import { join } from 'node:path';
import { verifyAsset } from './catalog.mjs';

const pad = (x) => String(x).padStart(2, '0');
const chartKey = /^[0-5]\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|30)-([0-9]|1[01])-(male|female)$/;
export function pointer(row, branch, gender) {
  const k = [row.jz, row.lm, row.ld].map(pad).join('-');
  const key = k + '-' + branch + '-' + gender;
  if (![row.jz, row.lm, row.ld, branch].every(Number.isInteger) || k !== row.k || !chartKey.test(key))
    throw Error('Invalid final-edition key');
  return key;
}

// Hash the same byte stream that gets decoded. Consumers must only publish after success.
export async function scan(path, digest, visit, maxLine = 16 * 1024 * 1024, maxTotal = 512 * 1024 * 1024) {
  const hash = createHash('sha256'),
    decoder = new TextDecoder('utf-8', { fatal: true });
  let count = 0,
    total = 0;
  const buf = Buffer.alloc(maxLine);
  await pipeline(
    createReadStream(path),
    async function* (source) {
      for await (const data of source) {
        hash.update(data);
        yield data;
      }
    },
    createZstdDecompress({ params: { [constants.ZSTD_d_windowLogMax]: 27 } }),
    async (source) => {
      let used = 0;
      for await (const chunk of source) {
        total += chunk.length;
        if (total > maxTotal) throw Error('Inflated byte limit');
        let start = 0;
        while (start < chunk.length) {
          const nl = chunk.indexOf(10, start),
            end = nl < 0 ? chunk.length : nl;
          if (used + end - start > maxLine) throw Error('Line limit');
          used += chunk.copy(buf, used, start, end);
          if (nl < 0) break;
          const line = buf.subarray(0, used);
          await visit(JSON.parse(decoder.decode(line)), line);
          used = 0;
          count++;
          start = end + 1;
        }
      }
      if (used) throw Error('Missing final newline');
    },
  );
  if ('sha256:' + hash.digest('hex') !== digest) throw Error('Digest mismatch');
  return { count, total };
}

export async function calendarIndex(root, asset) {
  if (
    asset.name !== 'solar-to-universal-bc4713-ad2099.jsonl.zst' ||
    (await verifyAsset(root, asset)).status !== 'VERIFIED'
  )
    throw Error('Unverified index');
  const entries = new Map();
  const stats = await scan(
    join(root, asset.name),
    asset.digest,
    (row) => {
      if (!/^(19[7-9]\d|20[0-5]\d)-/.test(row.s) || row.s < '1976-01-01' || row.s > '2050-12-31') return;
      const expected = new Date(Date.UTC(1976, 0, entries.size + 1)).toISOString().slice(0, 10);
      if (row.s !== expected) throw Error('Calendar gap');
      pointer(row, 0, 'male');
      entries.set(row.s, row);
    },
    1024,
  );
  if (stats.count !== 2488070 || entries.size !== 27394) throw Error('Incomplete calendar');
  return {
    stats,
    lookup: (date, branch, gender) =>
      entries.has(date) ? pointer(entries.get(date), branch, gender) : null,
  };
}

// One shard per immutable staging file. Preserve every byte of each source record.
// Return the reader only after the full scan (including duplicate and checksum checks).
export async function frameIndex(path, digest, output, shard, rawSize, expectedRows = 8640) {
  const offsets = new Map(),
    file = await open(output, 'wx+', 0o600);
  let offset = 0;
  try {
    const stats = await scan(
      path,
      digest,
      async (row, line) => {
        if (
          !chartKey.test(row.k) ||
          !row.k.startsWith(pad(shard) + '-') ||
          offsets.size >= expectedRows ||
          offsets.has(row.k)
        )
          throw Error('Wrong or duplicate chart');
        const frame = zstdCompressSync(line);
        const { bytesWritten } = await file.write(frame, 0, frame.length, offset);
        if (bytesWritten !== frame.length) throw Error('Short write');
        offsets.set(row.k, [offset, frame.length]);
        offset += frame.length;
      },
      16 * 1024 * 1024,
      rawSize,
    );
    if (stats.count !== expectedRows || stats.total !== rawSize) throw Error('Incomplete shard');
    return {
      stats,
      bytes: offset,
      close: () => file.close(),
      async read(key) {
        if (!offsets.has(key)) return null;
        const [start, length] = offsets.get(key),
          buf = Buffer.alloc(length);
        if ((await file.read(buf, 0, length, start)).bytesRead !== length) throw Error('Short read');
        const row = JSON.parse(zstdDecompressSync(buf, { maxOutputLength: 16 * 1024 * 1024 }).toString());
        if (row.k !== key) throw Error('Wrong record');
        return row;
      },
    };
  } catch (e) {
    await file.close();
    throw e;
  }
}
