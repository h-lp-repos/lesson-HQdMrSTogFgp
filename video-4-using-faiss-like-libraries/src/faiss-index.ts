import { IndexFlatL2 } from 'faiss-node';

export class FaissFlatIndex {
  private index: any;

  constructor(dim: number) {
    this.index = new IndexFlatL2(dim);
  }

  add(vectors: number[][]): void {
    this.index.add(vectors);
  }

  search(query: number[], k: number): { ids: number[]; distances: number[] } {
    const [ids, distances] = this.index.search(query, k);
    return { ids, distances };
  }
}
