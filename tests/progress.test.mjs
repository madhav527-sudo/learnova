import test from 'node:test';
import assert from 'node:assert/strict';

function subjectProgressPercent(completedConcepts, totalConcepts) {
  if (totalConcepts <= 0) return 0;
  return Math.round((completedConcepts / totalConcepts) * 100);
}

function overallProgress(percents) {
  if (percents.length === 0) return 0;
  return Math.round(percents.reduce((a, b) => a + b, 0) / percents.length);
}

test('subjectProgressPercent handles zero and partial completion', () => {
  assert.equal(subjectProgressPercent(0, 0), 0);
  assert.equal(subjectProgressPercent(3, 4), 75);
  assert.equal(subjectProgressPercent(4, 4), 100);
});

test('overallProgress averages enrolled subject percentages', () => {
  assert.equal(overallProgress([]), 0);
  assert.equal(overallProgress([60, 80, 100]), 80);
});
