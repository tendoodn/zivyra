import { DatabaseSync } from 'node:sqlite';
import { renameSync } from 'node:fs';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';
import charts from './fixtures/horoscope.json' with { type: 'json' };

import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, readdir, rm, stat, symlink } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { zstdCompressSync } from 'node:zlib';
import {
  frameIndex,
  openFrameIndex,
  scan,
  pointer,
  framePath,
  openActive,
  switchIndex,
  snapshotIndex,
  snapshotStatus,
  verifySnapshot,
  indexSource,
} from '../src/offline-index.mjs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
test('release key is exact and hour is unpadded', () => {
  const row = { k: '01-05-17', jz: 1, lm: 5, ld: 17 };
  assert.equal(pointer(row, 0, 'male'), '01-05-17-0-male');
  assert.throws(() => pointer(row, 12, 'male'));
  assert.throws(() => pointer(row, 0, ['male']));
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
// The test keys are ordinal slots only. They do not map a VN birth to Ouranic.
async function synthetic(t) {
  const root = await mkdtemp(join(tmpdir(), 'zivyra-qa-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const path = join(root, 'synthetic.zst'),
    output = join(root, 'frames.sqlite');
  const rows = charts.charts.map((chart, i) => ({
    k:
      '01-01-' +
      String(1 + Math.floor(i / 24)).padStart(2, '0') +
      '-' +
      (Math.floor(i / 2) % 12) +
      '-' +
      (i % 2 ? 'female' : 'male'),
    source: 'littleduckcoding/horoscope@' + charts.revision,
    chart,
  }));
  const raw = Buffer.from(rows.map((row) => JSON.stringify(row)).join('\n') + '\n');
  const compressed = zstdCompressSync(raw);
  await writeFile(path, compressed);
  const spec = {
    digest: 'sha256:' + createHash('sha256').update(compressed).digest('hex'),
    shard: 1,
    rawSize: raw.length,
    expectedRows: rows.length,
    policy: 'qa-ordinal-v1',
  };
  const args = [path, spec.digest, output, spec.shard, spec.rawSize, spec.expectedRows];
  const build = (options) => frameIndex(...args, { policy: spec.policy, batch: 10, ...options });
  return { path, output, rows, spec, args, build };
}

function killDuring(args, spec, at) {
  const module = new URL('../src/offline-index.mjs', import.meta.url).href;
  const child = spawnSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `
  import {frameIndex} from ${JSON.stringify(module)};
  await frameIndex(...${JSON.stringify(args)},{
    policy:'qa-ordinal-v1',batch:10,
    onProgress(n){if(n===${at})process.kill(process.pid,'SIGKILL')}
  });`,
    ],
    { timeout: 20000 },
  );
  assert.ifError(child.error);
  assert.equal(child.signal, 'SIGKILL', child.stderr.toString());
}
test('kill writer mid-batch, deny partial reads, recover 40 rows and reopen all 100 without source', async (t) => {
  const { path, output, rows, spec, args, build } = await synthetic(t);
  killDuring(args, spec, 47);
  await assert.rejects(openFrameIndex(output, spec), /Incomplete/);
  await assert.rejects(build({ resume: true, policy: 'other' }), /mismatched/);
  const index = await build({ resume: true });
  assert.equal(index.reused, 40);
  assert.equal((await stat(output)).mode & 0o777, 0o600);
  await index.close();
  await assert.rejects(build({ resume: true }), /complete/);
  await assert.rejects(build({}), /EEXIST/);
  await rm(path);
  for (const change of [
    { policy: 'other' },
    { shard: 2 },
    { digest: 'sha256:' + 'e'.repeat(64) },
    { expectedRows: 99 },
    { rawSize: spec.rawSize - 1 },
  ])
    await assert.rejects(openFrameIndex(output, { ...spec, ...change }), /mismatched/);
  const reopened = await openFrameIndex(output, spec);
  try {
    for (const row of rows) assert.deepEqual(await reopened.read(row.k), row);
    assert.equal(await reopened.read('01-01-01-00-male'), null);
    assert.equal(await reopened.read('01-01-05-11-female'), null);
    console.log(
      'SQLite forced interruption at 47, reused',
      index.reused,
      'verified',
      rows.length,
      'index bytes',
      reopened.bytes,
    );
  } finally {
    await reopened.close();
  }
});

test('tampered frame, directory corruption and linked files fail closed', async (t) => {
  const { output, rows, spec, build } = await synthetic(t);
  await (await build()).close();
  await symlink(output, output + '.link');
  await assert.rejects(openFrameIndex(output + '.link', spec), /Unsafe/);
  const db = new DatabaseSync(output);
  try {
    const altered = zstdCompressSync(JSON.stringify({ ...rows[0], source: 'invalid' }));
    db.prepare('UPDATE records SET frame=? WHERE seq=0').run(altered);
    const idx = await openFrameIndex(output, spec);
    try {
      await assert.rejects(idx.read(rows[0].k), /integrity/);
    } finally {
      await idx.close();
    }
    db.prepare('UPDATE records SET sha=? WHERE seq=1').run('a'.repeat(64));
    await assert.rejects(openFrameIndex(output, spec), /Directory integrity/);
  } finally {
    db.close();
  }
});

test('wrong digest cannot publish, uncommitted tail rolled back and changed prefix refused', async (t) => {
  const { path, output, spec, args, rows, build } = await synthetic(t);
  const digest = 'sha256:' + '0'.repeat(64);
  await assert.rejects(frameIndex(path, digest, output + '.bad', ...args.slice(3), { batch: 10 }), /Digest/);
  await assert.rejects(
    openFrameIndex(output + '.bad', { ...spec, digest, policy: 'synthetic-v1' }),
    /Incomplete/,
  );
  await assert.rejects(
    build({
      onProgress: (n) => {
        if (n === 15) throw Error('Interrupt');
      },
    }),
    /Interrupt/,
  );
  rows[0].source = 'other';
  await writeFile(path, zstdCompressSync(rows.map((row) => JSON.stringify(row)).join('\n') + '\n'));
  await assert.rejects(build({ resume: true }), /Resume source/);
  await assert.rejects(openFrameIndex(output, spec), /Incomplete/);
});

test('first batch SIGKILL leaves a private stage with zero reusable rows', async (t) => {
  const { output, spec, args, build } = await synthetic(t);
  killDuring(args, spec, 5);
  await assert.rejects(openFrameIndex(output, spec), /Incomplete/);
  await assert.rejects(build({ resume: true, policy: 'wrong' }), /mismatched/);
  const idx = await build({ resume: true });
  try {
    assert.equal(idx.reused, 0);
    assert.equal(idx.verifyAll(), 100);
  } finally {
    await idx.close();
  }
});

test('SQLITE_FULL rolls back only the pending batch and recovers with a larger budget', async (t) => {
  const { output, spec, rows, build } = await synthetic(t);
  await assert.rejects(build({ reserveBytes: Number.MAX_SAFE_INTEGER }), /Disk reserve/);
  await assert.rejects(stat(output), { code: 'ENOENT' });
  for (const maxBytes of [0, -1, 4096.5, '20000']) await assert.rejects(build({ maxBytes }), /size limit/);
  const limit = 32768;
  let progress = 0;
  await assert.rejects(
    build({
      maxBytes: limit,
      onProgress: (n) => {
        progress = n;
      },
    }),
    (e) => e.errcode === 13,
  );
  assert.ok((await stat(output)).size <= limit);
  await assert.rejects(openFrameIndex(output, spec), /Incomplete/);
  await assert.rejects(build({ maxBytes: 4096, resume: true }), /page budget/);
  const recovered = await build({ maxBytes: 1024 * 1024, resume: true });
  try {
    assert.equal(recovered.reused, Math.floor(progress / 10) * 10);
    assert.ok(recovered.reused > 0);
    for (const row of rows) assert.deepEqual(await recovered.read(row.k), row);
    console.log(
      'SQLITE_FULL 13, byte limit',
      limit,
      'progress',
      progress,
      'reused',
      recovered.reused,
      'recovered',
      recovered.stats.count,
    );
  } finally {
    await recovered.close();
  }
});

async function versions(t) {
  const { path, rows, spec } = await synthetic(t);
  const root = dirname(path);
  async function stage(tag, stop = false) {
    const raw = Buffer.from(rows.map((r) => JSON.stringify({ ...r, tag })).join('\n') + '\n');
    const source = zstdCompressSync(raw);
    const info = {
      ...spec,
      digest: 'sha256:' + createHash('sha256').update(source).digest('hex'),
      rawSize: raw.length,
    };
    const file = framePath(root, info);
    await writeFile(path, source);
    const task = frameIndex(path, info.digest, file, info.shard, info.rawSize, info.expectedRows, {
      policy: info.policy,
      batch: 10,
      onProgress(n) {
        if (stop && n === 12) throw Error('Interrupted stage');
      },
    });
    if (stop) await assert.rejects(task, /Interrupted/);
    else await (await task).close();
    return info;
  }
  async function check(info, tag) {
    const reader = await openActive(root, info);
    try {
      const row = await reader.read(rows[0].k);
      assert.equal(row.tag, tag);
      assert.equal(await reader.read('01-01-21-0-female'), null);
    } finally {
      await reader.close();
    }
  }
  return { root, stage, check, rows };
}

test('explicit version switch and rollback, with stale, partial and damaged candidates', async (t) => {
  const { root, stage, check, rows } = await versions(t);
  // Stop a real SQLite writer on either side of the registry commit.
  // Intercept only in the disposable process, without adding a runtime hook.
  function interruptSwitch(from, to, after, rollback = false) {
    const module = new URL('../src/offline-index.mjs', import.meta.url).href;
    const script = `
      import { DatabaseSync } from 'node:sqlite';
      import { switchIndex } from ${JSON.stringify(module)};
      const exec = DatabaseSync.prototype.exec;
      DatabaseSync.prototype.exec = function (sql) {
        if (sql !== 'COMMIT;') return exec.call(this, sql);
        if (${after}) exec.call(this, sql);
        process.kill(process.pid, 'SIGKILL');
      };
      await switchIndex(...${JSON.stringify([root, from, to, { rollback }])});
    `;
    const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { timeout: 15000 });
    assert.ifError(child.error);
    assert.equal(child.signal, 'SIGKILL', child.stderr.toString());
  }
  const a = await switchIndex(root, null, await stage('A'));
  const pinned = await openActive(root, a);
  try {
    const b = { ...(await stage('B')), generation: 2, scope: a.scope },
      failed = await stage('unfinished', true);
    await assert.rejects(switchIndex(root, a, failed), /Incomplete/);
    await assert.rejects(switchIndex(root, a, { ...b, policy: 'other' }), /Incompatible/);
    await assert.rejects(switchIndex(root, null, b), /Stale/);
    await check(a, 'A');
    interruptSwitch(a, b, false);
    await check(a, 'A');
    interruptSwitch(a, b, true);
    await check(b, 'B');
    interruptSwitch(b, a, false, true);
    await check(b, 'B');
    console.log('SIGKILL before switch COMMIT kept A, after kept B, interrupted rollback kept B');
    assert.equal((await pinned.read(rows[0].k)).tag, 'A');
    await assert.rejects(openActive(root, a), /not active/);
    await check(b, 'B');
    const c = await stage('C');
    await assert.rejects(switchIndex(root, b, c, { rollback: true }), /previous/);
    const db = new DatabaseSync(framePath(root, c));
    try {
      db.exec("UPDATE records SET frame=X'00' WHERE seq=99");
    } finally {
      db.close();
    }
    await assert.rejects(switchIndex(root, b, c));
    await check(b, 'B');
    const restored = await switchIndex(root, b, a, { rollback: true });
    await check(restored, 'A');
    await assert.rejects(openActive(root, b), /not active/);
    await assert.rejects(switchIndex(root, b, a), /Stale/);
  } finally {
    await pinned.close();
  }
});

test('free-space reserve covers retained versions, activation and rollback', async (t) => {
  const { root, stage, check } = await versions(t);
  let a = await stage('A'),
    b = await stage('B');
  const blocked = { reserveBytes: Number.MAX_SAFE_INTEGER };
  await assert.rejects(switchIndex(root, null, a, blocked), /Disk reserve/);
  a = await switchIndex(root, null, a, { reserveBytes: 1 });
  await assert.rejects(switchIndex(root, a, b, { reserveBytes: -1 }), /Invalid disk reserve/);
  await assert.rejects(switchIndex(root, a, b, blocked), /Disk reserve/);
  await check(a, 'A');
  b = await switchIndex(root, a, b);
  await assert.rejects(switchIndex(root, b, a, { ...blocked, rollback: true }), /Disk reserve/);
  await assert.rejects(switchIndex(root, b, a, { rollback: 'false' }), /Invalid rollback/);
  await check(b, 'B');
  a = await switchIndex(root, b, a, { rollback: true, reserveBytes: 1 });
  await check(a, 'A');
});

for (const crash of [false, true])
  test('two processes switch A concurrently, first writer ' + (crash ? 'killed' : 'committed'), async (t) => {
    const { root, stage, check, rows } = await versions(t);
    const a = await switchIndex(root, null, await stage('A')),
      b = await stage('B'),
      c = await stage('C');

    const pinned = await openActive(root, a);
    const children = [];
    async function start(role, target, status) {
      const child = spawn(
        process.execPath,
        [
          fileURLToPath(new URL('./switch-worker.mjs', import.meta.url)),
          JSON.stringify([role, root, a, target]),
        ],
        { stdio: ['ignore', 'pipe', 'inherit'], timeout: 45000, killSignal: 'SIGKILL' },
      );
      const done = once(child, 'close');
      children.push({ child, done });
      const [result] = await Promise.race([once(child.stdout, 'data'), done]);
      assert.equal(result?.toString(), status);
      return { child, done };
    }
    try {
      const first = await start('holder', b, 'pending');
      const second = await start('contender', c, 'busy');
      assert.notEqual(first.child.pid, second.child.pid);
      await check(a, 'A');
      await assert.rejects(openActive(root, b), /not active/);
      // A reserved lock and an unsynced journal must not leak the writer's B.
      const copy = await snapshotIndex(root, a);
      const snap = await openActive(copy, indexSource(a));
      try {
        assert.equal(snap.verifyAll(), rows.length);
      } finally {
        await snap.close();
      }
      await assert.rejects(openActive(copy, b), /not active/);
      if (crash) first.child.kill('SIGKILL');
      else await writeFile(join(root, 'holder'), 'commit');
      assert.deepEqual(await first.done, crash ? [null, 'SIGKILL'] : [0, null]);
      await check(crash ? a : b, crash ? 'A' : 'B');
      await writeFile(join(root, 'contender'), 'retry');
      assert.deepEqual(await second.done, [crash ? 0 : 3, null]);
      const winner = { ...(crash ? c : b), generation: 2, scope: a.scope };
      await check(winner, crash ? 'C' : 'B');
      await assert.rejects(openActive(root, crash ? b : c), /not active/);
      for (const r of rows) assert.deepEqual(await pinned.read(r.k), { ...r, tag: 'A' });
      const restored = await switchIndex(root, winner, a, { rollback: true });
      await check(restored, 'A');
      console.log(
        'SQLITE_BUSY, pinned 100,',
        crash ? 'SIGKILL then C' : 'B then stale C refused',
        ', rollback A',
      );
    } finally {
      for (const { child } of children)
        if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
      await Promise.all(children.map((c) => c.done));
      await pinned.close();
    }
  });

async function registry(root) {
  const paths = (await readdir(root)).filter((s) => s.startsWith('channel-') && s.endsWith('.sqlite'));
  assert.equal(paths.length, 1);
  return join(root, paths[0]);
}

test('A → B → A never revives a stale activation, rollback or reader request', async (t) => {
  const { root, stage, check, rows } = await versions(t);
  const a = await stage('A'),
    b = await stage('B'),
    c = await stage('C');
  const a1 = await switchIndex(root, null, a);
  const pinned = await openActive(root, a1);
  try {
    assert.equal(pinned.generation, 1);
    const b2 = await switchIndex(root, a1, b);
    const a3 = await switchIndex(root, b2, a, { rollback: true });
    assert.deepEqual([a1.generation, b2.generation, a3.generation], [1, 2, 3]);
    await assert.rejects(switchIndex(root, a1, c), /Stale/);
    await assert.rejects(switchIndex(root, a1, b, { rollback: true }), /Stale/);
    await assert.rejects(openActive(root, a1), /Stale/);
    for (const generation of [undefined, null, '3', 3.5, -1, Number.MAX_SAFE_INTEGER + 1])
      await assert.rejects(switchIndex(root, { ...a, generation }, c), /generation/);
    await check(a3, 'A');
    const reader = await openActive(root, a);
    assert.equal(reader.generation, 3);
    await reader.close();
    const c4 = await switchIndex(root, reader.version, c);
    assert.equal(c4.generation, 4);
    await check(c4, 'C');
    for (const row of rows) assert.deepEqual(await pinned.read(row.k), { ...row, tag: 'A' });
    console.log('A1 -> B2 -> A3, stale A1 blocked, C4 activated, 100 rows pinned');
  } finally {
    await pinned.close();
  }
});

test('legacy R17 registry reads generation zero and upgrades only on commit', async (t) => {
  const { root, stage, check } = await versions(t);
  const a = await stage('A'),
    b = await stage('B');
  await switchIndex(root, null, a);
  const path = await registry(root);
  const db = new DatabaseSync(path);
  try {
    db.exec('ALTER TABLE versions DROP COLUMN generation; PRAGMA user_version=0;');
  } finally {
    db.close();
  }
  const old = await openActive(root, a);
  assert.equal(old.generation, 0);
  await old.close();
  await assert.rejects(switchIndex(root, { ...old.version, generation: 1 }, b), /Stale/);
  await check(old.version, 'A');
  const now = await switchIndex(root, old.version, b);
  assert.equal(now.generation, 1);
  await check(now, 'B');
  const future = new DatabaseSync(path);
  try {
    future.exec('PRAGMA user_version=2');
  } finally {
    future.close();
  }
  await assert.rejects(openActive(root, b), /Unsupported/);
  await assert.rejects(switchIndex(root, now, a), /Unsupported/);
});

test('hot rollback journal after spilled pages, truncated copy refused and intact journal replayed', async (t) => {
  const { root, stage, check } = await versions(t);
  const a = await switchIndex(root, null, await stage('A'));
  const b = await stage('B');
  const path = await registry(root);
  const before = await readFile(path);
  // Force uncommitted pages out of SQLite's cache, then stop without closing.
  const script = `
   import {DatabaseSync} from 'node:sqlite';
   const db=new DatabaseSync(${JSON.stringify(path)});
   db.exec("PRAGMA synchronous=FULL; PRAGMA cache_size=3; BEGIN IMMEDIATE; UPDATE versions SET active='incomplete',generation=2; CREATE TABLE spill(x BLOB); INSERT INTO spill VALUES(zeroblob(262144));");
   process.kill(process.pid,'SIGKILL');
 `;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { timeout: 15000 });
  assert.ifError(child.error);
  assert.equal(child.signal, 'SIGKILL', child.stderr.toString());
  const journal = path + '-journal';
  const good = await readFile(journal);
  assert.equal(good.subarray(0, 8).toString('hex'), 'd9d505f920a163d7');
  const dirty = await readFile(path);
  assert.ok(dirty.includes('incomplete'));
  await writeFile(journal, good.subarray(0, 28));
  await assert.rejects(openActive(root, a), /Damaged registry journal/);
  await assert.rejects(switchIndex(root, a, b), /Damaged registry journal/);
  assert.deepEqual(await readFile(path), dirty);
  // Simulate restoring an exact backup of the journal from this transaction.
  await writeFile(journal, good);
  await check(a, 'A');
  assert.deepEqual(await readFile(path), before);
  await assert.rejects(stat(journal), { code: 'ENOENT' });
  const current = await switchIndex(root, a, b);
  assert.equal(current.generation, 2);
  await check(current, 'B');
  console.log('Spill bytes', dirty.length, 'journal bytes', good.length, 'byte-exact recovery, B2 activated');
});

