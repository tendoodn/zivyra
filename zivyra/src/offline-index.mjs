// Local QA only. Node >=22.15 with zstd. Never included in the browser bundle.
import { createHash } from 'node:crypto';
import { createZstdDecompress, constants, zstdCompressSync, zstdDecompressSync } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { createReadStream } from 'node:fs';
import { open, lstat, statfs, mkdtemp, rename, rm } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { TAG, verifyAsset } from './catalog.mjs';

const pad = (x) => String(x).padStart(2, '0');
const chartKey = /^[0-5]\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|30)-([0-9]|1[01])-(male|female)$/;
export function pointer(row, branch, gender) {
  const k = [row.jz, row.lm, row.ld].map(pad).join('-');
  const key = k + '-' + branch + '-' + gender;
  if (
    typeof gender !== 'string' ||
    ![row.jz, row.lm, row.ld, branch].every(Number.isInteger) ||
    k !== row.k ||
    !chartKey.test(key)
  )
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
    lookup: (date, branch, gender) => (entries.has(date) ? pointer(entries.get(date), branch, gender) : null),
  };
}

// One private local SQLite file per immutable shard and policy. The synthetic
// default never denotes permission to read or import release content.
const maxLine = 16 * 1024 * 1024;
const maxFrame = 17 * 1024 * 1024;
const checksum = (data) => createHash('sha256').update(data).digest('hex');
function descriptor({ digest, shard, rawSize, expectedRows = 8640, policy = 'synthetic-v1' }) {
  if (
    !Number.isInteger(shard) ||
    shard < 0 ||
    shard > 59 ||
    !Number.isInteger(expectedRows) ||
    expectedRows < 1 ||
    expectedRows > 8640 ||
    !Number.isSafeInteger(rawSize) ||
    rawSize < 1 ||
    rawSize > expectedRows * (maxLine + 1) ||
    typeof digest !== 'string' ||
    !/^sha256:[a-f0-9]{64}$/.test(digest) ||
    typeof policy !== 'string' ||
    !/^[a-zA-Z0-9_.:+-]{1,160}$/.test(policy)
  )
    throw Error('Invalid index descriptor');
  return JSON.stringify({
    format: 1,
    release: TAG,
    engine: 'ouranic-v3.2',
    policy,
    digest,
    shard,
    rawSize,
    expectedRows,
  });
}
async function connect(output, readOnly) {
  const info = await lstat(output);
  if (!info.isFile() || info.nlink !== 1 || (info.mode & 0o077) !== 0) throw Error('Unsafe index path');
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(output, { readOnly });
  try {
    db.exec(
      'PRAGMA trusted_schema=OFF; PRAGMA cache_size=-4096; PRAGMA mmap_size=0; PRAGMA temp_store=FILE;',
    );
    if (!readOnly) db.exec('PRAGMA synchronous=FULL; BEGIN IMMEDIATE;');
    return db;
  } catch (err) {
    db.close();
    throw err;
  }
}
const loadFrame = (db) => db.prepare('SELECT frame FROM records WHERE k=? AND length(frame) BETWEEN 1 AND ?');
function decode(stmt, key, size, sha) {
  const value = stmt.get(key, maxFrame);
  if (!value) throw Error('Missing or oversized frame');
  const bytes = zstdDecompressSync(value.frame, {
    maxOutputLength: size,
    params: { [constants.ZSTD_d_windowLogMax]: 25 },
  });
  if (bytes.length !== size || checksum(bytes) !== sha) throw Error('Frame integrity mismatch');
  return bytes;
}
// maxBytes applies to the SQLite file. Journals and other files still use disk.
// Check the shared filesystem reserve separately before each batch commit.
async function checkReserve(output, reserve) {
  if (!Number.isSafeInteger(reserve) || reserve < 0) throw Error('Invalid disk reserve');
  if (!reserve) return;
  const disk = await statfs(dirname(output), { bigint: true });
  if (disk.bavail * disk.bsize < BigInt(reserve)) throw Error('Disk reserve exceeded');
}
function limitPages(db, maxBytes) {
  const size = db.prepare('PRAGMA page_size').get().page_size;
  const pages = Math.floor(maxBytes / size);
  if (pages < 1 || pages > 4294967294) throw Error('Invalid SQLite page budget');
  const applied = db.prepare('PRAGMA max_page_count=' + pages).get().max_page_count;
  if (applied !== pages) throw Error('Index exceeds page budget');
}
const manifest = (db) => db.prepare('SELECT spec, seal FROM manifest WHERE id=1').get();
function directory(db, spec) {
  const hash = createHash('sha256').update(spec);
  const { expectedRows, rawSize, shard } = JSON.parse(spec);
  const entries = new Map();
  let total = 0;
  // Only the small key directory is loaded. No contents are inflated on open.
  for (const { seq, k, size, sha } of db
    .prepare('SELECT seq,k,size,sha FROM records ORDER BY seq')
    .iterate()) {
    if (
      entries.size >= expectedRows ||
      seq !== entries.size ||
      !chartKey.test(k) ||
      !k.startsWith(pad(shard) + '-') ||
      entries.has(k) ||
      size < 1 ||
      size > maxLine ||
      !/^[a-f0-9]{64}$/.test(sha)
    )
      throw Error('Invalid directory');
    hash.update(JSON.stringify([seq, k, size, sha]));
    entries.set(k, { size, sha });
    total += size + 1;
  }
  if (entries.size !== expectedRows || total !== rawSize) throw Error('Incomplete shard');
  return { seal: hash.digest('hex'), entries, stats: { count: entries.size, total } };
}

