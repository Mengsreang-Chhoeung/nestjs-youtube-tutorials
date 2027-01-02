# 15. Using AI to Understand and Review Backend Architecture — Example

A small notes API to review with an AI assistant. It runs, and its tests pass. It
also has design problems for you to find and prove. Data is kept in memory. No
database or environment variables.

## Requirements

- Node.js 24 (`nvm use` reads `.nvmrc`).
- Any AI coding assistant. None is needed to run the code.

```bash
npm ci
npm test
npm run start:dev
```

## The API

Every request needs an `x-user-id` header, such as `dara` or `sokha`. It stands in
for login so the lesson stays small. **It is not real authentication.**

| Request | Does |
|---|---|
| `GET /notes` | Lists your notes |
| `GET /notes/:id` | Shows one note |
| `POST /notes` | Creates a note: `title` (1 to 50 characters), `body` |
| `PATCH /notes/:id` | Changes a note |
| `DELETE /notes/:id` | Deletes a note |

```bash
curl http://localhost:3000/notes -H 'x-user-id: dara'
```

If port 3000 is busy, start with `PORT=3001 npm run start:dev`.

## Review it

Give the assistant **only the `src/` folder**. The lesson contains the answers.
The prompt is in the [lesson](../../docs/videos/15-ai-backend-architecture/README.md).

## Checks

```bash
npm run build
npm run typecheck
npm run lint
npm test
```

## Layout

```
src/
  notes/                  controller, service, user check, and tests
  app.module.ts
  main.ts
```
