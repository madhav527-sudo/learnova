import test from 'node:test';
import assert from 'node:assert/strict';

function calculateLevel(xp) {
  return Math.floor(xp / 500) + 1;
}

function xpForNextLevel(currentXp) {
  return calculateLevel(currentXp) * 500;
}

function getInitials(name) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function formatDuration(minutes) {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}

function formatNumber(num) {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

test('calculateLevel computes expected level brackets', () => {
  assert.equal(calculateLevel(0), 1);
  assert.equal(calculateLevel(499), 1);
  assert.equal(calculateLevel(500), 2);
  assert.equal(calculateLevel(1250), 3);
});

test('xpForNextLevel returns next milestone threshold', () => {
  assert.equal(xpForNextLevel(0), 500);
  assert.equal(xpForNextLevel(500), 1000);
  assert.equal(xpForNextLevel(1250), 1500);
});

test('getInitials returns up to two uppercase letters', () => {
  assert.equal(getInitials('Rahul Mehta'), 'RM');
  assert.equal(getInitials('Anita'), 'A');
  assert.equal(getInitials('Prof Anita Sharma'), 'PA');
});

test('formatDuration handles minutes and hours', () => {
  assert.equal(formatDuration(45), '45m');
  assert.equal(formatDuration(60), '1h');
  assert.equal(formatDuration(90), '1h 30m');
});

test('formatNumber abbreviates thousands and millions', () => {
  assert.equal(formatNumber(420), '420');
  assert.equal(formatNumber(1500), '1.5K');
  assert.equal(formatNumber(2500000), '2.5M');
});
