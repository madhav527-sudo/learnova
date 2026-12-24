import test from 'node:test';
import assert from 'node:assert/strict';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isStrongEnoughPassword(pw) {
  return typeof pw === 'string' && pw.length >= 6;
}

function isAllowedRole(role) {
  return role === 'STUDENT' || role === 'TEACHER' || role === 'ADMIN';
}

test('email validation accepts standard addresses and rejects invalid ones', () => {
  assert.equal(isValidEmail('rahul@learnova.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('missing@domain'), false);
});

test('password policy checks minimum length', () => {
  assert.equal(isStrongEnoughPassword('student123'), true);
  assert.equal(isStrongEnoughPassword('12345'), false);
});

test('role guard restricts to known roles', () => {
  assert.equal(isAllowedRole('STUDENT'), true);
  assert.equal(isAllowedRole('TEACHER'), true);
  assert.equal(isAllowedRole('ADMIN'), true);
  assert.equal(isAllowedRole('SUPERUSER'), false);
});
