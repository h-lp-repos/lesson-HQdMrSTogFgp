export interface ItemWithMetadata {
  id: string;
  vector: number[];
  metadata: Record<string, any>;
}

export function hybridSearch(
  items: ItemWithMetadata[],
  queryVector: number[],
  filter: (metadata: Record<string, any>) => boolean,
  k: number
): ItemWithMetadata[] {
  const filtered = items.filter(item => filter(item.metadata));
  filtered.forEach(item => {
    (item as any).score = cosine(queryVector, item.vector);
  });
  filtered.sort((a, b) => (b as any).score - (a as any).score);
  return filtered.slice(0, k);
}

function cosine(a: number[], b: number[]): number {
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return normA && normB ? dot / (Math.sqrt(normA) * Math.sqrt(normB)) : 0;
}
