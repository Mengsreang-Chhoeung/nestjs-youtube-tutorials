# 01. How Dependency Injection Works in NestJS — Example

A small notification feature, first in plain TypeScript and then in NestJS.
No database, external service, or environment variables. "Sending" only returns
a string.

## Requirements

Node.js 24 (`nvm use` reads `.nvmrc`).

```bash
npm ci
```

## Part A — plain TypeScript

Node.js 24 runs these files directly.

```bash
npm run plain:coupled    # 1. the service creates its own dependency
npm run plain:injected   # 2. the dependency is passed in
npm run plain:container  # 3. a tiny container: register, then resolve
```

## Part B — NestJS

```bash
npm run start:dev
```

In another terminal:

```bash
curl -X POST http://localhost:3000/notifications/welcome/Dara
```

Response (status 201):

```json
{"result":"EMAIL to Dara: Welcome, Dara!"}
```

To switch to SMS, change `useClass: EmailSender` to `useClass: SmsSender` in
`src/notification/notification.module.ts` and import `SmsSender` from
`./sms-sender.js`. `NotificationService` does not change. Tests that expect
`EMAIL` will then fail until you change them back.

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
plain-ts/                       Part A, one self-contained file per step
src/
  main.ts                       starts NestJS; dependencies are resolved here
  app.module.ts
  notification/
    message-sender.ts           the abstraction, also used as the token
    email-sender.ts             implementation
    sms-sender.ts               implementation
    notification.service.ts     consumer: receives a MessageSender
    notification.controller.ts  consumer: receives NotificationService
    notification.module.ts      provider registration
    notification.service.spec.ts
```

[Video notes](../../docs/videos/01-dependency-injection/README.md)