export async function openFrameIndex(output, options) {
  const spec = descriptor(options);
  const db = await connect(output, true);
  try {
    if (!db.prepare("SELECT 1 FROM sqlite_schema WHERE name='manifest' AND type='table'").get())
      throw Error('Incomplete index');
    const header = manifest(db);
    if (!header?.seal || header.spec !== spec) throw Error('Incomplete or mismatched index');
    const { entries, stats, seal } = directory(db, spec);
    if (header.seal !== seal) throw Error('Directory integrity mismatch');
    const frames = loadFrame(db);
    const read = (key) => {
      const entry = entries.get(key);
      if (!entry) return null;
      const bytes = decode(frames, key, entry.size, entry.sha);
      const row = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
      if (row.k !== key) throw Error('Wrong record');
      return row;
    };
    return {
      stats,
      bytes: (await lstat(output)).size,
      close: async () => db.close(),
      read: async (key) => read(key),
      verifyAll() {
        for (const key of entries.keys()) read(key);
        return entries.size;
      },
    };
  } catch (err) {
    db.close();
    throw err;
  }
}

// Preserve the R04 API. Recovery replays the compressed input from byte zero,
// checking each prior frame against the original line before skipping its write.
export async function frameIndex(
  path,
  digest,
  output,
  shard,
  rawSize,
  expectedRows = 8640,
  { policy = 'synthetic-v1', resume = false, batch = 32, onProgress, maxBytes, reserveBytes = 0 } = {},
) {
  const opts = { digest, shard, rawSize, expectedRows, policy };
  const spec = descriptor(opts);
  if (!Number.isInteger(batch) || batch < 1 || batch > 8640) throw Error('Invalid batch size');
  if (typeof resume !== 'boolean' || typeof output !== 'string' || !output || output === ':memory:')
    throw Error('Invalid index options');
  if (maxBytes !== undefined && (!Number.isSafeInteger(maxBytes) || maxBytes < 4096))
    throw Error('Invalid index size limit');
  await checkReserve(output, reserveBytes);
  if (!resume) {
    const handle = await open(output, 'wx', 0o600);
    await handle.close();
  }
  const db = await connect(output, false);
  let reused = 0;
  try {
    if (maxBytes !== undefined) limitPages(db, maxBytes);
    if (!resume || !db.prepare('SELECT 1 FROM sqlite_schema LIMIT 1').get()) {
      db.exec(`CREATE TABLE manifest(id INTEGER PRIMARY KEY CHECK(id=1),spec TEXT NOT NULL,seal TEXT) STRICT;
    CREATE TABLE records(seq INTEGER PRIMARY KEY,k TEXT UNIQUE NOT NULL,size INTEGER NOT NULL,sha TEXT NOT NULL,frame BLOB NOT NULL) STRICT;`);
      db.prepare('INSERT INTO manifest VALUES(1,?,NULL)').run(spec);
      // Even a crash during the first group leaves an identifiable, unreadable stage.
      db.exec('COMMIT; BEGIN IMMEDIATE;');
    }
    const header = manifest(db);
    if (!header || header.spec !== spec || header.seal !== null)
      throw Error('Existing index complete or mismatched');
    const previous = db.prepare('SELECT count(*) AS n FROM records').get().n;
    if (previous > expectedRows) throw Error('Invalid resume length');
    const prior = db.prepare('SELECT k,size,sha FROM records WHERE seq=?');
    const frames = loadFrame(db);
    const insert = db.prepare('INSERT INTO records VALUES(?,?,?,?,?)');
    const keys = new Set();
    const stats = await scan(
      path,
      digest,
      async (row, line) => {
        const key = row?.k;
        const seq = keys.size;
        if (
          typeof key !== 'string' ||
          !chartKey.test(key) ||
          !key.startsWith(pad(shard) + '-') ||
          seq >= expectedRows ||
          keys.has(key)
        )
          throw Error('Wrong or duplicate chart');
        keys.add(key);
        const sha = checksum(line);
        if (seq < previous) {
          const saved = prior.get(seq);
          if (
            saved?.k !== key ||
            saved.size !== line.length ||
            saved.sha !== sha ||
            !decode(frames, key, line.length, sha).equals(line)
          )
            throw Error('Resume source mismatch');
          reused++;
        } else {
          insert.run(seq, key, line.length, sha, zstdCompressSync(line));
          if (keys.size % batch === 0 && keys.size < expectedRows) {
            await checkReserve(output, reserveBytes);
            db.exec('COMMIT; BEGIN IMMEDIATE;');
            if (
              manifest(db).seal !== null ||
              db.prepare('SELECT count(*) AS n FROM records').get().n !== keys.size
            )
              throw Error('Concurrent writer');
          }
        }
        if (onProgress) await onProgress(keys.size);
      },
      maxLine,
      rawSize,
    );
    if (stats.count !== expectedRows || stats.total !== rawSize) throw Error('Incomplete shard');
    // Publish the final batch and directory checksum only after scan verified SHA-256.
    const { seal } = directory(db, spec);
    await checkReserve(output, reserveBytes);
    db.prepare('UPDATE manifest SET seal=? WHERE id=1').run(seal);
    db.exec('COMMIT;');
  } finally {
    db.close();
  }
  return { ...(await openFrameIndex(output, opts)), reused };
}

