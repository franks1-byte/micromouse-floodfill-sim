import assert from 'node:assert/strict';
import test from 'node:test';
import { buildStarterCode, simulateStep } from '../src/engine.js';
test('micromouse-floodfill-sim converges toward target and emits board sketch', () => {
  const res = simulateStep({ x: 0, y: 0 }, 150, 100, 24);
  assert.ok(res.errorAfter < res.distBefore);
  assert.ok(buildStarterCode().includes('Teensy 4.0 + VL53L0X'));
});
