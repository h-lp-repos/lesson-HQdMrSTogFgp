# Video 8: Deploying a Vector Search Service with TypeScript

Build a REST API exposing vector search capabilities.

## Exercise

1. Open `src/index.ts`.
2. Start server:

```bash
npm start
```

3. Test endpoint:

```bash
curl -X POST http://localhost:3000/search -H "Content-Type: application/json" -d '{"query":[1,2],"k":2}'
```
