# 15. Using AI to Understand and Review Backend Architecture

[Code example](../../../examples/15-ai-backend-architecture/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

A notes API builds, passes the lint check, and all its tests pass. **Can one user
read another user's diary? Guess before you read on.**

Green checks cannot answer that. They only check what someone thought to check. An
AI assistant can suggest where to look, but **you** must prove it.

**Before you start:** [Video 12](../12-error-handling/README.md),
[Video 11](../11-nestjs-vitest/README.md), and Node.js 24.

## Learning Objectives

After this lesson you can:

- Ask an AI assistant to explain and review code.
- Check each claim before you act on it.
- Turn a real problem into a test, then fix it.

## Concept Explanation

### A fast reader, not a judge

An AI assistant reads code quickly and explains it well. It can also be **wrong
with confidence**, miss things, or not know your reasons.

Treat each claim like a bug report from a stranger: useful, but not proven.

### Explain first, then review

First ask how one request flows. Check that against the code. If the explanation
is wrong, do not trust the review.

### Ask for something you can check

```
Read the files in src/.
1. Explain how a request to update a note flows through the code.
2. List design problems. For each: the file and line, what could go wrong,
   and a request that would prove it. Say which points you are unsure of.
Do not change code.
```

Asking for a **request that proves it** turns an opinion into an experiment.

### Sort every claim

| Result | Meaning | Action |
|---|---|---|
| Proven | Your request shows the problem | Write a test, then fix |
| False | The code does not do that | Drop it |
| True but intended | A choice you made on purpose | Record why |
| Taste | A style preference | Decide, do not rush |

### Protect private code

Do not paste secrets, real user data, or your employer's code into a tool without
permission.

## How It Works

```mermaid
flowchart TD
    A["Ask: explain"] --> B["Ask: review"] --> C{"Send the request.<br/>Is it true?"}
    C -- "no" --> D["Drop it"]
    C -- "yes" --> E["Write a failing test"] --> F["Fix, test passes"]
```

## Code Example

Follow the setup in
[examples/15-ai-backend-architecture/](../../../examples/15-ai-backend-architecture/README.md).

1. `npm test`: everything passes.
2. Give your assistant the `src/` folder and the prompt above.
3. Start the API and send the request for each claim.

The last test in `notes.spec.ts` shows a claim being checked and rejected: "a note
without a title is accepted".

Your assistant's answer will differ from another's, and from one run to the next.
That is why the proof matters.

## Terminology

| Term | Meaning |
|---|---|
| Code review | Reading code to find problems |
| Claim | A statement that may or may not be true |
| Reproduce | Make the problem happen again |
| Context | What you know that the code does not say |
| Regression test | A test that stops a fixed bug from returning |

## Common Mistakes

Do these **after** your own review. **Guess first**, then run, then open the
answer.

### Challenge 1: half true

A claim says: "a note can have an empty title". Is it true?

<details>
<summary>Answer</summary>

It depends on the request. `POST` refuses it. `PATCH` accepts it, because the rule
is written in `create` only. Check **each** path before saying true or false.

</details>

### Challenge 2: what did you miss?

Compare your proven list with this one. Restart the server first.

<details>
<summary>Answer: three problems planted in the example</summary>

1. **No owner check.** `GET /notes/2` as `dara` returns Sokha's diary. `PATCH` and
   `DELETE` have the same gap.
2. **Repeated ids.** Delete note 1, then create a note. It gets id `2`, like
   Sokha's note. `GET /notes/2` does not show the new one, and `DELETE /notes/2`
   removes **both**.
3. **`PATCH` trusts the body.** It saves an empty title, and can change `ownerId`.

There are more: `POST` accepts a number as a title, and `POST` with no body returns
`500`. Prove whatever you find the same way.

</details>

### Challenge 3: correct, but is it a bug?

A claim says: "anyone can pretend to be Dara by sending `x-user-id: dara`".

<details>
<summary>Answer</summary>

**True.** Here it is intended: a comment in `user.guard.ts` says the header stands
in for login. The assistant knows your plans only if the code or you say them. In
a real product it is a serious bug.

</details>

## Recap

- AI suggests, and you verify.
- Ask for a request that proves each claim.
- Passing tests do not mean good design.
- Keep private code private.

### Practice task

Fix the missing owner check for `GET /notes/:id`. **First** write a test where
`dara` asks for note `2` and expects `404`. See it fail. Then fix the code. You
are done when all tests pass. Then do the same for `PATCH` and `DELETE`.
