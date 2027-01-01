# NestJS YouTube Tutorials — MengSreang Channel

## សេចក្តីផ្តើម

នេះគឺជា repository សម្រាប់វីដេអូបង្រៀន Backend Engineering ដោយឥតគិតថ្លៃ របស់
MengSreang Channel។ វីដេអូនីមួយៗពន្យល់ concept មួយជាភាសាខ្មែរ ដោយរក្សាពាក្យបច្ចេកទេស
ជាភាសាអង់គ្លេស ហើយនឹងមានកូដឧទាហរណ៍ដាច់ដោយឡែកសម្រាប់អ្នកសាកល្បងដោយខ្លួនឯង។
គោលបំណងគឺឱ្យអ្នកយល់ថា ហេតុអ្វីត្រូវប្រើ concept នោះ មិនមែនត្រឹមតែរបៀបសរសេរកូដទេ
ដើម្បីអាចយកទៅប្រើជាមួយភាសា ឬ framework ផ្សេងទៀតបាន។

## About

Free, practical **backend engineering** tutorials, using NestJS. Videos are
explained in **Khmer** with **English** technical terms, and each one has its own
example project.

> **Status:** the examples for Videos 01, 02, and 03 are ready. No video is published yet,
> and the other examples are not implemented.

## Learning objectives

- Understand why backend concepts and patterns exist, not only how to type them.
- Implement each concept in a small NestJS example.
- Recognize common mistakes and weigh trade-offs.
- Carry the ideas over to other languages and frameworks.

## Who this is for

- Cambodian university students.
- Beginner backend developers.
- Junior software developers.
- Developers who know basic programming and want to understand backend
  engineering more deeply.

You should be comfortable with basic programming. Basic JavaScript or TypeScript,
the command line, and Git will help.

## How each video works

**Problem → Concept → Visualize → Demonstrate → Evaluate → Recap**

The general engineering concept comes before the NestJS code. Videos run
15–25 minutes. See the [production standard](docs/production-standard.md).

## Technology

Node.js 24 LTS, NestJS 12, TypeScript 6, Vitest 5, and npm. Depending on the
topic: PostgreSQL with Prisma ORM 7, S3-compatible storage, and Docker. Exact
versions are locked in each example.

> **Prisma version:** Prisma 8 is the newer major version. Batch 01 intentionally
> uses **Prisma 7** so that all tutorials stay consistent. Install an example's
> dependencies with `npm ci` before running any `npx prisma` command; without a
> local install, `npx prisma` downloads Prisma 8.

## Batch 01: Backend Engineering with NestJS

Details and learning outcomes are in the [content roadmap](docs/content-roadmap.md).

### Series 1 — NestJS Deep Dive

| # | Tutorial | Example | Status |
|---|---|---|---|
| 01 | [How Dependency Injection Works in NestJS](docs/videos/01-dependency-injection/README.md) | [code](examples/01-dependency-injection/README.md) | Verified |
| 02 | [Understanding NestJS Modules and Module Boundaries](docs/videos/02-nestjs-modules/README.md) | [code](examples/02-nestjs-modules/README.md) | Verified |
| 03 | [What Happens When an HTTP Request Reaches NestJS?](docs/videos/03-request-lifecycle/README.md) | [code](examples/03-request-lifecycle/README.md) | Verified |
| 04 | [Understanding Pipes and Validation](docs/videos/04-pipes-and-validation/README.md) | [code](examples/04-pipes-and-validation/README.md) | Planned |
| 05 | [Guards vs Interceptors vs Middleware](docs/videos/05-guards-interceptors-middleware/README.md) | [code](examples/05-guards-interceptors-middleware/README.md) | Planned |

### Series 2 — Backend Fundamentals

| # | Tutorial | Example | Status |
|---|---|---|---|
| 06 | [How to Design REST API Pagination](docs/videos/06-rest-api-pagination/README.md) | [code](examples/06-rest-api-pagination/README.md) | Planned |
| 07 | [Understanding Database Relationships](docs/videos/07-database-relationships/README.md) | [code](examples/07-database-relationships/README.md) | Planned |
| 08 | [Prisma Transactions Explained](docs/videos/08-prisma-transactions/README.md) | [code](examples/08-prisma-transactions/README.md) | Planned |

### Series 3 — Practical Backend Development

| # | Tutorial | Example | Status |
|---|---|---|---|
| 09 | [How to Upload Files to S3-Compatible Storage](docs/videos/09-s3-file-upload/README.md) | [code](examples/09-s3-file-upload/README.md) | Planned |
| 10 | [How JWT Authentication Works](docs/videos/10-jwt-authentication/README.md) | [code](examples/10-jwt-authentication/README.md) | Planned |
| 11 | [Unit Testing NestJS Services with Vitest](docs/videos/11-nestjs-vitest/README.md) | [code](examples/11-nestjs-vitest/README.md) | Planned |
| 12 | [How to Handle Errors in NestJS](docs/videos/12-error-handling/README.md) | [code](examples/12-error-handling/README.md) | Planned |

### Series 4 — Production Engineering

| # | Tutorial | Example | Status |
|---|---|---|---|
| 13 | [Dockerize a NestJS Application](docs/videos/13-dockerize-nestjs/README.md) | [code](examples/13-dockerize-nestjs/README.md) | Planned |
| 14 | [How to Configure a Backend Application for Production](docs/videos/14-production-configuration/README.md) | [code](examples/14-production-configuration/README.md) | Planned |

### Series 5 — Modern Backend Development

| # | Tutorial | Example | Status |
|---|---|---|---|
| 15 | [Using AI to Understand and Review Backend Architecture](docs/videos/15-ai-backend-architecture/README.md) | [code](examples/15-ai-backend-architecture/README.md) | Planned |

## Running an example

Every example is independent: work inside its folder and follow its README. The
usual steps will be:

```bash
cd examples/<NN-slug>
nvm use                 # Node.js version from .nvmrc
npm ci
cp .env.example .env    # only if the example has one
docker compose up -d    # only if the example has a docker-compose.yml
npx prisma generate     # only if the example uses Prisma
npm run start:dev
```

Only the examples for Videos 01, 02, and 03 are implemented so far.

## Related courses

| | What it is |
|---|---|
| [NestJS crash course](https://github.com/Mengsreang-Chhoeung/nestjs-crash-course-2026) (free) | Build one Task Management REST API in about an hour. A good first step if NestJS is new to you ([video](https://www.youtube.com/watch?v=_iZSC-XEZ6o)). |
| These tutorials (free) | One backend concept per video, each with a small independent example. |
| Live NestJS cohort (paid) | A structured, instructor-guided course where you learn by building one integrated project. |

The free tutorials are independent lessons. Connecting many concepts into one
project, step by step, is what the paid cohort is for. Neither course is required
to follow these tutorials.

## License

[MIT](LICENSE)
