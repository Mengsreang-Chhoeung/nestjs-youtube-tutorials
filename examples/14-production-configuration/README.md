# 14. How to Configure a Backend Application for Production — Example

A small API that refuses to start when its configuration is invalid. It starts
with the same idea in plain TypeScript. No database.

## Requirements

Node.js 24 (`nvm use` reads `.nvmrc`).

```bash
npm ci
```

## Part A — plain TypeScript

```bash
npm run plain    # trusting environment variables, then checking them
```

## Part B — NestJS

First, start **without** a configuration:

```bash
npm run start:dev
```

It stops with `API_KEY is required`. Press `Ctrl+C`. Now create your `.env`:

```bash
cp .env.example .env
node -p "require('crypto').randomBytes(24).toString('hex')"
```

Paste the printed value after `API_KEY=` in `.env`, and start again. In another
terminal:

```bash
curl http://localhost:3000/config
curl -i http://localhost:3000/reports
curl -i http://localhost:3000/reports -H 'x-api-key: PASTE_YOUR_KEY'
```

| Request | Response |
|---|---|
| `/config` | 200 `{"environment":"development","debug":false}` |
| `/reports` without the key | 401 |
| `/reports` with your key | 200 `["monthly report"]` |

Real environment variables win over `.env`:

```bash
npm run build
PORT=3001 DEBUG=true npm run start:prod
```

This listens on port 3001 with debug on.

## Settings

| Variable | Rule | Default |
|---|---|---|
| `NODE_ENV` | `development`, `production`, or `test` | `development` |
| `PORT` | 1 to 65535 | `3000` |
| `DEBUG` | `true` or `false`, and not `true` in production | `false` |
| `API_KEY` | Secret, at least 16 characters | none, required |

The API key check is only a teaching stand-in, not real authentication.

## Checks

The tests set their own values and do not need `.env`.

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
  config/env.ts           the rules
  app.controller.ts       /config and /reports
  app.module.ts
  app.spec.ts             tests
  main.ts
.env.example              the variables, with no secrets
```

[Lesson](../../docs/videos/14-production-configuration/README.md)
