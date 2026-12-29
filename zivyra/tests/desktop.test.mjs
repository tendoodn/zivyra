import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { desktopPlan, shardForKey } from '../src/desktop-plan.mjs';
const read = (name) => readFileSync(new URL('../evidence/' + name, import.meta.url), 'utf8');
const cat = JSON.parse(read('release-assets.json'));
const raw = JSON.parse(read('r28/shards.json'));
const states = (status) => cat.assets.map(({ name }) => ({ name, status }));
test('Desktop inventory · empty, partial, changed and simulated complete remain unlicensed', () => {
  const empty = desktopPlan(cat, states('MISSING'), 0, raw);
  assert.equal(empty.bytes.shortfall, 38577854830);
  assert.equal(empty.bytes.rawShards, 2362348330494);
  assert.equal(empty.bytes.largestRawShard, 39499511611);
  const fileList = states('VERIFIED');
  const full = desktopPlan(cat, fileList, 1, raw);
  assert.equal(full.integrityComplete, true);
  assert.equal(full.interpretationEnabled, false);
  assert.equal(full.files.verifiedShards, 60);
  const already = cat.assets[0].size;
  fileList[0].status = 'MISSING';
  fileList[1].status = 'HASH_MISMATCH';
  const partial = desktopPlan(cat, fileList, already, raw);
  assert.equal(partial.bytes.missing, already);
  assert.equal(partial.bytes.shortfall, cat.assets[1].size);
  assert.equal(partial.files.conflicts, 1);
  assert.equal(partial.licenseStatus, 'HOLD');
  assert.throws(() => desktopPlan(cat, fileList, -1, raw));
  assert.throws(() => desktopPlan(cat, fileList, 0, [...raw].reverse()));
  assert.throws(() => desktopPlan(cat, fileList.slice(1), 0, raw));
});
test('Exact target selection across all 518400 potential keys. No fallback or identity in output', () => {
  const p = desktopPlan(cat, states('MISSING'), 1, raw);
  const pad = (x) => String(x).padStart(2, '0');
  let checked = 0;
  for (let i = 0; i < 60; i++)
    for (let m = 1; m <= 12; m++)
      for (let d = 1; d <= 30; d++)
        for (let h = 0; h < 12; h++)
          for (const sex of ['male', 'female']) {
            const route = shardForKey([pad(i), pad(m), pad(d), h, sex].join('-'), p);
            assert.equal(route.name, raw[i].name);
            assert.equal(route.status, 'MISSING');
            assert.equal(route.interpretationEnabled, false);
            checked++;
          }
  assert.equal(checked, 518400);
  for (const bad of [
    '60-01-01-1-male',
    '05-13-01-1-male',
    '05-12-31-1-male',
    '05-01-01-01-male',
    '05-01-01-12-female',
    '05-01-01-0-other',
    null,
    [],
  ])
    assert.equal(shardForKey(bad, p), null);
  assert.deepEqual(Object.keys(shardForKey('01-05-17-10-male', p)), [
    'name',
    'status',
    'interpretationEnabled',
  ]);
});
test('Calendar coverage totals distinguish physical dates from distinct Ouranic keys', () => {
  const rows = read('r28/coverage.csv')
    .trim()
    .split('\n')
    .slice(1)
    .map((row) => row.split(',').map(Number));
  assert.equal(rows.length, 60);
  rows.forEach(([i, days, all, cn, here, rest], j) => {
    assert.equal(i, j);
    assert.equal(all, 8640);
    assert.equal(rest + here, all);
    assert.ok(days >= 360 && cn * 24 >= here && here > 0);
  });
  assert.deepEqual(
    [1, 2, 3, 4, 5].map((i) => rows.reduce((n, r) => n + r[i], 0)),
    [2488070, 518400, 27394, 511560, 6840],
  );
});
