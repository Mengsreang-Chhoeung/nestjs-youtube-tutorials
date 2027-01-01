# 12. How to Handle Errors in NestJS — Example

A small bookmark API where every error has the same shape, and unexpected errors
reveal nothing. It starts with the same idea in plain TypeScript. Data is kept in
memory. No database or environment variables.

## Requirements

Node.js 24 (`nvm use` reads `.nvmrc`).

```bash
npm ci
```

## Part A — plain TypeScript

```bash
npm run plain    # a handler that hides failures, and one that does not
```

## Part B — NestJS

```bash
npm run start:dev
```

In another terminal:

```bash
curl -i http://localhost:3000/bookmarks/9
curl -i http://localhost:3000/bookmarks -H 'content-type: application/json' \
  -d '{"url":"https://nestjs.com","title":"NestJS again"}'
curl -i http://localhost:3000/bookmarks -H 'content-type: application/json' \
  -d '{"url":"no"}'
curl -i http://localhost:3000/bookmarks/export
```

| Request | Status | `code` |
|---|---|---|
| Missing bookmark | 404 | `BOOKMARK_NOT_FOUND` |
| Address already saved | 409 | `DUPLICATE_BOOKMARK` |
| Invalid input | 400 | `BAD_REQUEST` |
| `/bookmarks/export`, a pretend bug | 500 | `INTERNAL_ERROR` |

For the last one, the server terminal shows the real cause next to the same
`errorId` that the client received.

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
  bookmarks/              controller, service, DTO, and the expected errors
  error.filter.ts         turns every error into one response shape
  app.module.ts
  app.spec.ts             tests
  main.ts
```

[Lesson](../../docs/videos/12-error-handling/README.md)
