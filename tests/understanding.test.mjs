import test from 'node:test';
import assert from 'node:assert/strict';

function getUnderstandingLabel(level) {
  switch (level) {
    case 1: return 'Not Understood';
    case 2: return 'Partially Understood';
    case 3: return 'Understood';
    case 4: return 'Well Understood';
    case 5: return 'Mastered';
    default: return 'Not Rated';
  }
}

function getUnderstandingColor(level) {
  switch (level) {
    case 1: return '#EF4444';
    case 2: return '#F59E0B';
    case 3: return '#3B82F6';
    case 4: return '#10B981';
    case 5: return '#7C3AED';
    default: return '#94A3B8';
  }
}

test('getUnderstandingLabel maps rating levels accurately', () => {
  assert.equal(getUnderstandingLabel(1), 'Not Understood');
  assert.equal(getUnderstandingLabel(3), 'Understood');
  assert.equal(getUnderstandingLabel(5), 'Mastered');
  assert.equal(getUnderstandingLabel(0), 'Not Rated');
});

test('getUnderstandingColor returns distinct palette colors', () => {
  assert.equal(getUnderstandingColor(1), '#EF4444');
  assert.equal(getUnderstandingColor(4), '#10B981');
  assert.equal(getUnderstandingColor(5), '#7C3AED');
  assert.equal(getUnderstandingColor(9), '#94A3B8');
});
