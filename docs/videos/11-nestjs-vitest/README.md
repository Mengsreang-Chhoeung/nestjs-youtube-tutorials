# 11. Unit Testing NestJS Services with Vitest

[Code example](../../../examples/11-nestjs-vitest/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

A library charges 500 riel for each day a book is late. You write a test: "this
book is 3 days late, so the fee is 1500." It passes.

Next week, **without any code change**, it fails. **Why? Guess before you read
on.**

The code asked the computer for today's date. The book is now later than it was.

**Before you start:** [Video 01](../01-dependency-injection/README.md) and
Node.js 24.

## Learning Objectives

After this lesson you can:

- Write unit tests for a service.
- Replace its dependencies with test doubles.
- Notice a test that cannot fail.

## Concept Explanation

### What is a unit test?

A **unit test** checks one small piece of code, alone. No server, database, or
network. It runs in milliseconds and gives the same result every time.

### Replace what you cannot control

The late fee depends on two outside things: the **loan data** and the **time**. A
test needs to choose both.

A **test double** stands in for a real dependency, like a stunt double in a film.

| Double | Job |
|---|---|
| Stub | Gives the answer you choose |
| Mock | Also records how it was called |

This only works if the code **receives** its dependencies, as in Video 01.

### Each test has three steps

**Arrange** the situation, **act** once, and **assert** the result.

### What to test

Test the **edges**, where bugs live: on the due date, one day after, a few hours
after, the maximum fee, a returned book, and a missing loan.

### In NestJS with Vitest

The clock is a dependency like any other:

```ts
export abstract class Clock {
  abstract now(): Date;
}
```

The test gives the service fake ones:

```ts
{ provide: LoanRepository, useValue: { findById } },
{ provide: Clock, useValue: { now } },
```

Then arranges their answers:

```ts
findById.mockResolvedValue({ id: 7, dueDate: due, ...loan });
now.mockReturnValue(new Date(today));
```

`vi.fn()` creates a fake function. `vi.resetAllMocks()` clears them before each
test, so no test depends on another.

Unit tests do not prove that the parts work **together**. A wrong query in a real
repository would pass every test here.

## How It Works

```mermaid
flowchart LR
    T["Test"] --> S["LateFeeService"]
    S --> R["Fake repository"]
    S --> C["Fake clock"]
```

In the application, the same service gets the real repository and clock.

## Code Example

Follow the setup in
[examples/11-nestjs-vitest/](../../../examples/11-nestjs-vitest/README.md).

1. `npm run plain`: one answer changes daily, the other never does.
2. `npm run test:watch`: all 9 tests pass.
3. Change a number in the service and watch which tests fail.

## Terminology

| Term | Meaning |
|---|---|
| Unit test | A test of one piece of code, alone |
| Test double | A stand-in for a real dependency |
| Assertion | A statement that must be true |
| Edge case | A value at the limit, where bugs are likely |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: round the other way

In `late-fee.service.ts`, change `Math.floor` to `Math.ceil`. Which test fails?

<details>
<summary>Answer</summary>

Only **a few hours late**: expected 0, got 500. Without that edge test, the bug
would reach users.

</details>

### Challenge 2: a new maximum

Change `MAX_FEE` from `10_000` to `20_000`. Which test fails?

<details>
<summary>Answer</summary>

**None.** The test imports `MAX_FEE`, so it expects whatever the code says. If the
library's rule is 10,000 riel, write `10_000` in the test.

</details>

### Challenge 3: the test that cannot fail

Replace the last assertion with this:

```ts
try {
  await service.calculate(99);
} catch (error) {
  expect((error as Error).message).toBe('Loan not found');
}
```

Then, in the service, change the `throw new NotFoundException(...)` to `return 0`.

<details>
<summary>Answer</summary>

**All tests pass**, although the service is broken. Nothing was thrown, so `catch`
never ran and nothing was checked. Use `await expect(...).rejects.toThrow()`.
Always see a new test fail once.

</details>

## Recap

- Time and data are dependencies. Pass them in.
- Use test doubles to choose the situation.
- Test the edges, and write expected values yourself.
- A test you have never seen fail proves little.

### Practice task

The library gives **2 free days**: nothing for the first two days late, then 500
for each day after. Write the tests for day 2 and day 3 **first**, then change the
service. Some old tests will fail. Update them on purpose. You are done when all
tests pass.
