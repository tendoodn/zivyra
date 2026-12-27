// Disposable process only. A file signal controls progress, never a timing guess.
import { DatabaseSync } from 'node:sqlite';
import { existsSync, writeSync } from 'node:fs';
import { join } from 'node:path';
import { switchIndex } from '../src/offline-index.mjs';

const [role, root, from, to] = JSON.parse(process.argv[2]);
function waitForParent(status) {
  const deadline = performance.now() + 30000;
  const flag = new Int32Array(new SharedArrayBuffer(4));
  writeSync(1, status);
  while (!existsSync(join(root, role))) {
    if (performance.now() > deadline) throw Error('Missing parent signal');
    Atomics.wait(flag, 0, 0, 10);
  }
}
if (role === 'holder') {
  const exec = DatabaseSync.prototype.exec;
  DatabaseSync.prototype.exec = function (sql) {
    if (sql === 'COMMIT;') waitForParent('pending');
    return exec.call(this, sql);
  };
  await switchIndex(root, from, to);
} else {
  try {
    await switchIndex(root, from, to);
    throw Error('Concurrent publication');
  } catch (err) {
    if (err.errcode !== 5) throw err; // SQLITE_BUSY
    waitForParent('busy');
  }
  // Retry with the same source, never silently overwrite another winner.
  try {
    await switchIndex(root, from, to);
  } catch (err) {
    if (err.message !== 'Stale index transition') throw err;
    process.exitCode = 3;
  }
}
