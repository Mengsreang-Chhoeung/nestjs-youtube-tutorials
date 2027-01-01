# 03. What Happens When an HTTP Request Reaches NestJS?

[Code example](../../../examples/03-request-lifecycle/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

Dara sends a request with **two** mistakes: the room id is `abc`, and the student
header is missing.

```bash
curl http://localhost:3000/rooms/abc
```

Which error comes back: `400 Room id must be a number`, or `401 Send the
x-student-id header`? **Guess before you read on.**

The answer depends on which check runs first.

**Before you start:** [Video 02](../02-nestjs-modules/README.md) and
Node.js 24.

## Learning Objectives

After this lesson you can:

- Trace a request from arrival to response.
- Say which stage should handle a job.
- Explain why some code never runs for a request.

## Concept Explanation

### Think of visiting a university library

| At the library | Stage | Job |
|---|---|---|
| Visitor book at the entrance | Middleware | Record every arrival |
| Card check at the door | Guard | Allow or refuse |
| Stopwatch on the visit | Interceptor | Do something before **and** after |
| Check the request form | Pipe | Validate and convert input |
| Desk helps you | Controller and service | Do the work |
| Problem desk | Exception filter | Turn an error into a reply |

A request passes these steps **in order**. Any step can stop it, and then the
later steps never run. Web frameworks in other languages use the same idea, with
different names.

Why separate steps? Each has one job, and you can reuse it on many routes. The
cost: behavior is spread over several files, so you must know the order.

### The stages in NestJS

The controller says which steps guard its routes:

```ts
@Controller('rooms')
@UseGuards(StudentGuard)
@UseInterceptors(TraceInterceptor)
@UseFilters(HttpErrorFilter)
export class RoomsController {
```

A pipe sits on the value it checks:

```ts
findOne(@Param('id', RoomIdPipe) id: number): Room {
```

Middleware is set in the module:

```ts
consumer.apply(TraceMiddleware).forRoutes(RoomsController);
```

The order of the decorators does **not** decide the order of the stages. NestJS
always runs guards, then interceptors, then pipes, then your method.

An **interceptor** wraps the method. Its code runs on the way in, and again on the
way out:

```ts
console.log('[3 interceptor] before the handler');
return next.handle().pipe(
  tap({
    next: () => console.log('[7 interceptor] after the handler'),
    error: () => console.log('[7 interceptor] the handler failed'),
  }),
);
```

### Which stage for which job?

| Job | Stage |
|---|---|
| Log every request | Middleware |
| Decide who may continue | Guard |
| Measure time or change the result | Interceptor |
| Check or convert an input value | Pipe |
| Business rules and data | Service |
| Shape error responses | Exception filter |

A guard can see which controller method will run. Middleware cannot.

## How It Works

A successful request:

```mermaid
flowchart TD
    A["Request"] --> M["1 Middleware"] --> G["2 Guard"] --> I["3 Interceptor: before"]
    I --> P["4 Pipe"] --> H["5 Controller<br/>6 Service"] --> O["7 Interceptor: after"] --> R["8 Response"]
```

A failed request skips the remaining stages and goes to the filter. If the
interceptor has already started, it sees a pipe or service error on the way out:

```mermaid
flowchart LR
    G["Guard"] -- "401" --> F["Exception filter"]
    P["Pipe"] -- "400" --> F
    S["Service"] -- "404" --> F
    F --> R["Response"]
```

## Code Example

Follow the setup in
[examples/03-request-lifecycle/](../../../examples/03-request-lifecycle/README.md).

1. `npm run plain`: see the idea as ordinary code.
2. `npm run start:dev`, then send a good request and count the lines:
   `curl -H 'x-student-id: s1' http://localhost:3000/rooms/1`
3. Now send Dara's request: `curl http://localhost:3000/rooms/abc`

The server prints:

```
[1 middleware] GET /rooms/abc
[2 guard] may this request continue?
[filter] 401 Send the x-student-id header
[8 response] 401
```

**The answer is 401.** The guard runs before the pipe, so nobody looked at `abc`.
Add the header, send it again, and now you get the `400`.

## Terminology

| Term | Meaning |
|---|---|
| Request lifecycle | The steps from request to response |
| Middleware | Code that runs first, on the incoming request |
| Guard | Decides if a request may continue |
| Interceptor | Code that wraps the method, before and after |
| Pipe | Validates or converts an input value |
| Exception filter | Turns a thrown error into a response |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: the request that never ends

Delete the `next();` line in `trace.middleware.ts`. Send a good request. What
happens?

<details>
<summary>Answer</summary>

`curl` waits and gets nothing. The server prints only line 1. Middleware must call
`next()` or send a response itself. Press `Ctrl+C` to stop `curl`.

</details>

### Challenge 2: the silent route

Run `curl http://localhost:3000/nothing`. Which lines does the server print?

<details>
<summary>Answer</summary>

**None.** No route matches, so you get `404`. Our middleware is attached only to
`RoomsController`, so it does not run either. If you need to log every request,
apply the middleware to all routes.

</details>

### Challenge 3: where did line 7 go?

Delete the `error:` line in `trace.interceptor.ts`, then ask for `/rooms/9` with
the header. What is missing?

<details>
<summary>Answer</summary>

Line 7 is gone. The `next` callback runs only on **success**. If you time or log
requests in an interceptor, handle errors too, or your failed requests disappear
from the record.

</details>

## Recap

- Order: middleware, guard, interceptor, pipe, controller, service, interceptor,
  response.
- A stage that fails stops the stages after it.
- Errors go to an exception filter.
- Put each job in the stage made for it.

### Practice task

Room 2 is closed today. Add a second guard, `ClosedRoomGuard`, that answers `403`
for room `2`. Before you run it, write down which lines `/rooms/2` will print.
You are done when `/rooms/1` still returns `200`, and `/rooms/2` returns `403`
without reaching the pipe.
