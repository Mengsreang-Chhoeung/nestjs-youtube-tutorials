# 05. Guards vs Interceptors vs Middleware — Example

A small notes API that uses all three: middleware gives each request an ID and
logs it, a guard checks an API key, and an interceptor times the handler. It
starts with the same idea in plain TypeScript. No database or environment
variables.

## Requirements

Node.js 24 (`nvm use` reads `.nvmrc`).

```bash
npm ci
```

## Part A — plain TypeScript

```bash
npm run plain    # one handler inside three wrappers
```

## Part B — NestJS

```bash
npm run start:dev
```

In another terminal, send one request at a time and read the server's terminal:

```bash
curl -i -H 'x-api-key: demo-key' http://localhost:3000/notes
curl -i http://localhost:3000/notes
curl -i http://localhost:3000/health
curl -i http://localhost:3000/nothing
```

| Request | Response | Server prints |
|---|---|---|
| `/notes` with the key | 200 | `[handler]`, `[timing]`, `[log]` |
| `/notes` without the key | 401 | `[log]` |
| `/health` | 200 | `[timing]`, `[log]` |
| `/nothing` | 404 | `[log]` |

Every response has an `x-request-id` header.

`demo-key` is written in the code so the lesson stays small. It is not a secret
and not real authentication.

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
  common/                 middleware, guard, interceptor, @Public()
  notes.controller.ts     GET /health and GET /notes
  app.module.ts           connects everything
  app.spec.ts             tests
  main.ts
```

[Lesson](../../docs/videos/05-guards-interceptors-middleware/README.md)
