import { FaissFlatIndex } from '../src/faiss-index';

describe('FaissFlatIndex', () => {
  it('initializes and searches', () => {
    const idx = new FaissFlatIndex(2);
    idx.add([[1,2],[2,3]]);
    const result = idx.search([1,2], 1);
    expect(result.ids.length).toBe(1);
    expect(result.distances.length).toBe(1);
  });
});
