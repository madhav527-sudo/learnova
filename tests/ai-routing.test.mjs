import test from 'node:test';
import assert from 'node:assert/strict';

function getResponseCategory(message) {
  const lower = message.toLowerCase();
  if (lower.includes('explain') || lower.includes('what is') || lower.includes('define') || lower.includes('how does')) return 'explain';
  if (lower.includes('example') || lower.includes('show me') || lower.includes('demonstrate')) return 'example';
  if (lower.includes('quiz') || lower.includes('test')) return 'quiz';
  if (lower.includes('study plan') || lower.includes('what should i study') || lower.includes('plan')) return 'study_plan';
  return 'default';
}

test('getResponseCategory routes LearnMate prompts to expected categories', () => {
  assert.equal(getResponseCategory('Explain normalization simply'), 'explain');
  assert.equal(getResponseCategory('Give me an example of BCNF'), 'example');
  assert.equal(getResponseCategory('Quiz me on SQL joins'), 'quiz');
  assert.equal(getResponseCategory('What should I study next?'), 'study_plan');
  assert.equal(getResponseCategory('Hello!'), 'default');
});