// Private QA directory. Never derive a path from an untrusted input key.
// One registry per shard/policy. Only explicit, pinned versions can be opened.
function version(root, options) {
  const spec = descriptor(options);
  const { shard, policy } = JSON.parse(spec);
  return {
    spec,
    channel: join(root, 'channel-' + checksum(JSON.stringify([shard, policy])) + '.sqlite'),
    file: join(root, 'frames-' + checksum(spec) + '.sqlite'),
  };
}
export const framePath = (root, options) => version(root, options).file;
// R17 channels have exactly three columns and no user_version. Read those as
// generation zero. Upgrade only inside a successful switch transaction.
function currentVersion(db) {
  const revision = db.prepare('PRAGMA user_version').get().user_version;
  const columns = db
    .prepare('PRAGMA table_info(versions)')
    .all()
    .map((c) => c.name)
    .join(',');
  const legacy = revision === 0 && columns === 'id,active,previous';
  if (!legacy && !(revision === 1 && columns === 'id,active,previous,generation'))
    throw Error('Unsupported index channel');
  const state = db.prepare('SELECT * FROM versions WHERE id=1').get();
  if (!legacy && !state) throw Error('Missing index generation');
  if (legacy && state) state.generation = 0;
  if (state && (!Number.isSafeInteger(state.generation) || state.generation < (legacy ? 0 : 1)))
    throw Error('Invalid index generation');
  return { state, legacy };
}

