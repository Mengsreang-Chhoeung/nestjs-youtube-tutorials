# 05. Guards vs Interceptors vs Middleware

[Code example](../../../examples/05-guards-interceptors-middleware/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

Someone tries wrong API keys against your server all night. You have an
**interceptor** that logs every request. In the morning, how many of those
attempts are in your log? **Guess before you read on.**

**None.** The guard refused them before the interceptor started. The three tools
look alike, but they see different things.

**Before you start:** [Video 03](../03-request-lifecycle/README.md) and
Node.js 24.

## Learning Objectives

After this lesson you can:

- Say what middleware, guards, and interceptors can each see and do.
- Choose the right one for a job, and explain why.

## Concept Explanation

### Code that many routes need

Logging, access checks, and timing are needed everywhere. They are
**cross-cutting concerns**. Copying them into every method is easy to forget, so
we wrap them around the method instead.

Think of an office building:

| In the building | Tool | Its question |
|---|---|---|
| Camera at the main door | Middleware | Who came, and how did it end? |
| Security at a room | Guard | May you enter **this** room? |
| Assistant beside the worker | Interceptor | What happens before and after the work? |

### What each one can do

| | Middleware | Guard | Interceptor |
|---|---|---|---|
| Runs for unknown paths | Yes, if applied to them | No | No |
| Knows which method will run | No | Yes | Yes |
| Can stop the request | Yes | Yes | Yes |
| Can change the result | Not easily | No | Yes |

### Middleware: every request

```ts
const id = randomUUID();
response.setHeader('x-request-id', id);
response.on('finish', () =>
  console.log(`[log] ${id} ${request.method} ${request.originalUrl} ${response.statusCode}`),
);
next();
```

It runs first, so it sees refused and unknown requests too.

### Guard: allow or refuse

A guard reads labels on the method. `@Public()` is a label we made:

```ts
const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
  context.getHandler(),
  context.getClass(),
]);
if (isPublic) return true;
```

Middleware cannot do this, because it does not know which method will run.

### Interceptor: before and after

```ts
return next.handle().pipe(
  map((data) => {
    const tookMs = Math.round(performance.now() - start);
    console.log(`[timing] ${name} took ${tookMs} ms`);
    return { data, tookMs };
  }),
);
```

`next.handle()` runs the method. `map` changes its result.

## How It Works

```mermaid
flowchart LR
    A["Request"] --> M["Middleware"] --> G["Guard"] --> I["Interceptor"] --> H["Method"]
    G -- "401" --> X["Response"]
    M -- "unknown path: 404" --> X
    H --> I2["Interceptor<br/>changes result"] --> X
```

### How to choose

1. Must it run for **every** request, even failed ones? **Middleware.**
2. Is the question "**may** this request continue?" **Guard.**
3. Do you need the **result** of the method? **Interceptor.**

## Code Example

Follow the setup in
[examples/05-guards-interceptors-middleware/](../../../examples/05-guards-interceptors-middleware/README.md).

1. `npm run plain`: three wrappers around one function.
2. `npm run start:dev`, then send `/notes` with the key. You see three lines.
3. Send it without the key. Only `[log]` appears: no handler, no timing.

## Terminology

| Term | Meaning |
|---|---|
| Cross-cutting concern | A job many routes need |
| Middleware | Code that runs first, on the incoming request |
| Guard | Decides if a request may continue |
| Interceptor | Code that wraps the method, before and after |
| Metadata | A label on a class or method that code can read |
| Request ID | A unique value to find one request in the logs |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: the health check that is locked

Delete `@Public()` above `health()`. What does `/health` return?

<details>
<summary>Answer</summary>

`401`. The guard is global, so every route is protected unless you mark it. This
default is safer than protecting routes one by one: a forgotten label closes a
route instead of opening it.

</details>

### Challenge 2: 401 or 404?

Change nothing. Run `curl -i http://localhost:3000/nothing` without a key.

<details>
<summary>Answer</summary>

`404`. No route matches, so no guard runs. Only the middleware logs it. If you log
requests only in a guard or an interceptor, you never see these.

</details>

### Challenge 3: the method that never runs

In `timing.interceptor.ts`, replace `next.handle()` with `of('cached')`, and add
`of` to the `rxjs` import. Call `/notes` with the key.

<details>
<summary>Answer</summary>

You get `"data": "cached"`, and `[handler]` is not printed. An interceptor can
answer **without** running the method. This is useful for caching, and confusing
when it happens by mistake.

</details>

## Recap

- Middleware sees every request it is applied to, including failures.
- A guard answers yes or no, and knows which method is next.
- An interceptor works around the method and can change its result.

### Practice task

Add the header `x-app-version: 1.0.0` to **every** response. Choose the tool, and
say why. You are done when `curl -i` shows the header for `/health`, for `/notes`
without a key, and for `/nothing`.
