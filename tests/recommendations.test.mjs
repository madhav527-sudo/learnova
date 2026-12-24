import test from 'node:test';
import assert from 'node:assert/strict';

function mapRecommendationType(type) {
  const lower = (type || '').toLowerCase();
  if (lower.includes('quiz')) return 'quiz';
  if (lower.includes('video') || lower.includes('session')) return 'video';
  if (lower.includes('practice')) return 'practice';
  return 'reading';
}

test('mapRecommendationType maps API categories to card variants', () => {
  assert.equal(mapRecommendationType('TAKE_QUIZ'), 'quiz');
  assert.equal(mapRecommendationType('WATCH_SESSION'), 'video');
  assert.equal(mapRecommendationType('PRACTICE_SET'), 'practice');
  assert.equal(mapRecommendationType('REVISE_TOPIC'), 'reading');
});
