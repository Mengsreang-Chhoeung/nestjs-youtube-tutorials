# 13. Dockerize a NestJS Application — Example

A tiny API with a health endpoint, packaged two ways: a first attempt with
problems, and a multi-stage `Dockerfile`. No database or environment variables.

## Requirements

- Node.js 24 (`nvm use` reads `.nvmrc`), only for the checks.
- Docker, running.

## Part A — the first attempt

Create a pretend secret, then build:

```bash
echo "DEMO_SECRET=do-not-ship-me" > .env
docker build -f Dockerfile.naive -t lesson-naive .
docker run --rm lesson-naive cat .env      # the secret is inside the image
docker run --rm lesson-naive whoami        # root
```

`Dockerfile.naive.dockerignore` is empty on purpose, so nothing is left out.

## Part B — the multi-stage build

```bash
docker build -t lesson-good .
docker run --rm lesson-good cat .env       # No such file or directory
docker run --rm lesson-good whoami         # node
docker images | grep lesson-
```

Run it:

```bash
docker run -d --name lesson -p 3000:3000 lesson-good
curl http://localhost:3000/health          # {"status":"ok"}
docker ps                                  # shows (healthy) after about 10 seconds
docker stop -t 10 lesson && docker rm lesson
```

If port 3000 is busy, use `-p 3001:3000` and call port 3001.

## Clean up

```bash
docker rmi lesson-naive lesson-good
```

## Checks

```bash
npm ci
npm run build
npm run typecheck
npm run lint
npm test
```

## Layout

```
Dockerfile                multi-stage build
.dockerignore             files Docker never receives
Dockerfile.naive          the first attempt
src/                      health endpoint and its test
```

[Lesson](../../docs/videos/13-dockerize-nestjs/README.md)