// SQLite rollback mode DELETE, synchronous FULL, one registry database.
// Check each synced segment before SQLite can consume a damaged hot journal.
// SQLite's sparse checksum samples bytes, so this cannot detect all corruption.
async function checkJournal(channel) {
  const path = channel + '-journal';
  let file;
  try {
    const info = await lstat(path);
    if (!info.isFile() || info.nlink !== 1 || (info.mode & 0o077) !== 0)
      throw Error('Unsafe registry journal');
    file = await open(path, 'r');
  } catch (error) {
    if (error.code === 'ENOENT') return;
    throw error;
  }
  try {
    const { size: length } = await file.stat();
    const header = Buffer.alloc(28);
    const valid = (condition) => {
      if (!condition) throw Error('Damaged registry journal');
    };
    const power = (x) => x >= 512 && x <= 65536 && (x & (x - 1)) === 0;
    let offset = 0,
      record,
      layout;
    while (offset < length) {
      header.fill(0);
      const { bytesRead } = await file.read(header, 0, 28, offset);
      // Unsynced tail. SQLite has not written these pages back yet.
      if (header.subarray(0, 8).every((x) => x === 0)) {
        // A pending header has no synced records. A lost magic prefix with
        // nonzero count would otherwise make SQLite skip committed segments.
        valid(header.readUInt32BE(8) === 0);
        return;
      }
      valid(bytesRead === 28 && header.subarray(0, 8).toString('hex') === 'd9d505f920a163d7');
      const count = header.readUInt32BE(8),
        nonce = header.readUInt32BE(12),
        pages = header.readUInt32BE(16),
        sector = header.readUInt32BE(20),
        size = header.readUInt32BE(24);
      const shape = [pages, sector, size].join();
      valid(power(sector) && power(size) && count <= pages && count > 0);
      if (!offset) {
        layout = shape;
        record = Buffer.alloc(size + 8);
        valid((await lstat(channel)).size >= pages * size);
      }
      valid(layout === shape && offset + sector + count * record.length <= length);
      offset += sector;
      for (let n = 0; n < count; n++) {
        valid((await file.read(record, 0, record.length, offset)).bytesRead === record.length);
        const page = record.readUInt32BE(0);
        valid(page > 0 && page <= pages);
        let sum = nonce;
        for (let k = size - 200; k > 0; k -= 200) sum = (sum + record[k + 4]) >>> 0;
        valid(sum === record.readUInt32BE(size + 4));
        offset += record.length;
      }
      offset = Math.ceil(offset / sector) * sector;
    }
  } finally {
    await file.close();
  }
}

async function readChannel(channel, readOnly) {
  const db = await connect(channel, readOnly);
  try {
    if (readOnly) db.exec('BEGIN;');
    else if (db.prepare('PRAGMA quick_check(1)').get().quick_check !== 'ok') throw Error('Damaged registry');
    return currentVersion(db).state;
  } finally {
    db.close();
  }
}

export async function openActive(root, options) {
  const { spec, channel, file } = version(root, options);
  const { generation } = options;
  await checkJournal(channel);
  let state;
  try {
    state = await readChannel(channel, true);
  } catch (error) {
    if (error.errcode !== 776) throw error; // SQLITE_READONLY_ROLLBACK
    await checkJournal(channel);
    state = await readChannel(channel, false);
  }
  if (state?.active !== spec) throw Error('Requested version is not active');
  if (generation !== undefined && generation !== state.generation) throw Error('Stale index reader');
  return { ...(await openFrameIndex(file, JSON.parse(spec))), generation: state.generation };
}

