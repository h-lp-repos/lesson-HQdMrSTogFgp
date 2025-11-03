import { cosineSimilarity } from '../src/cosine';

describe('cosineSimilarity', () => {
  it('calculates correct similarity for identical vectors', () => {
    expect(cosineSimilarity([1, 2, 3], [1, 2, 3])).toBeCloseTo(1);
  });

  it('calculates correct similarity for orthogonal vectors', () => {
    expect(cosineSimilarity([1, 0], [0, 1])).toBeCloseTo(0);
  });
});
