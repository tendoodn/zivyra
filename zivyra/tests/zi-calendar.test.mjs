import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const csv = (file) =>
  readFileSync(new URL('../evidence/' + file, import.meta.url), 'utf8')
    .trim()
    .split('\n')
    .slice(1)
    .map((line) => line.split(','));
test('Late Zi · all changes of calendar agreement checked against independent civil intervals', () => {
  const flags = new Map();
  for (const [a, b, , kind] of csv('r28/gaps.csv')) {
    for (let t = Date.parse(a); t <= Date.parse(b); t += 86400000) flags.set(t, kind);
  }
  const expected = [];
  const last = Date.parse('2050-12-31');
  for (let t = Date.parse('1976-01-01'); t <= last; t += 86400000) {
    const now = flags.get(t) || 'same';
    const next = t === last ? 'HOLD' : flags.get(t + 86400000) || 'same';
    if (now !== next) expected.push([new Date(t).toISOString().slice(0, 10), now, next]);
  }
  assert.deepEqual(csv('r29/zi.csv'), expected);
  assert.equal(expected.length, 93);
  assert.equal(expected.filter((x) => x[1] === 'same' && x[2] !== 'HOLD').length, 31);
  assert.equal(expected.filter((x) => x[2] === 'same').length, 31);
});
