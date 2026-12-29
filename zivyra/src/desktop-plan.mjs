// Local inventory, never an import or a grant to use chart text.
import { validateCatalog } from './catalog.mjs';
const sum = (a, k) => a.reduce((n, x) => n + x[k], 0);
export function desktopPlan(catalog, results, available, raw) {
  const { totalBytes } = validateCatalog(catalog);
  const states = new Map(results.map((r) => [r.name, r.status]));
  if (!Number.isSafeInteger(available) || available < 0 || results.length !== 66 || states.size !== 66)
    throw Error('Invalid inventory');
  const entries = catalog.assets.map(({ name, size, digest, url }) => {
    const status = states.get(name);
    if (!['VERIFIED', 'MISSING', 'CHANGED', 'UNSAFE', 'SIZE_MISMATCH', 'HASH_MISMATCH'].includes(status))
      throw Error('Unknown asset or status');
    const shard = name.startsWith('jiazi-');
    const role = shard
      ? 'chart'
      : name.startsWith('global-')
        ? 'coordinates'
        : name.startsWith('yangzhai-')
          ? 'quotes'
          : name.startsWith('solar-')
            ? 'calendar'
            : name.endsWith('.mjs')
              ? 'external-cli'
              : 'metadata';
    const item = { name, status, role, size, digest, url };
    if (shard) {
      const number = Number(name.slice(6, 8));
      const record = raw[number];
      if (
        record?.name !== name ||
        record.size !== size ||
        !Number.isSafeInteger(record.raw) ||
        record.raw < size
      )
        throw Error('Unexpected shard metadata');
      item.rawBytes = record.raw;
      item.charts = 8640;
    }
    return item;
  });
  const verified = entries.filter((e) => e.status === 'VERIFIED');
  const missing = entries.filter((e) => e.status === 'MISSING');
  const conflicts = entries.filter((e) => !['VERIFIED', 'MISSING'].includes(e.status));
  const need = totalBytes - sum(verified, 'size');
  const parts = entries.filter((e) => e.role === 'chart');
  const largest = Math.max(...parts.map((r) => r.rawBytes));
  return {
    release: catalog.source,
    bytes: {
      totalBytes,
      verified: sum(verified, 'size'),
      missing: sum(missing, 'size'),
      toRecheck: sum(conflicts, 'size'),
      requiredWithoutDeletingFiles: need,
      available,
      shortfall: Math.max(0, need - available),
      largestRawShard: largest,
      rawShards: sum(parts, 'rawBytes'),
    },
    files: {
      verified: verified.length,
      missing: missing.length,
      conflicts: conflicts.length,
      verifiedShards: verified.filter((e) => e.role === 'chart').length,
    },
    integrityComplete: verified.length === 66,
    interpretationEnabled: false,
    licenseStatus: 'HOLD',
    entries,
  };
}

// Match the exact final-edition key. A route never asserts the record exists.
export function shardForKey(key, plan) {
  if (
    typeof key !== 'string' ||
    !/^[0-5]\d-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|30)-(?:[0-9]|1[01])-(?:male|female)$/.test(key)
  )
    return null;
  const prefix = 'jiazi-' + key.slice(0, 2) + '-';
  const found = plan.entries.find((a) => a.role === 'chart' && a.name.startsWith(prefix));
  return found ? { name: found.name, status: found.status, interpretationEnabled: false } : null;
}