test('registry refuses missing, zero or exhausted generation and snapshots read requests', async (t) => {
  const { root, stage, check } = await versions(t);
  const a = await switchIndex(root, null, await stage('A')),
    b = await stage('B');
  const request = { ...a, generation: 0 };
  const pending = openActive(root, request);
  request.generation = 1;
  await assert.rejects(pending, /Stale/);
  const path = await registry(root);
  const db = new DatabaseSync(path);
  try {
    db.exec('UPDATE versions SET generation=9007199254740991');
    const last = { ...a, generation: Number.MAX_SAFE_INTEGER };
    await assert.rejects(switchIndex(root, last, b), /exhausted/);
    await check(last, 'A');
    db.exec('UPDATE versions SET generation=0');
    await assert.rejects(openActive(root, a), /Invalid index generation/);
    db.exec('DELETE FROM versions');
    await assert.rejects(switchIndex(root, null, b), /Missing index generation/);
  } finally {
    db.close();
  }
});

test('multi-segment rollback rejects damaged later segments and missing database pages before recovery', async (t) => {
  const { root, stage, check } = await versions(t);
  const a = await switchIndex(root, null, await stage('A'));
  const b = await stage('B');
  const path = await registry(root),
    journal = path + '-journal';
  const db = new DatabaseSync(path);
  const size = db.prepare('PRAGMA page_size').get().page_size;
  try {
    db.exec(
      'CREATE TABLE padding(x BLOB); BEGIN;' +
        ('INSERT INTO padding VALUES(zeroblob(' + (size - 500) + '));').repeat(24) +
        'COMMIT;',
    );
  } finally {
    db.close();
  }
  const clean = await readFile(path);
  const script = `
    import {DatabaseSync} from 'node:sqlite';
    const db=new DatabaseSync(${JSON.stringify(path)});
    db.exec("PRAGMA synchronous=FULL; PRAGMA cache_size=3; BEGIN IMMEDIATE; UPDATE versions SET active='uncommitted',generation=80; UPDATE padding SET x=randomblob(length(x));");
    process.kill(process.pid,'SIGKILL');
  `;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { timeout: 20000 });
  assert.ifError(child.error);
  assert.equal(child.signal, 'SIGKILL', child.stderr.toString());
  const dirty = await readFile(path),
    good = await readFile(journal);
  assert.ok(dirty.includes('uncommitted'));
  const magic = Buffer.from('d9d505f920a163d7', 'hex');
  const headers = [];
  for (let i = good.indexOf(magic); i >= 0; i = good.indexOf(magic, i + 8)) headers.push(i);
  assert.ok(headers.length > 2);
  const second = headers[1],
    page = second + good.readUInt32BE(second + 20);
  const badChecksum = Buffer.from(good);
  badChecksum[page + 4 + size] ^= 1;
  const badMagic = Buffer.from(good);
  badMagic.fill(0, second, second + 8);
  const badNumber = Buffer.from(good);
  badNumber.writeUInt32BE(0, page);
  const missing = Buffer.concat([good.subarray(0, page), good.subarray(page + size + 8)]);
  for (const corrupt of [good.subarray(0, page + size - 1), badChecksum, badNumber, missing, badMagic]) {
    await writeFile(journal, corrupt);
    await assert.rejects(openActive(root, a), /Damaged registry journal/);
    await assert.rejects(switchIndex(root, a, b), /Damaged registry journal/);
    await assert.rejects(snapshotIndex(root, a), /Damaged registry journal/);
    assert.deepEqual(await readFile(path), dirty);
    assert.deepEqual(await readFile(journal), corrupt);
  }
  await writeFile(journal, good);
  await writeFile(path, dirty.subarray(0, -size));
  await assert.rejects(openActive(root, a), /Damaged registry journal/);
  assert.deepEqual(await readFile(journal), good);
  // Only the exact pair from this interrupted transaction may be replayed.
  await writeFile(path, dirty);
  await check(a, 'A');
  assert.deepEqual(await readFile(path), clean);
  await assert.rejects(stat(journal), { code: 'ENOENT' });
  await check(await switchIndex(root, a, b), 'B');
  console.log(
    'Segments',
    headers.length,
    'bytes',
    good.length,
    'five corrupt journals and short database refused, byte-exact recovery',
  );
});

