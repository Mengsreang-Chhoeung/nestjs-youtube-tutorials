# MengSreang Channel — NestJS YouTube Tutorials

Long-term development and teaching guideline for this repository.

## Purpose

Free, practical **backend engineering education** published on YouTube under
MengSreang Channel. Each video teaches one concept, using NestJS as the
implementation vehicle, and ships with its own small runnable example.

The goal is that viewers understand the concept and design well enough to
apply it in other languages and frameworks.

This is a long-term educational product, not a collection of code snippets.

## Audience

- Cambodian university students.
- Beginner backend developers.
- Junior software developers.
- Developers who know basic programming but want to understand backend
  engineering more deeply.

Assume basic programming knowledge. Do not assume production experience.
Explain a term the first time it appears.

## Language conventions

- **Videos:** Khmer explanation with English technical terminology. Keep terms
  such as *dependency injection*, *middleware*, and *transaction* in English;
  explain them in Khmer. Do not invent Khmer translations for them.
- **Repository documentation (including lesson READMEs), code, comments,
  diagrams, and commit messages:** English, in plain words that a non-native
  reader can follow.
- Use the same term for the same thing across videos, docs, and code.

## Product boundaries

Three products exist and stay separate:

| Product | Cost | Shape |
|---|---|---|
| NestJS crash course (`nestjs-crash-course-2026`) | Free | One Task Management REST API, built in about one hour |
| These YouTube tutorials (this repository) | Free | Independent single-concept lessons |
| Live NestJS cohort | Paid | Structured, instructor-guided learning through one integrated project |

This repository is standalone. Never require, import, or copy files from the
other two, and never modify them while working here.

### What the free tutorials do

- Teach individual backend engineering concepts.
- Explain why technologies and patterns exist.
- Demonstrate practical implementations with small, independent examples.
- Provide runnable source code.

### What they must not reproduce

- The complete e-commerce application.
- The paid curriculum's week-by-week progression.
- The integrated e-commerce purchase workflow.
- The complete paid assignments and acceptance criteria.
- The paid project's integrated architecture and implementation journey.

This repository is public. Do not put the paid course's weekly progression,
assignments, pull request acceptance criteria, or implementation workflows in
any file, commit message, or video description.

A technology may appear in both. The difference is learning scope, depth,
examples, and experience — not hiding technical knowledge. For example, a
Prisma transaction may be taught with a small independent example, without
rebuilding any integrated workflow from the cohort.

**Boundary test** — before adding an example or lesson, check:

1. Does it teach one concept, not a product journey?
2. Does it run without any other example?
3. Is its domain something other than e-commerce (no products, carts, orders,
   checkout, or payments)?
4. Is it material written for this repository, not adapted from paid material?

If any answer is no, change the example.

## Teaching methodology

Every video follows six stages, in order:

1. **Problem** — introduce a real backend engineering problem.
2. **Concept** — what it is, why it exists, when to use it.
3. **Visualize** — diagrams that show how it works.
4. **Demonstrate** — implement a small practical example.
5. **Evaluate** — common mistakes and trade-offs.
6. **Recap** — summarize and give an independent practice task.

**The most important rule: explain the general engineering concept before the
NestJS-specific implementation.**

Full standard and checklists:
[docs/production-standard.md](docs/production-standard.md).

## Video duration

Target **15–25 minutes**. A typical 20-minute split: problem 2, concept 4,
visual 3, implementation 8, mistakes 2, recap and practice 1. These are
guidelines. If a topic cannot fit in 25 minutes, narrow it; do not rush it.

## Documentation structure

```
README.md                      public entry point
CLAUDE.md                      this guideline
docs/content-roadmap.md        approved videos, outcomes, boundaries
docs/production-standard.md    production and teaching standard
docs/videos/NN-slug/README.md  the one student-facing lesson document
examples/NN-slug/              one independent project per video
```

