import { InMemoryVectorIndex, VectorItem } from '../src/knn-index';

describe('InMemoryVectorIndex', () => {
  it('returns nearest neighbors', () => {
    const index = new InMemoryVectorIndex();
    const items: VectorItem[] = [
      { id: 'a', vector: [1,0] },
      { id: 'b', vector: [0,1] },
      { id: 'c', vector: [1,1] }
    ];
    items.forEach(item => index.add(item));
    const results = index.search([1,1], 2).map(i => i.id);
    expect(results).toEqual(['c','a']);
  });
});
