# Content Roadmap — Batch 01: Backend Engineering with NestJS

15 approved videos in five series. This file is the source of truth for video
numbers and titles. **Approved titles are not changed without discussion.**

Teaching and production rules are in [production-standard.md](production-standard.md).
The paid-cohort rules are in [CLAUDE.md](../CLAUDE.md#product-boundaries).

Some topics also appear in the paid cohort, which teaches through one integrated
project. Each tutorial here stays a self-contained lesson within the scope
boundary listed for it.

"Suggested example" is a proposal to confirm when work on that video starts.
Lesson content is written one video at a time.

All videos are independent of the free crash course. Where a topic also appears
there (modules, dependency injection, validation, error handling), the video
explains the concept in more depth with its own example.

## Series 1 — NestJS Deep Dive

### 01. How Dependency Injection Works in NestJS

- **Main topic:** Dependency injection and inversion of control
- **Learning outcome:** Explain why a class should receive its dependencies instead of creating them, and swap an implementation without changing the code that uses it.
- **Suggested example:** A notification sender with interchangeable delivery providers.
- **Scope boundary:** Explains the injection mechanism in isolation.
- **Folders:** [docs](videos/01-dependency-injection/README.md) · [example](../examples/01-dependency-injection/README.md)

### 02. Understanding NestJS Modules and Module Boundaries

- **Main topic:** Encapsulation, exports, and imports
- **Learning outcome:** Decide what a module should expose and keep private, and recognize a leaking or circular boundary.
- **Suggested example:** A small library system with separate catalog and membership modules.
- **Scope boundary:** Module principles on a small example, not the design of a large application.
- **Folders:** [docs](videos/02-nestjs-modules/README.md) · [example](../examples/02-nestjs-modules/README.md)

### 03. What Happens When an HTTP Request Reaches NestJS?

- **Main topic:** The request lifecycle
- **Learning outcome:** Trace a request from arrival to response and say which stage should handle a given concern.
- **Suggested example:** A tiny API that logs each stage as a request passes through it.
- **Scope boundary:** A framework-level trace with no business workflow.
- **Folders:** [docs](videos/03-request-lifecycle/README.md) · [example](../examples/03-request-lifecycle/README.md)

### 04. Understanding Pipes and Validation

- **Main topic:** Input validation and transformation
- **Learning outcome:** Explain why input must be validated at the boundary, and apply pipes to reject or transform it.
- **Suggested example:** An event registration API with deliberately messy input.
- **Scope boundary:** General input validation concepts, without complex business rules.
- **Folders:** [docs](videos/04-pipes-and-validation/README.md) · [example](../examples/04-pipes-and-validation/README.md)

### 05. Guards vs Interceptors vs Middleware

- **Main topic:** Cross-cutting concerns
- **Learning outcome:** Choose between middleware, guard, and interceptor for a concern, and explain why.
- **Suggested example:** An API with request IDs, an API key check, and response timing.
- **Scope boundary:** Compares the three mechanisms. No roles or permission system.
- **Folders:** [docs](videos/05-guards-interceptors-middleware/README.md) · [example](../examples/05-guards-interceptors-middleware/README.md)

## Series 2 — Backend Fundamentals

### 06. How to Design REST API Pagination

- **Main topic:** Offset and cursor pagination
- **Learning outcome:** Design a paginated endpoint and choose offset or cursor pagination from its trade-offs.
- **Suggested example:** An article feed offering both strategies over the same data.
- **Scope boundary:** Compares the two strategies on one list. No search or filtering system.
- **Folders:** [docs](videos/06-rest-api-pagination/README.md) · [example](../examples/06-rest-api-pagination/README.md)

### 07. Understanding Database Relationships

- **Main topic:** One-to-one, one-to-many, and many-to-many
- **Learning outcome:** Model the three relationship types and place keys and constraints correctly.
- **Suggested example:** A university schema with students, profiles, courses, and enrollments.
- **Scope boundary:** Relationship types on a small schema, not a full domain model.
- **Folders:** [docs](videos/07-database-relationships/README.md) · [example](../examples/07-database-relationships/README.md)

### 08. Prisma Transactions Explained

- **Main topic:** Atomicity and transactions
- **Learning outcome:** Explain when operations must succeed or fail together, and use a Prisma transaction to guarantee it.
- **Suggested example:** Course seat enrollment: create an enrollment and reduce the available seats.
- **Scope boundary:** One small transaction. No multi-step business workflow.
- **Folders:** [docs](videos/08-prisma-transactions/README.md) · [example](../examples/08-prisma-transactions/README.md)

## Series 3 — Practical Backend Development

### 09. How to Upload Files to S3-Compatible Storage

- **Main topic:** Object storage and file upload
- **Learning outcome:** Explain why files belong in object storage, and upload and retrieve a file safely.
- **Suggested example:** Profile avatar upload to a local S3-compatible server.
- **Scope boundary:** One upload and retrieval flow, not file management within a larger application.
- **Folders:** [docs](videos/09-s3-file-upload/README.md) · [example](../examples/09-s3-file-upload/README.md)

### 10. How JWT Authentication Works

- **Main topic:** Token-based authentication
- **Learning outcome:** Explain how a signed token is issued and verified, and what JWT does not protect against.
- **Suggested example:** Login and a protected profile endpoint.
- **Scope boundary:** How token authentication works. No role-based authorization.
- **Folders:** [docs](videos/10-jwt-authentication/README.md) · [example](../examples/10-jwt-authentication/README.md)

### 11. Unit Testing NestJS Services with Vitest

- **Main topic:** Unit testing and test doubles
- **Learning outcome:** Write unit tests for a service, replacing its dependencies with test doubles.
- **Suggested example:** A library late-fee service with a mocked repository and clock.
- **Scope boundary:** Unit testing one service. No end-to-end suite or CI pipeline.
- **Folders:** [docs](videos/11-nestjs-vitest/README.md) · [example](../examples/11-nestjs-vitest/README.md)

### 12. How to Handle Errors in NestJS

- **Main topic:** Error handling and error responses
- **Learning outcome:** Separate expected from unexpected errors and return consistent, safe error responses.
- **Suggested example:** A bookmark API with an exception filter.
- **Scope boundary:** An error strategy on a small API. No logging or monitoring setup.
- **Folders:** [docs](videos/12-error-handling/README.md) · [example](../examples/12-error-handling/README.md)

## Series 4 — Production Engineering

### 13. Dockerize a NestJS Application

- **Main topic:** Containers and images
- **Learning outcome:** Write a multi-stage Dockerfile and explain what belongs in the final image.
- **Suggested example:** A minimal API with a health endpoint.
- **Scope boundary:** Containerizing a small app. No CI pipeline or cloud deployment.
- **Folders:** [docs](videos/13-dockerize-nestjs/README.md) · [example](../examples/13-dockerize-nestjs/README.md)

### 14. How to Configure a Backend Application for Production

- **Main topic:** Configuration and environments
- **Learning outcome:** Separate configuration from code, validate it at startup, and keep secrets out of the repository.
- **Suggested example:** An API that refuses to start when configuration is invalid.
- **Scope boundary:** Configuration principles. No deployment walkthrough.
- **Folders:** [docs](videos/14-production-configuration/README.md) · [example](../examples/14-production-configuration/README.md)

## Series 5 — Modern Backend Development

### 15. Using AI to Understand and Review Backend Architecture

- **Main topic:** AI-assisted architecture review
- **Learning outcome:** Use an AI assistant to explain and review a codebase, and verify its claims before acting on them.
- **Suggested example:** A small notes API with deliberate design flaws to review.
- **Scope boundary:** Reviews code written for this video. No course project or course material.
- **Folders:** [docs](videos/15-ai-backend-architecture/README.md) · [example](../examples/15-ai-backend-architecture/README.md)
