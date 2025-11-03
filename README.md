# Lesson 2: Vector Databases: Indexing and Retrieval for LLMs

This repository contains TypeScript exercises and examples for Lesson 2 ("Vector Databases: Indexing and Retrieval for LLMs") of the AI Engineer Certification (Module 2, Class 02).

## Structure

Each folder corresponds to a recommended video exercise in the sequential learning path:

- `video-1-introduction-to-vector-search-concepts`: Compute cosine similarity between vectors.
- `video-2-setup-typescript-environment`: Initialize a minimal TypeScript project.
- `video-3-basic-vector-indexing`: Build an in-memory k-NN vector index.
- `video-4-using-faiss-like-libraries`: Integrate a FAISS-like library for ANN indexing.
- `video-5-implementing-hybrid-search`: Combine vector search with metadata filtering.
- `video-6-batch-ingestion-and-incremental-updates`: Batch ingestion and incremental index updates.
- `video-7-benchmarking-vector-search-performance`: Measure latency and throughput of vector queries.
- `video-8-deploying-vector-search-service`: Expose vector search as a REST API.

## Prerequisites

- Node.js 14+ (LTS recommended)
- npm or yarn
- TypeScript and ts-node (installed via npm)

## Setup

```bash
npm install
```

## Available Scripts

- `npm run build` — compile all TypeScript files to `dist/`
- `npm test` — run Jest tests
- `npm start` — run the Video 8 API server
