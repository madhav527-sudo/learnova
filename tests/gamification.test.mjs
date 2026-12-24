import test from 'node:test';
import assert from 'node:assert/strict';

function xpProgress(currentXp) {
  return ((currentXp % 500) / 500) * 100;
}

function nextStreak(currentStreak, practicedToday, practicedYesterday) {
  if (practicedToday) return currentStreak;
  if (practicedYesterday) return currentStreak + 1;
  return 1;
}

test('xpProgress computes percentage inside current level bracket', () => {
  assert.equal(xpProgress(0), 0);
  assert.equal(xpProgress(250), 50);
  assert.equal(xpProgress(750), 50);
});

test('nextStreak increments consecutive days and resets after gap', () => {
  assert.equal(nextStreak(5, true, true), 5);
  assert.equal(nextStreak(5, false, true), 6);
  assert.equal(nextStreak(5, false, false), 1);
});
