import test from 'node:test';
import assert from 'node:assert/strict';

function isPublicPath(pathname) {
  const publicPaths = ['/', '/login', '/register', '/api/auth'];
  return publicPaths.some(p => pathname === p || pathname.startsWith('/api/auth'));
}

test('isPublicPath allows landing, auth pages, and NextAuth routes', () => {
  assert.equal(isPublicPath('/'), true);
  assert.equal(isPublicPath('/login'), true);
  assert.equal(isPublicPath('/register'), true);
  assert.equal(isPublicPath('/api/auth/session'), true);
  assert.equal(isPublicPath('/dashboard'), false);
  assert.equal(isPublicPath('/admin'), false);
});