test('snapshot pins B2 and A while live channel advances to C3, isolated rollback verifies every row', async (t) => {
  const { root, stage, rows, check } = await versions(t);
  const a = await switchIndex(root, null, await stage('A'));
  const b = await switchIndex(root, a, await stage('B'));
  const c = await stage('C');
  let live;
  const folder = await snapshotIndex(root, b, {
    onPinned: async () => {
      live = await switchIndex(root, b, c);
    },
  });
  await check(live, 'C');
  assert.equal(live.generation, 3);
  await assert.rejects(openActive(folder, live), /not active/);
  async function verify(info, tag) {
    const reader = await openActive(folder, info);
    try {
      assert.equal(reader.generation, info.generation);
      for (const row of rows) assert.equal((await reader.read(row.k)).tag, tag);
    } finally {
      await reader.close();
    }
  }
  const copy = await openActive(folder, indexSource(b));
  await copy.close();
  assert.equal(copy.generation, b.generation);
  assert.notEqual(copy.version.scope, b.scope);
  await verify(copy.version, 'B');
  const restored = await switchIndex(folder, copy.version, indexSource(a), { rollback: true });
  assert.equal(restored.generation, 3);
  await verify(restored, 'A');
  await check(live, 'C');
  await assert.rejects(snapshotIndex(root, b), /Stale/);
  console.log('Verified snapshot B2 → A3 and live C3, rows per version', rows.length);
});

