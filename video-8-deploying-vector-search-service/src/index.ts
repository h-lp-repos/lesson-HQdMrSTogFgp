import express from 'express';
import { InMemoryVectorIndex, VectorItem } from '../../video-3-basic-vector-indexing/src/knn-index';

const app = express();
app.use(express.json());

const index = new InMemoryVectorIndex();
const items: VectorItem[] = [
  { id: 'a', vector: [1, 0] },
  { id: 'b', vector: [0, 1] },
];
items.forEach(i => index.add(i));

app.post('/search', (req, res) => {
  const { query, k } = req.body as { query: number[]; k: number };
  const results = index.search(query, k);
  res.json({ results });
});

export default app;

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Vector search API listening at http://localhost:${port}`);
  });
}
