import test from 'node:test';
import assert from 'node:assert/strict';

function clampProgress(value) {
  return Math.min(100, Math.max(0, value));
}

test('clampProgress bounds progress percentages between 0 and 100', () => {
  assert.equal(clampProgress(-15), 0);
  assert.equal(clampProgress(42), 42);
  assert.equal(clampProgress(130), 100);
});