// A single transaction records the active and previous versions. Callers must
// name both the expected current version and the desired target, including for undo.
export async function switchIndex(root, from, to, { rollback = false, reserveBytes = 0 } = {}) {
  if (typeof rollback !== 'boolean') throw Error('Invalid rollback option');
  const target = version(root, to);
  const expected = from === null ? null : version(root, from);
  // Snapshot before the first await, including the token used by retries.
  const generation = from === null ? null : from.generation;
  if (expected && (!Number.isSafeInteger(generation) || generation < 0))
    throw Error('Expected index generation required');
  if ((expected && expected.channel !== target.channel) || expected?.spec === target.spec)
    throw Error('Incompatible index transition');
  // Measure free space with all retained versions already on disk.
  await checkReserve(target.channel, reserveBytes);
  const candidate = await openFrameIndex(target.file, to);
  try {
    candidate.verifyAll();
    try {
      const handle = await open(target.channel, 'wx', 0o600);
      await handle.close();
    } catch (err) {
      if (err.code !== 'EEXIST') throw err;
    }
    await checkJournal(target.channel);
    const db = await connect(target.channel, false);
    try {
      db.exec(
        'CREATE TABLE IF NOT EXISTS versions(id INTEGER PRIMARY KEY CHECK(id=1),active TEXT NOT NULL,previous TEXT) STRICT;',
      );
      const { state, legacy } = currentVersion(db);
      if (state?.active !== expected?.spec || (state && state.generation !== generation))
        throw Error('Stale index transition');
      if (rollback && state?.previous !== target.spec) throw Error('Not the previous version');
      const next = (generation ?? 0) + 1;
      if (!Number.isSafeInteger(next)) throw Error('Index generation exhausted');
      if (legacy)
        db.exec(
          'ALTER TABLE versions ADD COLUMN generation INTEGER NOT NULL DEFAULT 0 CHECK(generation>=0); PRAGMA user_version=1;',
        );
      db.prepare('INSERT OR REPLACE INTO versions(id,active,previous,generation) VALUES(1,?,?,?)').run(
        target.spec,
        state?.active ?? null,
        next,
      );
      await checkReserve(target.channel, reserveBytes);
      db.exec('COMMIT;');
      return Object.freeze({ ...JSON.parse(target.spec), generation: next });
    } finally {
      db.close();
    }
  } finally {
    await candidate.close();
  }
}

// Local QA snapshot. SQLite backs up the registry as one committed image.
// Publish its name last, only after checking both immutable frame databases.
// A recovered snapshot has its own directory and generation namespace.
export async function snapshotIndex(root, options, { reserveBytes = 0, onPinned } = {}) {
  const { channel, spec } = version(root, options);
  const generation = options.generation;
  if (!Number.isSafeInteger(generation) || generation < 0) throw Error('Pinned generation required');
  const { backup } = await import('node:sqlite');
  if (!backup) throw Error('SQLite backup requires Node 22.16+ or 24+');
  await checkReserve(channel, reserveBytes);
  const folder = await mkdtemp(join(root, 'snapshot-'));
  const staged = join(folder, 'registry.pending');
  async function copy(source, target) {
    const { size } = await lstat(source);
    await checkReserve(target, reserveBytes + size);
    const db = await connect(source, true);
    try {
      await (await open(target, 'wx', 0o600)).close();
      await backup(db, target);
      await checkReserve(target, reserveBytes);
    } finally {
      db.close();
    }
  }
  try {
    await checkJournal(channel);
    await copy(channel, staged);
    const state = await readChannel(staged, true);
    if (state?.active !== spec || state.generation !== generation) throw Error('Stale snapshot request');
    if (onPinned) await onPinned();
    for (const raw of [state.active, state.previous]) {
      if (raw === null) continue;
      const info = JSON.parse(raw);
      const source = version(root, info);
      if (source.channel !== channel || source.spec !== raw) throw Error('Invalid snapshot descriptor');
      const file = framePath(folder, info);
      await copy(source.file, file);
      const index = await openFrameIndex(file, info);
      try {
        index.verifyAll();
      } finally {
        await index.close();
      }
    }
    await rename(staged, version(folder, JSON.parse(spec)).channel);
    return folder;
  } catch (error) {
    await rm(folder, { recursive: true, force: true });
    throw error;
  }
}
