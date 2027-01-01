# 04. Understanding Pipes and Validation

[Code example](../../../examples/04-pipes-and-validation/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

Your code says `age` is a number:

```ts
type Registration = { name: string; age: number };
```

A client sends this:

```json
{ "name": "   ", "age": "twenty", "isAdmin": true }
```

What does your program receive? **Guess before you read on.**

It receives exactly that. TypeScript types are removed before the code runs, so
they check nothing from outside.

**Before you start:** [Video 03](../03-request-lifecycle/README.md) and
Node.js 24.

## Learning Objectives

After this lesson you can:

- Explain why input must be checked at the boundary.
- Reject bad input and clean good input with pipes.
- Avoid traps that silently break validation.

## Concept Explanation

### Check the form at the desk

You register for a university event on paper. The person at the desk reads your
form **before** it goes into the file. A bad form is handed back with the reasons.

The desk is your application's **boundary**: where outside data comes in. Treat
everything from outside as unknown, even from your own frontend, because anyone
can send a request with `curl`.

At the boundary you do two jobs:

| Job | Example |
|---|---|
| **Validate**: accept or reject | `age` must be a whole number, 16 or more |
| **Transform**: change the form | Remove spaces around a name |

After the boundary, the rest of the code can trust the data. This works in any
language. The cost: you must describe every field you accept.

Validation checks the **shape** of data. "Is this email already registered?" is a
business rule, and belongs in a service.

### Pipes in NestJS

A **pipe** runs just before your method. It validates or transforms one value.

A built-in pipe converts an id from the URL:

```ts
findOne(@Param('id', ParseIntPipe) id: number): Registration {
```

For a request body, describe the input as a **DTO** class, with rules:

```ts
export class CreateRegistrationDto {
  @Transform(trim)
  @IsString()
  @Length(2, 50)
  name!: string;
```

It must be a **class**. A `type` or `interface` disappears at runtime, and a class
stays, so NestJS can read its rules.

Then turn on `ValidationPipe` once for the whole application:

```ts
useValue: new ValidationPipe({
  whitelist: true, // remove fields the DTO does not declare
  forbidNonWhitelisted: true, // ...and reject the request instead
  transform: true, // give the handler a real DTO object
}),
```

Why refuse unknown fields? Without this, a client could send `"isAdmin": true`,
and careless code might save it.

## How It Works

```mermaid
flowchart LR
    A["Request body"] --> P{"ValidationPipe"}
    P -- "bad" --> E["400 with reasons"]
    P -- "good" --> C["Controller<br/>clean DTO"] --> S["Service"]
```

## Code Example

Follow the setup in
[examples/04-pipes-and-validation/](../../../examples/04-pipes-and-validation/README.md).

1. `npm run plain`: trusted input is garbage, checked input is not.
2. `npm run start:dev`, then send the messy request from the example README. The
   response lists every problem.
3. Send a valid one with spaces around the name. The saved name is `Dara`.

One question to try: is `"age": "20"` accepted? **No.** JSON can send a real
number, so text is refused.

## Terminology

| Term | Meaning |
|---|---|
| Validation | Checking that data follows the rules |
| Transformation | Changing data into the form you need |
| Boundary | Where outside data enters |
| Pipe | Code that validates or converts a value before the method runs |
| DTO | A class that describes the data a request sends |
| Whitelist | The list of fields you allow |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: the invisible name

Delete `@Transform(trim)` above `name`. Send a valid request, but use `"   "`
(three spaces) as the name. Is it accepted?

<details>
<summary>Answer</summary>

**Yes.** Three spaces are a string with length 3, so every rule passes. Rules check
exactly what you give them. Clean the value first, then validate it.

</details>

### Challenge 2: one word too many

In the controller, change `import { CreateRegistrationDto }` to
`import type { CreateRegistrationDto }`. Send a **valid** request.

<details>
<summary>Answer</summary>

`400`: `property email should not exist`. The type check still passes, but
`import type` removes the class at runtime. The pipe no longer sees your rules, so
your fields look unknown. Import DTOs as normal classes in controllers.

</details>

### Challenge 3: the extra field

Delete `forbidNonWhitelisted` in `app.module.ts`. Send a valid request with
`"isAdmin": true`. What happens?

<details>
<summary>Answer</summary>

`201`. The field is removed silently, because `whitelist` is still on. The data is
safe, but the client never learns about the mistake. Choose on purpose: ignore
extra fields, or reject them.

</details>

## Recap

- TypeScript types do not check outside input.
- Validate and transform at the boundary.
- DTOs must be classes, and `ValidationPipe` reads their rules.
- Keep business rules in services.

### Practice task

Add an optional `studentYear`, a whole number from 1 to 4. Use `@IsOptional()`, and
remember to save it in the service. You are done when `2` is saved, a request
without it still works, and `9` returns `400`.
