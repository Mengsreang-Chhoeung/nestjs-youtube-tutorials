# 02. Understanding NestJS Modules and Module Boundaries — Example

A small library, first in plain TypeScript and then in NestJS. Data is kept in
memory and resets when the application restarts. No database or environment
variables.

## Requirements

Node.js 24 (`nvm use` reads `.nvmrc`).

```bash
npm ci
```

## Part A — plain TypeScript

```bash
npm run plain:open       # no boundary: a book is borrowed twice
npm run plain:boundary   # a public API protects the rule
```

## Part B — NestJS

```bash
npm run start:dev
```

In another terminal:

```bash
curl -X POST http://localhost:3000/loans/m1/b1
curl http://localhost:3000/books
```

| Request | Response |
|---|---|
| `POST /loans/m1/b1`, first time | 201 `{"result":"Dara borrowed Clean Code"}` |
| The same request again | 409 `Book is not available` |
| `POST /loans/m2/b2` (inactive member) | 409 `Member is not active` |
| `GET /books` after borrowing | Book `b1` has `"available":false` |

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
  catalog/                exports CatalogService; BookRepository is private
  membership/             exports MembershipService
  lending/                imports both modules
  app.module.ts
  main.ts
```

[Lesson](../../docs/videos/02-nestjs-modules/README.md)