test('snapshot refuses stale, short, incomplete and over-budget copies without publication', async (t) => {
  const { root, stage, check } = await versions(t);
  const a = await switchIndex(root, null, await stage('A'));
  const b = await switchIndex(root, a, await stage('B'));
  const list = async () => (await readdir(root)).filter((f) => f.startsWith('snapshot-'));
  await assert.rejects(snapshotIndex(root, { ...b, generation: undefined }), /Pinned/);
  await assert.rejects(snapshotIndex(root, a), /Stale/);
  await assert.rejects(snapshotIndex(root, b, { reserveBytes: 10 ** 14 }), /reserve/);
  await assert.rejects(
    snapshotIndex(root, b, {
      onPinned() {
        throw Error('interrupted');
      },
    }),
    /interrupted/,
  );
  const previous = framePath(root, a);
  const intact = await readFile(previous);
  const db = new DatabaseSync(previous);
  try {
    db.exec("UPDATE records SET frame=X'00' WHERE seq=99");
  } finally {
    db.close();
  }
  await assert.rejects(snapshotIndex(root, b));
  assert.deepEqual(await list(), []);
  await writeFile(previous, intact.subarray(0, -4096));
  await assert.rejects(snapshotIndex(root, b));
  assert.deepEqual(await list(), []);
  await check(b, 'B');
  await writeFile(previous, intact);
  await check(await switchIndex(root, b, a, { rollback: true }), 'A');
});

