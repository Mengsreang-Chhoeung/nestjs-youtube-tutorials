# 08. Prisma Transactions Explained

[Code example](../../../examples/08-prisma-transactions/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

A course has 10 seats. Dara enrolls: 9 left. Dara clicks **Enroll** again. The
server takes a seat, then fails because Dara is already enrolled.

How many seats are left? **Guess before you read on.**

**Eight.** One student holds two seats' worth. The first step was saved, and the
second was not.

**Before you start:** [Video 07](../07-database-relationships/README.md), Node.js
24, and Docker.

## Learning Objectives

After this lesson you can:

- Say when changes must succeed or fail together.
- Use a Prisma transaction.
- Explain why a transaction alone does not stop two people taking one seat.

## Concept Explanation

### All or nothing

Moving money between two accounts is two steps: take from one, add to the other.
If only the first happens, money disappears.

A **transaction** groups steps so the database keeps **all** of them or **none**.
This property is called **atomicity**.

```sql
BEGIN;
UPDATE courses SET seats_left = seats_left - 1 WHERE id = 1;
INSERT INTO enrollments VALUES (1, 1); -- fails
COMMIT; -- PostgreSQL answers ROLLBACK
```

`COMMIT` saves. `ROLLBACK` undoes. Every relational database has this idea.

Use a transaction when a half-done change would leave wrong data. One single
statement is already atomic and needs no transaction.

### In Prisma

```ts
return this.prisma.$transaction(async (tx) => {
```

Every query inside must use `tx`. If the function throws, Prisma rolls back. If it
finishes, Prisma commits.

Keep it short: a transaction holds locks. Do not wait for emails or other services
inside it.

### Two people, one seat

A transaction undoes failures. It does **not** by itself make others wait. In
PostgreSQL's default setting, two transactions can both read "1 seat left", and
both continue.

So check and change in **one statement**:

```ts
const { count } = await tx.course.updateMany({
  where: { id: courseId, seatsLeft: { gt: 0 } },
  data: { seatsLeft: { decrement: 1 } },
});
if (count === 0) throw new ConflictException('No seats left'); // rolls back
```

The database updates the row for one request at a time. The next request sees 0
seats and changes nothing.

## How It Works

```mermaid
flowchart TD
    B["BEGIN"] --> U{"Take a seat<br/>only if one is left"}
    U -- "none left" --> R["ROLLBACK"]
    U -- "taken" --> I{"Create enrollment"}
    I -- "fails" --> R
    I -- "succeeds" --> C["COMMIT"]
```

## Code Example

Follow the setup in
[examples/08-prisma-transactions/](../../../examples/08-prisma-transactions/README.md).

1. `npm run db:sql`: a seat is lost, then saved.
2. Start the API. Compare the safe and unsafe enrollment.
3. Send five requests at once for the one Robotics seat.

## Terminology

| Term | Meaning |
|---|---|
| Transaction | Steps that are saved together or not at all |
| Atomicity | All or nothing |
| Commit | Save the changes |
| Rollback | Undo the changes |
| Race condition | The result depends on which request is faster |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Reset the data and undo each change before the next one.

### Challenge 1: one query escapes

In `enroll`, change `tx.course.updateMany` to `this.prisma.course.updateMany`.
Enroll the same student twice.

<details>
<summary>Answer</summary>

A seat is lost: 8 left with 1 enrollment. That query is **outside** the
transaction, so rollback cannot undo it. There is no error about this.

</details>

### Challenge 2: check first, then update

Replace `updateMany` with three steps: `findUnique`, an `if` on `seatsLeft`, then
`update`. Keep them inside the transaction. Send the five requests.

<details>
<summary>Answer</summary>

In our run, **all five** got the one seat, and the count became `-4`. Every request
read "1 seat" before any of them saved. The transaction did not help here.

</details>

### Challenge 3: safe for one, unsafe for many

Use the `/unsafe` endpoint once per student and everything looks correct. Why can
it still be broken?

<details>
<summary>Answer</summary>

These bugs appear only when a step fails or requests arrive together. A test that
sends one request at a time will never see them. Test the failure and the crowd.

</details>

## Recap

- Use a transaction when changes must succeed or fail together.
- Use `tx` for every query inside it.
- A transaction is not a queue: put the condition in the update.

### Practice task

Add `DELETE /courses/:courseId/students/:studentId` to drop a course. It must
remove the enrollment and give the seat back, together. You are done when dropping
once restores the seat, and dropping again returns `404` without adding a seat.
