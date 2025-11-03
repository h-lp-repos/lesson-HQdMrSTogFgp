import request from 'supertest';
import app from '../src/index';

describe('API /search', () => {
  it('returns search results', async () => {
    const response = await request(app)
      .post('/search')
      .send({ query: [1, 0], k: 1 });
    expect(response.status).toBe(200);
    expect(response.body.results).toBeDefined();
  });
});