test('SIGKILL before snapshot publication leaves no discoverable active registry and retry is independent', async (t) => {
  const { root, stage, check } = await versions(t);
  const a = await switchIndex(root, null, await stage('A'));
  const url = new URL('../src/offline-index.mjs', import.meta.url).href;
  const child = spawnSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `
    import {snapshotIndex} from '${url}';
    await snapshotIndex(${JSON.stringify(root)},${JSON.stringify(a)},{onPinned(){process.kill(process.pid,'SIGKILL')}});
  `,
    ],
    { timeout: 15000 },
  );
  assert.ifError(child.error);
  assert.equal(child.signal, 'SIGKILL', child.stderr.toString());
  const folders = (await readdir(root)).filter((n) => n.startsWith('snapshot-'));
  assert.equal(folders.length, 1);
  const partial = join(root, folders[0]);
  assert.deepEqual(await readdir(partial), ['registry.pending']);
  await assert.rejects(openActive(partial, indexSource(a)), /Incomplete snapshot/);
  await check(a, 'A');
  const next = await snapshotIndex(root, a);
  assert.notEqual(partial, next);
  const reader = await openActive(next, indexSource(a));
  try {
    assert.equal(reader.verifyAll(), 100);
  } finally {
    await reader.close();
  }
});

async function stagedPair(t) {
  const state = await versions(t);
  const a = await switchIndex(state.root, null, await state.stage('A'));
  const b = await switchIndex(state.root, a, await state.stage('B'));
  return { ...state, a, b };
}

