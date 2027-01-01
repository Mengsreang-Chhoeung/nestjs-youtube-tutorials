# 06. How to Design REST API Pagination — Example

A small article feed with both offset and cursor pagination over the same data. It
starts with the same idea in plain TypeScript. Data is kept in memory and resets
when the application restarts. No database or environment variables.

## Requirements

Node.js 24 (`nvm use` reads `.nvmrc`).

```bash
npm ci
```

## Part A — plain TypeScript

```bash
npm run plain    # page 2 after someone publishes
```

## Part B — NestJS

```bash
npm run start:dev
```

In another terminal, run these **in order**, starting with a fresh server:

```bash
curl 'http://localhost:3000/articles/offset?page=1'
curl 'http://localhost:3000/articles/cursor'

curl http://localhost:3000/articles -H 'content-type: application/json' \
  -d '{"title":"Breaking news"}'

curl 'http://localhost:3000/articles/offset?page=2'
curl 'http://localhost:3000/articles/cursor?cursor=OA'
```

| Request | Article IDs in the response |
|---|---|
| First offset and cursor pages | 10, 9, 8 |
| `offset?page=2` after publishing | 8, 7, 6 (article 8 again) |
| `cursor?cursor=OA` | 7, 6, 5 |

`OA` is the `nextCursor` from the first cursor page.

| Endpoint | Query or body |
|---|---|
| `GET /articles/offset` | `page` (default 1), `limit` (default 3, at most 50) |
| `GET /articles/cursor` | `cursor` (optional), `limit` (default 3, at most 50) |
| `POST /articles` | `{"title":"..."}` |
| `DELETE /articles/:id` | 204 |

If port 3000 is busy, start with `PORT=3001 npm run start:dev`.

## Checks

```bash
npm run build
npm run typecheck
npm run lint
npm test
```

## Layout

```
plain-ts/                 Part A
src/
  articles/               controller, service, DTOs, cursor, and the tests
  app.module.ts
  main.ts
```

[Lesson](../../docs/videos/06-rest-api-pagination/README.md)
