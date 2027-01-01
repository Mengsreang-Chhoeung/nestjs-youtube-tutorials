# 02. Understanding NestJS Modules and Module Boundaries

[Code example](../../../examples/02-nestjs-modules/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

Dara borrows *Clean Code*. A minute later, someone borrows the same copy, and the
library says yes. There is only one book. **What went wrong?**

Here is the code:

```ts
function borrow(bookId: string): void {
  const book = books.find((item) => item.id === bookId);
  if (book) {
    book.available = false; // the rule "check availability first" was forgotten
  }
}
```

Anyone can change the books, so everyone must remember the rules. Someone forgot.

**Before you start:** [Video 01](../01-dependency-injection/README.md) and
Node.js 24.

## Learning Objectives

After this lesson you can:

- Decide what a module should show and what it should hide.
- Use `providers`, `exports`, and `imports`.
- Find a leaking boundary and a circular dependency.

## Concept Explanation

### Think of a library front desk

You ask the librarian for a book. You do not walk into the storeroom and take it.
The librarian checks that it is available, then records the loan.

| In the library | In the code |
|---|---|
| Front desk | `CatalogService`, the **public API** |
| Storeroom | `BookRepository`, the **private** data |
| What the desk offers | `exports` |

A **module** is a group of code with one job. Its **boundary** is the counter:
what is on your side is public, and what is behind it is private. This idea also
applies to packages and services, in any language.

To decide what to expose, ask: **what do others need to get done?** They need
"borrow this book". They do not need the storeroom.

### The front desk in NestJS

```ts
@Module({
  controllers: [CatalogController],
  providers: [BookRepository, CatalogService],
  exports: [CatalogService], // BookRepository stays private
})
export class CatalogModule {}
```

- `providers` are **private** by default.
- `exports` are what other modules may inject.
- `imports` is how another module gets access:

```ts
@Module({
  imports: [CatalogModule, MembershipModule],
  controllers: [LendingController],
  providers: [LendingService],
})
export class LendingModule {}
```

Now `LendingService` can ask for `CatalogService`, but not for `BookRepository`.
`list()` returns copies, so callers cannot change the catalog's real data.

### When to create a module

Create one for a clear job, such as catalog or membership, not for every class.
Every boundary adds files and wiring.

## How It Works

```mermaid
flowchart LR
    S["LendingService"] -- "asks the front desk" --> P
    S -. "cannot enter" .-x R
    subgraph C["CatalogModule"]
        P["CatalogService<br/>(front desk)"] --> R["BookRepository<br/>(storeroom)"]
    end
```

## Code Example

Follow the setup in
[examples/02-nestjs-modules/](../../../examples/02-nestjs-modules/README.md).

1. `npm run plain:open`: the book is borrowed twice, and nobody complains.
2. `npm run plain:boundary`: the second borrow is refused.
3. `npm run start:dev`, then send this request **twice**:
   `curl -X POST http://localhost:3000/loans/m1/b1`

The second time you get `Book is not available`.

## Terminology

| Term | Meaning |
|---|---|
| Module | A group of code with one job |
| Boundary | The line between public and private |
| Public API | What other modules may use |
| Encapsulation | Hiding details behind a public API |
| Circular dependency | Two parts that need each other |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: close the front desk

Delete the `exports` line in `catalog.module.ts`. What happens?

<details>
<summary>Answer</summary>

Startup fails: `Nest can't resolve dependencies of the LendingService`. Importing
a module gives you only what it exports. Forgetting the `imports` entry causes the
same error.

</details>

### Challenge 2: the mystery of the available book

In `lending.module.ts`, add `CatalogService` and `BookRepository` to `providers`
and import both files. Borrow a book, then run
`curl http://localhost:3000/books`. What do you see?

<details>
<summary>Answer</summary>

**No error**, and borrowing succeeds. But the book is still `"available": true`.

You built a **second storeroom**. Lending changes its own copy of the books, while
`GET /books` reads the catalog's copy. Import the module; never list its providers
again. Modules that import `CatalogModule` share one `CatalogService`.

```mermaid
flowchart LR
    A["POST /loans"] --> L["LendingModule<br/>its own books<br/>b1: borrowed"]
    B["GET /books"] --> C["CatalogModule<br/>the original books<br/>b1: available"]
```

</details>

### Challenge 3: two modules that need each other

Add `imports: [LendingModule]` to `MembershipModule`, and import that class. What
happens?

<details>
<summary>Answer</summary>

This project crashes: `Cannot access 'LendingModule' before initialization`.
Keep dependencies pointing **one way**. To break a cycle, move the shared logic
into one module or a third one. `forwardRef()` works around a cycle but does not
remove it.

</details>

## Recap

- A module is a front desk: a small public API, with the storeroom hidden.
- **Export** what others need, and **import** the module that has it.
- Listing a provider again creates a second copy.
- Keep dependencies pointing one way.

### Practice task

Create a `ReportsModule` with `GET /reports/available` that returns the number of
available books. Do not use `BookRepository`.
