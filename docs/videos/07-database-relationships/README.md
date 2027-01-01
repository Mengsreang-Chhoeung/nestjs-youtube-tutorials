# 07. Understanding Database Relationships

[Code example](../../../examples/07-database-relationships/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

A student has one profile. This table links each profile to a student:

```sql
CREATE TABLE profiles (
  id INT PRIMARY KEY,
  student_id INT NOT NULL REFERENCES students (id),
  phone TEXT NOT NULL
);
```

Can you add **two** profiles for Dara? **Guess before you read on.**

**Yes.** The link says the student must exist. It does not say "only once". One
missing word makes the difference.

**Before you start:** [Video 04](../04-pipes-and-validation/README.md), Node.js 24,
Docker, and a little SQL.

## Learning Objectives

After this lesson you can:

- Model one-to-one, one-to-many, and many-to-many.
- Put keys and constraints in the right place.
- Choose what happens when a related row is deleted.

## Concept Explanation

### Keys

A **primary key** identifies one row. A **foreign key** is a column that points to
another table's primary key. The database refuses a pointer to a row that does not
exist.

### The three relationships

| Relationship | Example | Where the key goes |
|---|---|---|
| One-to-many | A lecturer teaches many courses | `lecturerId` on the **many** side (course) |
| One-to-one | A student has one profile | `studentId` on the profile, **and `UNIQUE`** |
| Many-to-many | Students take many courses | A table in the middle |

The table in the middle is `enrollments`. Its primary key is **both** ids, so a
student cannot enroll twice. It can also hold facts about the link, such as the
date.

### Let the database protect the data

Your code could check "does a profile exist?" and then insert. Two requests at the
same moment can both pass that check. A constraint cannot be skipped this way.
Constraints work the same with any language.

### What if the student is deleted?

| Rule | Meaning | Good for |
|---|---|---|
| `Cascade` | Delete the related rows too | A profile belongs to its student |
| `Restrict` | Refuse the delete | Do not lose a lecturer who has courses |

### In Prisma

```prisma
model Profile {
  id        Int     @id @default(autoincrement())
  phone     String
  studentId Int     @unique // UNIQUE makes it one-to-one
  student   Student @relation(fields: [studentId], references: [id], onDelete: Cascade)
}
```

The middle table:

```prisma
  @@id([studentId, courseId]) // one enrollment per student per course
```

The service just inserts:

```ts
enroll(studentId: number, courseId: number) {
  return this.prisma.enrollment.create({ data: { studentId, courseId } });
}
```

An exception filter turns a broken rule into `409 Conflict`.

## How It Works

```mermaid
erDiagram
    STUDENT ||--o| PROFILE : has
    STUDENT ||--o{ ENROLLMENT : makes
    COURSE ||--o{ ENROLLMENT : receives
    LECTURER ||--o{ COURSE : teaches
```

Read `||--o{` as "one to zero or more", and `||--o|` as "one to zero or one".

## Code Example

Follow the setup in
[examples/07-database-relationships/](../../../examples/07-database-relationships/README.md).

1. `npm run db:sql`: Dara gets two profiles, until `UNIQUE` is added.
2. `npm run db:migrate`, `npm run db:generate`, `npm run start:dev`.
3. Create the same profile twice, then the same enrollment twice.
4. `GET /students/1` shows the profile and courses together.

## Terminology

| Term | Meaning |
|---|---|
| Primary key | The value that identifies a row |
| Foreign key | A column that points to another row |
| Constraint | A rule the database always enforces |
| Join table | The table in the middle of many-to-many |
| Migration | A saved step that changes the database structure |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: remove one word

In `schema.prisma`, delete `@unique` from `studentId`, then run
`npx prisma validate`.

<details>
<summary>Answer</summary>

Prisma refuses the schema: a one-to-one relation must use unique fields. Without
`@unique`, it can only be one-to-many. Write `Profile[]` only if a student really
can have many.

</details>

### Challenge 2: no translator

In `app.module.ts`, remove the `APP_FILTER` line. Enroll the same student in the
same course twice.

<details>
<summary>Answer</summary>

`500 Internal server error`. The data is still safe, because the database refused
the second row. But the client cannot tell what went wrong.

</details>

### Challenge 3: two different endings

The SQL script could not delete Dara. `DELETE /students/1` could. Why?

<details>
<summary>Answer</summary>

The SQL tables use the default, which refuses. The Prisma schema says
`onDelete: Cascade`, so the profile and enrollments are deleted with the student.
Choose this on purpose for each relationship.

</details>

## Recap

- One-to-many: the foreign key goes on the many side.
- One-to-one: a foreign key plus `UNIQUE`.
- Many-to-many: a join table with a key made of both ids.
- Let constraints protect the data, and decide what delete does.

### Practice task

Give each course **one** syllabus with a `url`. Add the model, run
`npx prisma migrate dev --name syllabus` and `npm run db:generate`, and add
`POST /courses/:id/syllabus`. You are done when a second syllabus for the same
course returns `409`.
