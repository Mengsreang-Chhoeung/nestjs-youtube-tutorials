# 09. How to Upload Files to S3-Compatible Storage — Example

Upload a profile avatar and get it back with a temporary link. Storage is a local
[SeaweedFS](https://github.com/seaweedfs/seaweedfs) server that speaks the S3 API.
No cloud account is needed.

## Requirements

- Node.js 24 (`nvm use` reads `.nvmrc`).
- Docker, running. The storage listens on port **8333**.

```bash
npm ci
cp .env.example .env
npm run storage:up
```

## Part A — plain TypeScript

```bash
npm run plain    # a file name against the file's bytes
```

## Part B — NestJS

```bash
npm run start:dev
```

In another terminal, from this folder:

```bash
curl -F file=@samples/dot.png http://localhost:3000/users/1/avatar
curl -F file=@samples/cat.png http://localhost:3000/users/1/avatar
curl http://localhost:3000/users/1/avatar
```

| Request | Response |
|---|---|
| Upload `dot.png`, a real 1-pixel image | 201 and the object key |
| Upload `cat.png`, which is really HTML | 400 |
| `GET` the avatar | 200 and a link that works for 60 seconds |

Open the link in a browser. Then remove everything from `?` onwards and open it
again: you get `Access Denied`.

A file over 1 MB returns 413.

If port 3000 is busy, start with `PORT=3001 npm run start:dev`.

## Reset and stop

```bash
npm run storage:down    # stops the storage and deletes its files
```

## Checks

The tests need the storage running.

```bash
npm run build
npm run typecheck
npm run lint
npm test
```

## What this example leaves out

- **No login:** anyone can upload for any user. Do not copy that into a real
  application.
- The object key is kept in memory, where a real application uses a database.

## Layout

```
plain-ts/                 Part A
samples/                  a real image and a fake one
src/
  avatars/                controller, services, image check, and the tests
  app.module.ts
  main.ts
docker-compose.yml
```

[Lesson](../../docs/videos/09-s3-file-upload/README.md)
