# 04. Understanding Pipes and Validation — Example

A small event registration API that receives messy input. It starts with the same
idea in plain TypeScript. Data is kept in memory and resets when the application
restarts. No database or environment variables.

## Requirements

Node.js 24 (`nvm use` reads `.nvmrc`).

```bash
npm ci
```

## Part A — plain TypeScript

```bash
npm run plain    # trusted input, then checked input
```

## Part B — NestJS

```bash
npm run start:dev
```

In another terminal:

```bash
curl http://localhost:3000/registrations -H 'content-type: application/json' \
  -d '{"name":"   ","email":"dara","age":"twenty","isAdmin":true}'

curl http://localhost:3000/registrations -H 'content-type: application/json' \
  -d '{"name":"  Dara ","email":"dara@example.com","age":20}'

curl http://localhost:3000/registrations/1
curl http://localhost:3000/registrations/abc
```

| Request | Response |
|---|---|
| `POST` with messy data | 400 and a list of problems |
| `POST` with valid data | 201, and the name is trimmed to `Dara` |
| `GET /registrations/1` | 200, the saved registration |
| `GET /registrations/abc` | 400 `Validation failed (numeric string is expected)` |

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
  registrations/          DTO, controller, service, module, and the tests
  app.module.ts           sets up ValidationPipe for every route
  main.ts
```

[Lesson](../../docs/videos/04-pipes-and-validation/README.md)
