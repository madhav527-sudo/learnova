import test from 'node:test';
import assert from 'node:assert/strict';

function homeRouteForRole(role) {
  if (role === 'TEACHER') return '/teacher';
  if (role === 'ADMIN') return '/admin';
  return '/dashboard';
}

test('homeRouteForRole returns canonical route per role', () => {
  assert.equal(homeRouteForRole('STUDENT'), '/dashboard');
  assert.equal(homeRouteForRole('TEACHER'), '/teacher');
  assert.equal(homeRouteForRole('ADMIN'), '/admin');
});