test('SIGKILL during second version backup isolates partial snapshot and retry rolls back all rows', async (t) => {
  const { root, a, b, rows, check } = await stagedPair(t);
  const url = new URL('../src/offline-index.mjs', import.meta.url).href;
  const child = spawnSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `
 import {snapshotIndex} from '${url}';
 import {writeSync} from 'node:fs';
 await snapshotIndex(${JSON.stringify(root)},${JSON.stringify(b)},{
 onProgress({part,totalPages,remainingPages}){
 if(part==='previous' && remainingPages>0 && remainingPages<totalPages){
 writeSync(1,JSON.stringify([totalPages,remainingPages]));
 process.kill(process.pid,'SIGKILL');
 }
 }});
 `,
    ],
    { timeout: 20000 },
  );
  assert.ifError(child.error);
  assert.equal(child.signal, 'SIGKILL', child.stderr.toString());
  const [total, left] = JSON.parse(child.stdout);
  assert.ok(left > 0 && left < total);
  const folders = (await readdir(root)).filter((n) => n.startsWith('snapshot-'));
  assert.equal(folders.length, 1);
  const partial = join(root, folders[0]);
  assert.equal(await snapshotStatus(partial, b), 'pending');
  assert.equal((await stat(framePath(partial, b))).size, (await stat(framePath(root, b))).size);
  await stat(framePath(partial, a));
  await assert.rejects(openActive(partial, indexSource(b)), /Incomplete snapshot/);
  await assert.rejects(switchIndex(partial, null, indexSource(b)), /Incomplete snapshot/);
  const fresh = await snapshotIndex(root, b);
  assert.notEqual(fresh, partial);
  assert.equal(await snapshotStatus(fresh, b), 'published');
  async function readAll(info, tag) {
    const reader = await openActive(fresh, info);
    try {
      for (const row of rows) assert.equal((await reader.read(row.k)).tag, tag);
      return reader.version;
    } finally {
      await reader.close();
    }
  }
  const b2 = await readAll(indexSource(b), 'B');
  assert.equal(b2.generation, 2);
  const a3 = await switchIndex(fresh, b2, indexSource(a), { rollback: true });
  assert.equal(a3.generation, 3);
  await readAll(a3, 'A');
  await check(b, 'B');
  assert.equal(await snapshotStatus(partial, b), 'pending');
  console.log(
    'Killed previous backup after pages',
    total - left,
    'of',
    total,
    'fresh B2 and rollback A3 rows each',
    rows.length,
  );
});

