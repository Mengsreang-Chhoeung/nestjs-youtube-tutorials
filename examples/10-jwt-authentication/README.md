# 10. How JWT Authentication Works — Example

Log in, receive a token, and use it to open a protected profile. It starts by
building a token by hand in plain TypeScript. Data is kept in memory. No
database.

## Requirements

Node.js 24 (`nvm use` reads `.nvmrc`).

```bash
npm ci
```

Create your own secret in `.env`. The application does not start without one.

```bash
echo "JWT_SECRET=$(node -p "require('crypto').randomBytes(32).toString('hex')")" > .env
```

## Part A — plain TypeScript

```bash
npm run plain    # build, read, and check a token
```

## Part B — NestJS

```bash
npm run start:dev
```

In another terminal:

```bash
TOKEN=$(curl -s http://localhost:3000/auth/login -H 'content-type: application/json' \
  -d '{"username":"dara","password":"dara-password"}' \
  | node -pe 'JSON.parse(require("fs").readFileSync(0)).accessToken')

curl http://localhost:3000/profile -H "Authorization: Bearer $TOKEN"
curl http://localhost:3000/profile
```

| Request | Response |
|---|---|
| Log in as `dara` / `dara-password` | 200 and `accessToken` |
| Profile with the token | 200 `{"id":1,"username":"dara"}` |
| Profile without a token | 401 |
| Wrong password | 401 `Wrong username or password` |

Tokens expire after 5 minutes. The sample users are `dara` and `sokha`
(`sokha-password`). These passwords are lesson data, not real secrets.

If port 3000 is busy, start with `PORT=3001 npm run start:dev`.

## Checks

The tests create their own temporary secret.

```bash
npm run build
npm run typecheck
npm run lint
npm test
```

## What this example leaves out

HTTPS, refresh tokens, logout, and limits on login attempts. A real application
needs to decide about each.

## Layout

```
plain-ts/                 Part A
src/
  auth/                   login, token guard, password hashing, and the tests
  app.module.ts           JWT settings
  main.ts
```

[Lesson](../../docs/videos/10-jwt-authentication/README.md)
