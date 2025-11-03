export interface VectorItem {
  id: string;
  vector: number[];
}

export class InMemoryVectorIndex {
  private items: VectorItem[] = [];

  add(item: VectorItem): void {
    this.items.push(item);
  }

  search(query: number[], k: number): VectorItem[] {
    const scores = this.items.map(item => ({
      item,
      score: cosine(query, item.vector)
    }));
    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, k).map(s => s.item);
  }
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
