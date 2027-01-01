# 11. Unit Testing NestJS Services with Vitest — Example

A library late-fee service with unit tests. The repository and the clock are
replaced by test doubles. It starts with the clock problem in plain TypeScript.
Data is kept in memory. No database or environment variables.

## Requirements

Node.js 24 (`nvm use` reads `.nvmrc`).

```bash
npm ci
```

## Part A — plain TypeScript

```bash
npm run plain    # a hidden clock against a given clock
```

The first number changes every day. The second is always 3.

## Part B — the tests

```bash
npm test              # run once
npm run test:watch    # run again on every change
```

9 tests pass. They do not start a server.

## The API

The service is also available as an endpoint:

```bash
npm run start:dev
curl http://localhost:3000/loans/2/late-fee
```

| Loan | Response |
|---|---|
| 1, long overdue | `{"fee":10000,"currency":"KHR"}` |
| 2, returned 2 days late | `{"fee":1000,"currency":"KHR"}` |
| 3, not due yet | `{"fee":0,"currency":"KHR"}` |
| 9 | 404 `Loan not found` |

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
  loans/                  service, repository, clock, controller, and the tests
  app.module.ts           chooses the real repository and clock
  main.ts
```

[Lesson](../../docs/videos/11-nestjs-vitest/README.md)
