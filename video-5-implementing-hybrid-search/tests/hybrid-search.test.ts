import { hybridSearch, ItemWithMetadata } from '../src/hybrid-search';

describe('hybridSearch', () => {
  const items: ItemWithMetadata[] = [
    { id: 'a', vector: [1,0], metadata: { tag: 'keep' } },
    { id: 'b', vector: [0,1], metadata: { tag: 'drop' } },
    { id: 'c', vector: [1,1], metadata: { tag: 'keep' } },
  ];
  it('filters and ranks items', () => {
    const results = hybridSearch(items, [1,1], m => m.tag === 'keep', 2);
    expect(results.map(r => r.id)).toEqual(['c','a']);
  });
});
