import { measureLatency, measureBatchLatency, simulateConcurrency } from '../src/benchmark';
import { InMemoryVectorIndex, VectorItem } from '../../video-3-basic-vector-indexing/src/knn-index';

describe('benchmark functions', () => {
  const index = new InMemoryVectorIndex();
  const items: VectorItem[] = [
    { id: 'a', vector: [1] },
    { id: 'b', vector: [2] },
  ];
  items.forEach(i => index.add(i));

  it('measures latency', async () => {
    const t = await measureLatency(index, [1], 1);
    expect(typeof t).toBe('number');
  });

  it('measures batch latency', async () => {
    const ts = await measureBatchLatency(index, [[1], [2]], 1);
    expect(ts.length).toBe(2);
  });

  it('simulates concurrency', async () => {
    const ts = await simulateConcurrency(index, [1], 1, 3);
    expect(ts.length).toBe(3);
  });
});
