import { DatabaseSync } from 'node:sqlite';
import { spawnSync } from 'node:child_process';
import charts from './fixtures/horoscope.json' with { type: 'json' };

import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm, stat, symlink } from 'node:fs/promises';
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

test('explicit version switch and rollback, with stale, partial and damaged candidates', async (t) => {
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
  const a = await stage('A');
  await switchIndex(root, null, a);
  const pinned = await openActive(root, a);
  try {
    const b = await stage('B'),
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
    await switchIndex(root, b, a, { rollback: true });
    await check(a, 'A');
    await assert.rejects(openActive(root, b), /not active/);
    await assert.rejects(switchIndex(root, b, a), /Stale/);
  } finally {
    await pinned.close();
  }
});
