# 08. Prisma Transactions Explained — Example

Course seat enrollment: create an enrollment and take one seat. It starts in plain
SQL, then uses NestJS with Prisma 7 on PostgreSQL. It has an unsafe version and a
safe version to compare.

## Requirements

- Node.js 24 (`nvm use` reads `.nvmrc`).
- Docker, running. PostgreSQL listens on port **5433**. Stop other examples that
  use this port.

```bash
npm ci
cp .env.example .env
npm run db:up
```

## Part A — plain SQL

```bash
npm run db:sql
```

Without a transaction the count drops to 8. With one it stays at 9. The two
errors are **on purpose**.

## Part B — NestJS and Prisma

```bash
npm run db:migrate     # creates the tables and sample data
npm run db:generate    # creates the Prisma client
npm run start:dev
```

Course 1 (Databases) has 10 seats. Course 2 (Robotics) has 1. In another terminal,
run these in order:

```bash
curl -X POST http://localhost:3000/courses/1/students/1
curl -X POST http://localhost:3000/courses/1/students/1
curl http://localhost:3000/courses/1
curl -X POST http://localhost:3000/courses/1/students/1/unsafe
curl http://localhost:3000/courses/1
```

| Request | Response |
|---|---|
| First enrollment | 201 |
| Same again | 409, and 9 seats are left |
| The unsafe version | 409, but only 8 seats are left |

Five students at once for one seat:

```bash
for s in 1 2 3 4 5; do curl -s -X POST http://localhost:3000/courses/2/students/$s & done; wait
curl http://localhost:3000/courses/2
```

One student gets the seat. Reset the data, then add `/unsafe` after `$s` to see
more students get in than there are seats. The exact number can differ.

If port 3000 is busy, start with `PORT=3001 npm run start:dev`.

## Reset and stop

```bash
npm run db:down    # stops PostgreSQL and deletes its data
```

After that, run `npm run db:up` and `npm run db:migrate` again.

## Checks

The tests need the database running and migrated.

```bash
npm run build
npm run typecheck
npm run lint
npm test
```

`npm audit` reports warnings that come in with the Prisma tools. Do not run
`npm audit fix --force`: it upgrades to Prisma 8.

## Layout

```
sql/                      Part A
prisma/                   schema and migrations
src/
  enrollment/             controller, service, and the tests
  database-error.filter.ts
  prisma.service.ts
  app.module.ts
  main.ts
docker-compose.yml
```

[Lesson](../../docs/videos/08-prisma-transactions/README.md)
