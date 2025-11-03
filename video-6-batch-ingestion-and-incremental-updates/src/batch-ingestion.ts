import { InMemoryVectorIndex, VectorItem } from '../../video-3-basic-vector-indexing/src/knn-index';

export function batchIngest(
  index: InMemoryVectorIndex,
  items: VectorItem[],
  batchSize: number
): void {
  for (let i = 0; i < items.length; i += batchSize) {
    index.add(items[i]);
  }
}

export function updateIndex(
  index: InMemoryVectorIndex,
  toAdd: VectorItem[],
  toRemoveIds: string[]
): void {
  toAdd.forEach(item => index.add(item));
  // @ts-ignore
  (index as any).items = (index as any).items.filter((i: VectorItem) => !toRemoveIds.includes(i.id));
}
