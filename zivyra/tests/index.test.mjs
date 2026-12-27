import { DatabaseSync } from 'node:sqlite';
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
  await assert.rejects(
    frameIndex(path, digest, output + '.bad', ...args.slice(3), { batch: 10 }),
    /Digest/,
  );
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
    const b = { ...(await stage('B')), generation: 2 },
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
  test(
    'two processes switch A concurrently, first writer ' + (crash ? 'killed' : 'committed'),
    async (t) => {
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
        if (crash) first.child.kill('SIGKILL');
        else await writeFile(join(root, 'holder'), 'commit');
        assert.deepEqual(await first.done, crash ? [null, 'SIGKILL'] : [0, null]);
        await check(crash ? a : b, crash ? 'A' : 'B');
        await writeFile(join(root, 'contender'), 'retry');
        assert.deepEqual(await second.done, [crash ? 0 : 3, null]);
        const winner = { ...(crash ? c : b), generation: 2 };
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
    },
  );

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
    const c4 = await switchIndex(root, { ...a, generation: reader.generation }, c);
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
  await assert.rejects(switchIndex(root, { ...a, generation: 1 }, b), /Stale/);
  await check({ ...a, generation: 0 }, 'A');
  const now = await switchIndex(root, { ...a, generation: 0 }, b);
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
  console.log(
    'Spill bytes',
    dirty.length,
    'journal bytes',
    good.length,
    'byte-exact recovery, B2 activated',
  );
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
