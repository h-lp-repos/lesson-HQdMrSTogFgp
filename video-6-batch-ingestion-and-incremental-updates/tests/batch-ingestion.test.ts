import { batchIngest, updateIndex } from '../src/batch-ingestion';
import { InMemoryVectorIndex, VectorItem } from '../../video-3-basic-vector-indexing/src/knn-index';

describe('batchIngest and updateIndex', () => {
  it('batches items into index', () => {
    const index = new InMemoryVectorIndex();
    const items: VectorItem[] = [
      { id: '1', vector: [1] },
      { id: '2', vector: [2] },
      { id: '3', vector: [3] },
    ];
    batchIngest(index, items, 2);
    // @ts-ignore
    expect((index as any).items.length).toBe(3);
  });

  it('updates index by adding and removing items', () => {
    const index = new InMemoryVectorIndex();
    const initial: VectorItem[] = [{ id: 'a', vector: [1] }];
    batchIngest(index, initial, 1);
    updateIndex(index, [{ id: 'b', vector: [2] }], ['a']);
    // @ts-ignore
    const ids = (index as any).items.map((i: VectorItem) => i.id);
    expect(ids).toEqual(['b']);
  });
});
