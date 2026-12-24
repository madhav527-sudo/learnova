import test from 'node:test';
import assert from 'node:assert/strict';

function truncate(str, length) {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

test('truncate keeps short strings and shortens long strings', () => {
  assert.equal(truncate('Learnova', 20), 'Learnova');
  assert.equal(truncate('Database Management Systems', 8), 'Database...');
});

test('cn filters falsy class names cleanly', () => {
  assert.equal(cn('btn', false, null, undefined, 'primary'), 'btn primary');
});
