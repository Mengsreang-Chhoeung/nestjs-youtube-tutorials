# 06. How to Design REST API Pagination

[Code example](../../../examples/06-rest-api-pagination/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

You are reading a news feed, newest first. You finish page 1: articles
**10, 9, 8**. While you read, someone publishes article 11. You click **page 2**.

What is the first article you see? **Guess before you read on.**

It is **8**, which you already read. The new article pushed everything down by one.

**Before you start:** [Video 04](../04-pipes-and-validation/README.md) and
Node.js 24.

## Learning Objectives

After this lesson you can:

- Explain why a list API returns pages.
- Build offset and cursor pagination.
- Choose between them from their trade-offs.

## Concept Explanation

### Why pages?

Sending every article at once is slow, costs mobile data, and gets worse as the
list grows. So the client asks for a small part at a time.

Think of reading a long book. You can remember your place in two ways:

| | Offset | Cursor |
|---|---|---|
| You remember | "I am on page 2" | A bookmark: "I stopped after article 8" |
| You ask for | Skip 3, take 3 | 3 articles older than 8 |
| If pages are added in front | Your place moves | Your place stays |

### In SQL

The idea is the same with any database and language:

```sql
-- Offset
SELECT * FROM articles ORDER BY id DESC LIMIT 3 OFFSET 3;

-- Cursor
SELECT * FROM articles WHERE id < 8 ORDER BY id DESC LIMIT 3;
```

Both need a **fixed order**. A cursor also needs a **unique** sort value. If you
sort by date, add the id to break ties.

### In NestJS

Offset is a calculation:

```ts
const skip = (page - 1) * limit;
```

The cursor version takes **one extra** article, only to learn whether there is a
next page:

```ts
const found = this.articles.filter((article) => article.id < after).slice(0, limit + 1);
const items = found.slice(0, limit);
const last = items.at(-1);
```

The cursor is sent as an **opaque** string such as `OA`. Clients just send it
back, so you can change what is inside later. It is encoded, not secret.

Always limit the page size:

```ts
@Max(50)
limit: number = 3;
```

### Trade-offs

| | Offset | Cursor |
|---|---|---|
| Jump to page 20 | Yes | No |
| Show "page 2 of 4" | Yes, with a count | Not naturally |
| Stable while data changes | No | Yes |
| Far pages on big tables | Slower: skipped rows are still read | Fast with an index |

Use **offset** for small, rarely changing lists, such as an admin table. Use
**cursor** for feeds and long, busy lists.

## How It Works

Offset counts positions, so a new article shifts page 2:

```mermaid
flowchart LR
    A["Before<br/>10 9 8 | 7 6 5"] -- "publish 11" --> B["After<br/>11 10 9 | 8 7 6"]
```

A cursor remembers an article, so the next page starts at the right place:

```mermaid
flowchart LR
    C["Cursor: after 8"] --> D["WHERE id &lt; 8"] --> E["7 6 5"]
```

## Code Example

Follow the setup in
[examples/06-rest-api-pagination/](../../../examples/06-rest-api-pagination/README.md).

1. `npm run plain`: page 2 in a few lines.
2. `npm run start:dev`, then run the five requests in the example README.
3. Compare the two "next pages" after publishing.

The example keeps articles in memory to stay small. It shows which articles you
get, not how fast a database is.

## Terminology

| Term | Meaning |
|---|---|
| Pagination | Returning a list in small parts |
| Offset | The number of items to skip |
| Cursor | A marker for where the last page ended |
| Opaque | The client uses it without reading it |
| Index | A database structure that finds rows quickly |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Restart the server and undo each change before the next one.

### Challenge 1: give me everything

Delete `@Max(50)`, then request `offset?limit=1000000`. What happens?

<details>
<summary>Answer</summary>

`200`. The server accepts it. With a large table, one request could load a million
rows. Always set a maximum.

</details>

### Challenge 2: one character

In `articles.service.ts`, change `article.id < after` to `article.id <= after`.
Read two cursor pages.

<details>
<summary>Answer</summary>

Article 8 ends page 1 **and** starts page 2. The cursor is the last item you
already have, so the next page must start after it.

</details>

### Challenge 3: the bookmark is deleted

Change nothing. Delete article 8, then request `cursor?cursor=OA`.

<details>
<summary>Answer</summary>

It still works: **7, 6, 5**. The query asks for ids smaller than 8, so article 8
does not need to exist. Now try deleting article 10 and reading **offset** page 2:
article 7 is skipped.

</details>

## Recap

- Return lists in pages, with a maximum size.
- Offset skips positions. Easy, but it repeats or skips items when data changes.
- A cursor continues after an item. Stable, but no jumping to a page.

### Practice task

Apps often show "2 new articles". Add `GET /articles/new-count?since=10` that
returns how many articles are newer than article 10. You are done when it returns
`0` at first and `2` after you publish two articles.
