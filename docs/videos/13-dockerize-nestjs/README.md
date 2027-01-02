# 13. Dockerize a NestJS Application

[Code example](../../../examples/13-dockerize-nestjs/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

Your first Dockerfile works:

```dockerfile
FROM node:24
WORKDIR /app
COPY . .
RUN npm ci
```

You have a `.env` file with a secret in the project folder. You share the image.
**Who can read your secret? Guess before you read on.**

**Anyone who has the image.** `COPY . .` copied everything. Our first attempt was
also **1.9 GB**. The improved one is about **265 MB**.

**Before you start:** [Video 03](../03-request-lifecycle/README.md), Node.js 24,
and Docker.

## Learning Objectives

After this lesson you can:

- Explain images and containers.
- Write a multi-stage Dockerfile.
- Decide what belongs in the final image.

## Concept Explanation

### Image and container

"It works on my machine" happens because machines differ. An **image** is a
package of your app with everything it needs. A **container** is a running copy of
an image.

An image is like a recipe's finished meal box. A container is one box being eaten.

### Layers and cache

Each instruction makes a **layer**. Docker reuses a layer if nothing it depends on
has changed. So copy the things that change **rarely** first:

```dockerfile
COPY package.json package-lock.json ./
RUN npm ci
```

Now editing your code does not install packages again.

### Multi-stage builds

Building needs tools that running does not, such as TypeScript. Use one stage to
build, and copy only the result into a clean final stage:

```dockerfile
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
```

### What belongs in the final image

| Keep | Leave out |
|---|---|
| Compiled code | Source and tests |
| Production packages | Development tools |
| | Secrets and `.env` files |

Also add `.dockerignore`, so those files are never sent to Docker. Give secrets
to the container when it **runs**, not when it is built.

### Run safely and stop cleanly

```dockerfile
USER node
```

This avoids running as the administrator. Then start Node directly:

```dockerfile
CMD ["node", "dist/main.js"]
```

`docker stop` sends a signal called `SIGTERM`. The app must listen for it:

```ts
app.enableShutdownHooks(); // stop cleanly when Docker sends SIGTERM
```

A `HEALTHCHECK` asks `/health` regularly, so Docker knows if the app still answers.

## How It Works

```mermaid
flowchart LR
    B["build stage<br/>compile"] -- "dist" --> F["final image"]
    D["dependencies stage<br/>production packages"] -- "node_modules" --> F
```

## Code Example

Follow the setup in
[examples/13-dockerize-nestjs/](../../../examples/13-dockerize-nestjs/README.md).

1. Build the first attempt and read the secret out of it.
2. Build the multi-stage image. Compare size, user, and files.
3. Run it, call `/health`, and stop it.

## Terminology

| Term | Meaning |
|---|---|
| Image | A package of an app and what it needs |
| Container | A running copy of an image |
| Layer | The saved result of one instruction |
| Stage | One `FROM` section of a Dockerfile |
| SIGTERM | A polite request to stop |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: copy everything first

In `Dockerfile`, replace the build stage's `COPY` lines with one `COPY . .`
**before** `npm ci`. Build, change one line of code, and build again.

<details>
<summary>Answer</summary>

`npm ci` runs **again**. The copied files changed, so that layer and everything
after it is rebuilt. With the original order, the install shows `CACHED`.

</details>

### Challenge 2: ten slow seconds

Remove `app.enableShutdownHooks()`, build, run, and time
`docker stop -t 10 lesson`.

<details>
<summary>Answer</summary>

It takes **10 seconds** and the exit code is `137`: Docker gave up and killed the
app. The first process in a container does not stop on `SIGTERM` unless it handles
it. Running requests would be cut off.

</details>

### Challenge 3: who are you?

Remove `USER node`, build, and run `docker run --rm lesson-good whoami`.

<details>
<summary>Answer</summary>

`root`. If someone breaks into your app, they start with full rights inside the
container. One line prevents that.

</details>

## Recap

- Build in one stage, and run from a clean one.
- Copy `package.json` before your code.
- Keep secrets out with `.dockerignore`.
- Run as `node`, and handle `SIGTERM`.

### Practice task

Make `/health` also return a version. Use `ARG APP_VERSION` and `ENV` in the
Dockerfile. You are done when an image built with
`--build-arg APP_VERSION=1.2.0` returns `1.2.0`. Why must you never pass a secret
this way?
