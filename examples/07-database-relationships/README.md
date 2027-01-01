# 07. Understanding Database Relationships — Example

A small university database: students, profiles, lecturers, courses, and
enrollments. It starts in plain SQL, then uses NestJS with Prisma 7 on the same
PostgreSQL server.

## Requirements

- Node.js 24 (`nvm use` reads `.nvmrc`).
- Docker, running.

```bash
npm ci
cp .env.example .env
npm run db:up
```

PostgreSQL listens on port **5433**, so it does not clash with one you may already
have.

## Part A — plain SQL

```bash
npm run db:sql
```

Read the output from top to bottom. Four statements fail **on purpose**. The
script uses its own `sql_demo` schema, so it does not touch Part B.

## Part B — NestJS and Prisma

```bash
npm run db:migrate     # creates the tables and sample data
npm run db:generate    # creates the Prisma client
npm run start:dev
```

In another terminal, run these in order:

```bash
J='content-type: application/json'
curl http://localhost:3000/students/1/profile -H "$J" -d '{"phone":"012000001"}'
curl http://localhost:3000/students/1/profile -H "$J" -d '{"phone":"012000002"}'
curl -X POST http://localhost:3000/students/1/courses/1
curl -X POST http://localhost:3000/students/1/courses/1
curl http://localhost:3000/students/1
curl http://localhost:3000/courses/1
curl -X DELETE -i http://localhost:3000/lecturers/1
curl -X DELETE -i http://localhost:3000/students/1
```

| Request | Response |
|---|---|
| First profile | 201 |
| Second profile | 409 `That record already exists` |
| First enrollment | 201 |
| Same enrollment again | 409 `That record already exists` |
| `GET /students/1`, `GET /courses/1` | 200 with the related records |
| Delete lecturer 1 | 409, the lecturer still has courses |
| Delete student 1 | 204, profile and enrollments go too |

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
  university/             controller, service, DTO, and the tests
  database-error.filter.ts
  prisma.service.ts
  app.module.ts
  main.ts
docker-compose.yml
```

[Lesson](../../docs/videos/07-database-relationships/README.md)