test('directory scope prevents replay across identical snapshot generations', async (t) => {
  const { root, a, b, check } = await stagedPair(t);
  const dirs = await Promise.all([snapshotIndex(root, b), snapshotIndex(root, b)]);
  const pins = [];
  for (const dir of dirs) {
    const r = await openActive(dir, indexSource(b));
    pins.push(r.version);
    await r.close();
    assert.equal(r.generation, b.generation);
    await assert.rejects(openActive(dir, b), /Stale/);
    await assert.rejects(snapshotIndex(dir, b), /Stale/);
    await assert.rejects(switchIndex(dir, b, indexSource(a), { rollback: true }), /Stale/);
    await assert.rejects(switchIndex(dir, r.version, a, { rollback: true }), /Stale/);
  }
  assert.equal(new Set([b.scope, ...pins.map((p) => p.scope)]).size, 3);
  await assert.rejects(openActive(dirs[1], pins[0]), /Stale/);
  await assert.rejects(switchIndex(dirs[0], pins[1], indexSource(a)), /Stale/);
  await assert.rejects(switchIndex(root, { ...b, scope: undefined }, a), /Stale/);
  await check(b, 'B');
});

test('snapshot byte budget covers registry and both versions down to the last byte', async (t) => {
  const { root, a, b, check } = await stagedPair(t);
  const files = [await registry(root), framePath(root, b), framePath(root, a)];
  const sizes = await Promise.all(files.map(async (f) => (await stat(f)).size));
  const limit = sizes.reduce((x, y) => x + y);
  for (const maxBytes of [0, -1, NaN, 1.5, Infinity])
    await assert.rejects(snapshotIndex(root, b, { maxBytes }), /Invalid snapshot byte budget/);
  const parts = new Set();
  await assert.rejects(
    snapshotIndex(root, b, { maxBytes: limit - 1, onProgress: ({ part }) => parts.add(part) }),
    /budget exceeded/,
  );
  assert.ok(parts.has('active') && !parts.has('previous'));
  assert.equal((await readdir(root)).filter((n) => n.startsWith('snapshot-')).length, 0);
  const dir = await snapshotIndex(root, b, { maxBytes: limit, reserveBytes: 1 });
  assert.equal(await snapshotStatus(dir, b), 'published');
  await check(b, 'B');
  console.log('SQLite snapshot bytes registry, active, previous', sizes, 'limit', limit);
});

test('snapshot cleanup retains foreign files, pending marker and published siblings', async (t) => {
  const { root, b, check } = await stagedPair(t);
  const sibling = await snapshotIndex(root, b);
  const before = new Set(await readdir(root));
  let dir;
  await assert.rejects(
    snapshotIndex(root, b, {
      onPinned: async () => {
        dir = join(
          root,
          (await readdir(root)).find((n) => !before.has(n)),
        );
        await writeFile(join(dir, 'foreign'), 'keep');
        throw Error('stop before frames');
      },
    }),
    /stop before frames/,
  );
  assert.equal(await readFile(join(dir, 'foreign'), 'utf8'), 'keep');
  assert.equal(await snapshotStatus(dir, b), 'pending');
  assert.equal(await snapshotStatus(root, b), 'published');
  assert.equal(await snapshotStatus(sibling, b), 'published');
  const reader = await openActive(sibling, indexSource(b));
  try {
    assert.equal(reader.verifyAll(), 100);
  } finally {
    await reader.close();
  }
  await check(b, 'B');
});

