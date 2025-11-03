import { performance } from 'perf_hooks';
import { InMemoryVectorIndex, VectorItem } from '../../video-3-basic-vector-indexing/src/knn-index';

export async function measureLatency(
  index: InMemoryVectorIndex,
  query: number[],
  k: number
): Promise<number> {
  const start = performance.now();
  index.search(query, k);
  const end = performance.now();
  return end - start;
}

export async function measureBatchLatency(
  index: InMemoryVectorIndex,
  queries: number[][],
  k: number
): Promise<number[]> {
  return queries.map(q => {
    const start = performance.now();
    index.search(q, k);
    const end = performance.now();
    return end - start;
  });
}

export async function simulateConcurrency(
  index: InMemoryVectorIndex,
  query: number[],
  k: number,
  concurrency: number
): Promise<number[]> {
  const tasks = Array.from({ length: concurrency }, () => measureLatency(index, query, k));
  return Promise.all(tasks);
}
