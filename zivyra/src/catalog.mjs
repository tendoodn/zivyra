import { createHash } from 'node:crypto';
import { constants } from 'node:fs';
import { lstat, open, realpath, stat } from 'node:fs/promises';
import { resolve, dirname, basename } from 'node:path';

export const TAG = 'final-edition';
export const REPO = 'Renhuai123/ziwei-doushu';
export const RELEASE_TOTAL_BYTES = 38_577_854_830;
const required = new Set([
  'MANIFEST.json','SHA256SUMS.txt','query-offline.mjs',
  'solar-to-universal-bc4713-ad2099.jsonl.zst',
  'global-true-solar-time.jsonl.zst','yangzhai-64-tianji.json.zst'
]);
const safeName = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
const digestRx = /^sha256:[0-9a-f]{64}$/;

export function validateCatalog(catalog, {fixture=false} = {}) {
  if (!catalog || typeof catalog !== 'object' || !Array.isArray(catalog.assets)) throw new Error('Invalid catalog');
  if (!fixture && (catalog.repo !== REPO || catalog.tag !== TAG)) throw new Error('Wrong release');
  const names = new Set(), indexes = new Set();
  let total = 0;
  for (const a of catalog.assets) {
    if (!a || typeof a.name !== 'string' || !safeName.test(a.name) || basename(a.name) !== a.name || names.has(a.name)) throw new Error('Unsafe or duplicate asset name');
    if (!Number.isSafeInteger(a.size) || a.size <= 0 || !digestRx.test(a.digest)) throw new Error('Invalid size or digest');
    names.add(a.name); total += a.size;
    if (!Number.isSafeInteger(total)) throw new Error('Size overflow');
    if (!fixture) {
      const m = /^jiazi-(\d{2})-[a-z]+\.jsonl\.zst$/.exec(a.name);
      if (m) {
        const n = Number(m[1]);
        if (n > 59 || indexes.has(n)) throw new Error('Invalid or duplicate shard index');
        indexes.add(n);
      } else if (!required.has(a.name)) throw new Error('Unexpected non-shard asset');
      if (a.url !== 'https://github.com/'+REPO+'/releases/download/'+TAG+'/'+a.name) throw new Error('Unexpected release URL');
    }
  }
  if (!fixture && (names.size !== 66 || indexes.size !== 60 || total !== RELEASE_TOTAL_BYTES || [...required].some(n => !names.has(n)))) throw new Error('Incomplete or changed pinned release');
  return {count:names.size,totalBytes:total,shards:indexes.size};
}

/** Verify compressed file bytes against pinned GitHub metadata. No extraction/reading corpus. */
export async function verifyAsset(root, asset) {
  validateCatalog({assets:[asset]}, {fixture:true});
  const base = await realpath(root);
  if (!(await stat(base)).isDirectory()) throw new Error('Root must be directory');
  const file = resolve(base, asset.name);
  if (dirname(file) !== base) throw new Error('Path escape');
  let info;
  try { info = await lstat(file); } catch (e) { if (e.code === 'ENOENT') return {name:asset.name,status:'MISSING'}; throw e; }
  if (!info.isFile() || info.isSymbolicLink()) return {name:asset.name,status:'UNSAFE'};
  if (info.size !== asset.size) return {name:asset.name,status:'SIZE_MISMATCH'};
  const handle = await open(file, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const before = await handle.stat();
    if (!before.isFile() || before.size !== asset.size || before.ino !== info.ino || before.dev !== info.dev) return {name:asset.name,status:'CHANGED'};
    const hash = createHash('sha256');
    let count = 0;
    const stream = handle.createReadStream({autoClose:false});
    for await (const chunk of stream) { hash.update(chunk); count += chunk.length; }
    const after = await handle.stat();
    if (count !== asset.size || after.size !== before.size || after.mtimeMs !== before.mtimeMs || after.ctimeMs !== before.ctimeMs) return {name:asset.name,status:'CHANGED'};
    return {name:asset.name,status:('sha256:'+hash.digest('hex') === asset.digest) ? 'VERIFIED' : 'HASH_MISMATCH'};
  } finally { await handle.close(); }
}
export async function verifyCatalog(root, catalog, {fixture=false}={}) {
  const summary = validateCatalog(catalog,{fixture});
  const results = [];
  for (const asset of catalog.assets) results.push(await verifyAsset(root,asset));
  // Integrity alone never grants license or interpretive correctness.
  return {...summary,verified:results.filter(x=>x.status==='VERIFIED').length,results,interpretationEnabled:false,licenseStatus:'HOLD'};
}
