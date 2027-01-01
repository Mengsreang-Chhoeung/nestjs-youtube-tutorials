# 12. How to Handle Errors in NestJS

[Code example](../../../examples/12-error-handling/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

A developer wants no crashes, so they write this:

```
try {
  save(bookmark);
} catch {
  return { success: false };
}
```

Saving fails. In a NestJS `POST` method, **which status code does the client see?
Guess before you read on.**

**201 Created.** The app says it worked. Browsers, retries, and monitoring tools
all believe it.

**Before you start:** [Video 03](../03-request-lifecycle/README.md) and
Node.js 24.

## Learning Objectives

After this lesson you can:

- Separate expected errors from unexpected ones.
- Return one consistent error shape.
- Keep internal details private.

## Concept Explanation

### Two kinds of errors

| | Expected | Unexpected |
|---|---|---|
| Example | "This address is already saved" | A bug, or a server is down |
| Did we plan for it? | Yes | No |
| Status | 4xx | 500 |
| Tell the client | What to fix | Only that something failed |
| Tell the developer | Little | Everything, in the log |

A bank teller says "not enough money". They do not read you the bank's computer
error.

### Handle errors in one place

Let errors travel up. Catch them only where you can do something about them. At
the edge of the application, **one** piece of code turns them into responses.

Give every response the same shape, with a stable `code`. Programs read the code,
and people read the message.

### In NestJS

The service throws errors with **no HTTP** in them:

```ts
if (!bookmark) throw new BookmarkNotFound();
```

An **exception filter** knows the status of each one:

```ts
const STATUS = new Map<Function, HttpStatus>([
  [BookmarkNotFound, HttpStatus.NOT_FOUND],
  [DuplicateBookmark, HttpStatus.CONFLICT],
]);
```

For anything unexpected, log the details and return an id:

```ts
const errorId = randomUUID();
this.logger.error(`${errorId} ${error instanceof Error ? error.stack : String(error)}`);
```

The user can report the id, and you can find it in the log.

NestJS already throws its own errors for invalid input and unknown routes. The
filter gives those the same shape.

For a small API, throwing `NotFoundException` in a service is fine. Your own error
classes help when the same service is used outside HTTP.

## How It Works

```mermaid
flowchart TD
    E["Error thrown"] --> F{"Exception filter"}
    F -- "our AppError" --> A["4xx with its code"]
    F -- "HttpException" --> B["Its status, same shape"]
    F -- "anything else" --> C["500 with errorId<br/>details in the log"]
```

## Code Example

Follow the setup in
[examples/12-error-handling/](../../../examples/12-error-handling/README.md).

1. `npm run plain`: compare the two handlers.
2. Start the API and send the four requests.
3. Find the `errorId` of the last one in the server terminal.

## Terminology

| Term | Meaning |
|---|---|
| Exception | An error that is thrown |
| Exception filter | Code that turns a thrown error into a response |
| Status code | A number that says how the request went |
| Error code | A stable name for one kind of error |
| Stack trace | The list of code lines that led to an error |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: be helpful

In `error.filter.ts`, replace `'Something went wrong'` with
`(error as Error).message`. Call `/bookmarks/export`.

<details>
<summary>Answer</summary>

The client now reads `connect ECONNREFUSED files.internal:9000`: an internal
server name and port. Real messages can hold table names, file paths, or query
text. Keep them in the log.

</details>

### Challenge 2: no filter

Remove the `APP_FILTER` line in `app.module.ts`. Save a duplicate address.

<details>
<summary>Answer</summary>

`500 Internal server error`. NestJS does not know your `DuplicateBookmark` class,
so it treats it as a bug. It hides the details, which is good, but the client
cannot fix anything.

</details>

### Challenge 3: catch it early

In the controller's `create` method, wrap the call in `try`/`catch` and return
`{ success: false }`. Save a duplicate.

<details>
<summary>Answer</summary>

`201` with `{"success":false}`. The filter never sees the error. Do not catch what
you cannot handle.

</details>

## Recap

- Expected errors explain. Unexpected errors stay private.
- Turn errors into responses in one place.
- Use the right status code and one shape.
- Log the details with an id.

### Practice task

Allow at most **3** bookmarks. Add a `BookmarkLimitReached` error, with no HTTP in
the service. You are done when the fourth bookmark returns `409` with your code.
If you get `400`, check where the filter finds its status.
