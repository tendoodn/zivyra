import test from 'node:test';
import assert from 'node:assert/strict';
import { solarGate } from '../src/solar-gate.mjs';
import { termCheck } from '../src/term-check.mjs';
import { gateStatus } from '../web/gate-panel.mjs';
test('Kinh Trập · one instant, two apparent branches, mixed sources unchanged', () => {
  const clock = (4 * 24 + 23) * 3600 + 120;
  const gate = termCheck({ year: 2014, month: 3, day: 5, hour: 23, minute: 2 });
  const saved = structuredClone(gate);
  const rows = solarGate(gate, clock);
  assert.deepEqual(
    rows.map((r) => r.branch),
    [11, 11, 0],
  );
  assert.deepEqual(gate, saved);
  assert.equal(gateStatus(gate, clock).split, true);
  assert.equal(gateStatus(gate, clock).after[0], true);
});
test('sample hours protect the boundary, reject incomplete minutes and mark adjacent days', () => {
  const jan = { year: 2025, month: 1 };
  assert.equal(solarGate(jan, 28 * 86400 + 13 * 60)[1].branch, null);
  assert.equal(solarGate(jan, 28 * 86400 + 5 * 60)[1].dayOffset, -1);
  assert.equal(solarGate({ year: 2025, month: 11 }, 86340)[2].dayOffset, 1);
  for (const clock of [-60, 1, 31 * 86400, NaN]) assert.deepEqual(solarGate(jan, clock), []);
});