- Diagrams are Mermaid code blocks inside the lesson README. No separate
  storyboard, terminology, or video description files. See
  [Lesson README structure](docs/production-standard.md#lesson-readme-structure).
- `NN-slug` is identical under `docs/videos/` and `examples/`.
- [docs/content-roadmap.md](docs/content-roadmap.md) is the source of truth for
  video numbers and titles.
- **Approved titles are not changed without first discussing the proposed
  change with the channel owner.**

## Example project conventions

- Each example has its own `package.json`, lockfile, `.nvmrc`, `README.md`, and
  setup instructions.
- No dependency on files from another example: no shared packages, no
  workspaces, no `../` imports or relative config. Duplication between
  examples is acceptable.
- `.env.example` wherever environment variables are needed, with placeholder
  values only. Never commit secrets or a real `.env`.
- External services (database, object storage) run locally through the
  example's own `docker-compose.yml`. No paid account required.
- Package manager: **npm**. Commit `package-lock.json`; install with `npm ci`.
- Every example must be runnable from a fresh clone using only its README.

### Version baseline

| Tool | Baseline | Tested version |
|---|---|---|
| Node.js | 24 LTS (set in each `.nvmrc`) | 24.24.0 |
| NestJS | 12.x, ESM | 12.7.6 (CLI 12.1.0) |
| TypeScript | 6.0.x | 6.0.3 |
| Vitest | 5.x | 5.1.2 |
| Prisma ORM, where used | 7.x | 7.10.1 |
| Database | PostgreSQL | |

Tested on 2026-12-29 on macOS arm64: the NestJS 12 ESM starter passed clean
install, build, type check, lint, unit and e2e tests, and served a request.
Prisma 7 generated a client and rolled back a transaction on a temporary
PostgreSQL. Each example still needs its own verification.

Use the same baseline everywhere it is compatible. If an example must differ,
say why in its README. Update this table when the baseline changes.

- Do not use TypeScript 7: the Nest CLI depends on TypeScript `~6.0.2`.

### Prisma 7

Prisma 8 is the newer major version. Batch 01 intentionally stays on Prisma 7
for consistency. The `latest` tag of `prisma` is 8.x, so always name the major:

```bash
npm install @prisma/client@^7.10.1 @prisma/adapter-pg@^7.10.1
npm install -D prisma@^7.10.1
```

- Keep all Prisma packages on the same version and commit the lockfile.
- Run `npx prisma` only after a local install, never `npx prisma@latest`.
- Run `prisma generate` after installing. Do not commit the generated client.

### Starting a new example

```bash
npx @nestjs/cli@12 new <name> --package-manager npm --type esm --strict --no-observe --skip-git
```

Then remove `@nestjs/mau` and the `deploy` script. Both are for a hosted
deployment service the lessons do not need, and `@nestjs/mau` brought in
`npm audit` warnings when tested. Replace the generated `CLAUDE.md`,
`AGENTS.md`, and `README.md` with what the example needs.

## Technical quality standards

- Use TypeScript and NestJS.
- Verify APIs against the installed package version and official
  documentation. Do not write code from memory and assume it works.
- Do not copy configuration from the crash course or cohort without checking
  that it suits the example.
- Prefer simple, readable code suitable for beginners.
- Before an example is called done: clean install, build, lint, tests where
  present, start, and every command and request in its README run as written.
- Never claim something was tested when it was not.

## Keep documentation and code synchronized

Any change to an example must update, in the same change, its README, the
matching `docs/videos/NN-slug/` files, and any diagram it affects. Snippets in
documentation must match the code in the example.

After a video is published, record later code changes in its video README so
viewers know where the repository differs from the recording.

## Git commits

Commit without a co-author: do not add a `Co-Authored-By` trailer to commit
messages.

## No unnecessary scope expansion

- Only the approved videos. Propose new topics; do not add them.
- One concept per video. No unrelated backend topics.
- No shared libraries, internal frameworks, or generators.
- No abstraction, layer, or dependency that the lesson does not need.
- Work on one video at a time, and do not start the next without approval.
