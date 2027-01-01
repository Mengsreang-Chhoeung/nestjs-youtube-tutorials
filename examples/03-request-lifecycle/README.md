# 03. What Happens When an HTTP Request Reaches NestJS? — Example

A tiny study room API that prints one numbered line for each stage a request
passes through. It starts with the same idea in plain TypeScript. Data is kept in
memory. No database or environment variables.

## Requirements

Node.js 24 (`nvm use` reads `.nvmrc`).

```bash
npm ci
```

## Part A — plain TypeScript

```bash
npm run plain    # three requests through a list of steps
```

## Part B — NestJS

```bash
npm run start:dev
```

In another terminal, send one request at a time and read the server's terminal:

```bash
curl -H 'x-student-id: s1' http://localhost:3000/rooms/1
curl -H 'x-student-id: s1' http://localhost:3000/rooms/abc
curl http://localhost:3000/rooms/abc
curl -H 'x-student-id: s1' http://localhost:3000/rooms/9
```

| Request | Response | Last stage reached |
|---|---|---|
| `/rooms/1` with the header | 200 | all stages |
| `/rooms/abc` with the header | 400 | pipe |
| `/rooms/abc` without the header | 401 | guard |
| `/rooms/9` with the header | 404 | service |

The `x-student-id` header is a teaching stand-in, not real authentication.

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
  lifecycle/              middleware, guard, interceptor, pipe, exception filter
  rooms/                  module, controller, service, and the tests
  app.module.ts
  main.ts
```

[Lesson](../../docs/videos/03-request-lifecycle/README.md)