test('published snapshot requires both trusted versions, checks stale pins and verifies an isolated rollback', async (t) => {
  const { root, a, b, check } = await stagedPair(t);
  const dir = await snapshotIndex(root, b);
  const srcA = indexSource(a),
    srcB = indexSource(b);
  const pin = await verifySnapshot(dir, srcB, srcA);
  assert.equal(pin.generation, 2);
  await assert.rejects(verifySnapshot(dir, b, srcA), /Stale/);
  await assert.rejects(verifySnapshot(dir, srcB, null), /Unexpected/);
  await assert.rejects(verifySnapshot(dir, srcB, srcB), /Incompatible/);
  const rolled = await switchIndex(dir, pin, srcA, { rollback: true });
  assert.deepEqual(await verifySnapshot(dir, rolled, srcB), rolled);
  const back = await switchIndex(dir, rolled, srcB, { rollback: true });
  assert.equal(back.generation, 4);
  await assert.rejects(verifySnapshot(dir, pin, srcA), /Stale/);
  assert.deepEqual(await verifySnapshot(dir, back, srcA), back);
  await check(b, 'B');
});
test('published single snapshot accepts explicit null only and cannot invent an earlier version', async (t) => {
  const { root, stage } = await versions(t);
  const a = await switchIndex(root, null, await stage('A'));
  const dir = await snapshotIndex(root, a);
  const ok = await verifySnapshot(dir, indexSource(a), null);
  assert.equal(ok.generation, 1);
  await assert.rejects(verifySnapshot(dir, ok, await stage('B')), /Unexpected/);
});
test('published snapshot with a lost registry stays absent after a rollback request', async (t) => {
  const { root, a, b, check } = await stagedPair(t);
  const dir = await snapshotIndex(root, b);
  const pin = await verifySnapshot(dir, indexSource(b), indexSource(a));
  await rm(await registry(dir));
  await assert.rejects(verifySnapshot(dir, pin, indexSource(a)), { code: 'ENOENT' });
  await assert.rejects(switchIndex(dir, pin, indexSource(a), { rollback: true }), { code: 'ENOENT' });
  assert.equal(await snapshotStatus(dir, b), 'absent');
  await check(b, 'B');
});
for (const slot of ['active', 'previous']) {
  test(
    'published snapshot refuses missing, truncated, substituted, damaged page and altered last record · ' +
      slot,
    async (t) => {
      const { root, a, b, rows, check } = await stagedPair(t);
      const srcA = indexSource(a),
        srcB = indexSource(b);
      for (const fault of ['missing', 'short', 'substituted', 'page', 'frame']) {
        const dir = await snapshotIndex(root, b);
        const pin = await verifySnapshot(dir, srcB, srcA);
        const channel = await registry(dir),
          before = await readFile(channel);
        const file = framePath(dir, slot === 'active' ? b : a);
        const bytes = await readFile(file);
        if (fault === 'missing') await rm(file);
        if (fault === 'short') await writeFile(file, bytes.subarray(0, -4096));
        if (fault === 'substituted')
          await writeFile(file, await readFile(framePath(dir, slot === 'active' ? a : b)));
        if (fault === 'page') {
          const size = bytes.readUInt16BE(16);
          assert.ok(size >= 512 && bytes.length >= size * 2);
          bytes.fill(0, size, 2 * size);
          await writeFile(file, bytes);
        }
        if (fault === 'frame') {
          const db = new DatabaseSync(file);
          try {
            assert.equal(
              db.prepare("UPDATE records SET frame=X'00' WHERE seq=?").run(rows.length - 1).changes,
              1,
            );
          } finally {
            db.close();
          }
        }
        const after = fault === 'missing' ? null : await readFile(file);
        assert.equal(await snapshotStatus(dir, b), 'published');
        await assert.rejects(verifySnapshot(dir, pin, srcA));
        await assert.rejects(switchIndex(dir, pin, srcA, { rollback: true }));
        assert.deepEqual(await readFile(channel), before);
        if (after) assert.deepEqual(await readFile(file), after);
        else await assert.rejects(stat(file), { code: 'ENOENT' });
        if (slot === 'previous') {
          const active = await openActive(dir, pin);
          try {
            assert.equal(active.verifyAll(), rows.length);
          } finally {
            await active.close();
          }
        }
        await check(b, 'B');
        console.log('Published snapshot', slot, fault, 'refused; registry unchanged');
      }
      const fresh = await snapshotIndex(root, b);
      const restored = await verifySnapshot(fresh, srcB, srcA);
      const rollback = await switchIndex(fresh, restored, srcA, { rollback: true });
      await verifySnapshot(fresh, rollback, srcB);
      await check(b, 'B');
    },
  );
}

test('same-size file replacement after scanning a slot cannot pass a stable-generation check', async (t) => {
  const { root, a, b, check } = await stagedPair(t);
  const srcA = indexSource(a),
    srcB = indexSource(b);
  for (const slot of ['active', 'previous', 'registry']) {
    const dir = await snapshotIndex(root, b);
    const file = slot === 'registry' ? await registry(dir) : framePath(dir, slot === 'active' ? b : a);
    const original = await readFile(file);
    const replacement = file + '.replacement';
    await writeFile(replacement, original, { mode: 0o600 });
    // Swap once both frame scans have finished, before the registry recheck.
    const close = DatabaseSync.prototype.close;
    let count = 0;
    const hook = t.mock.method(DatabaseSync.prototype, 'close', function () {
      close.call(this);
      if (++count === 3) renameSync(replacement, file);
    });
    try {
      await assert.rejects(verifySnapshot(dir, srcB, srcA), /files changed during verification/);
    } finally {
      hook.mock.restore();
    }
    assert.deepEqual(await readFile(file), original);
    const fresh = await verifySnapshot(dir, srcB, srcA);
    const rolled = await switchIndex(dir, fresh, srcA, { rollback: true });
    await verifySnapshot(dir, rolled, srcB);
  }
  await check(b, 'B');
});
