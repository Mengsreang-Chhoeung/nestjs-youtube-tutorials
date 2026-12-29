# Production Standard

How every video in this repository is taught, built, checked, and published.
Project purpose and boundaries are in [CLAUDE.md](../CLAUDE.md); the approved
videos are in the [content roadmap](content-roadmap.md).

## Language

- Explanations are spoken in **Khmer**.
- Technical terminology stays in **English**.
- On-screen text, diagrams, code, and documentation are in English.
- Define each term in Khmer the first time it is used.

## Duration

Target **15–25 minutes**. A typical 20-minute video:

| Section | Stage | Duration |
|---|---|---:|
| Problem introduction | Problem | 2 min |
| Concept explanation | Concept | 4 min |
| Visual explanation | Visualize | 3 min |
| Practical implementation | Demonstrate | 8 min |
| Common mistakes | Evaluate | 2 min |
| Recap and practice | Recap | 1 min |

These are guidelines, not rigid limits.

## The six-stage method

Explain the general engineering concept **before** the NestJS implementation.

### 1. Problem
Open with a concrete backend problem the viewer can picture: something breaks,
slows down, leaks, or becomes hard to change.

### 2. Concept
What it is, why it exists, when to use it, and when not to. No NestJS code yet.

### 3. Visualize
Show how it works before writing it.

### 4. Demonstrate
Build a small example that solves the opening problem. Then map NestJS features
back to the concept.

### 5. Evaluate
Show common mistakes and the relevant trade-offs.

### 6. Recap and practice
Summarize in a few points. Give one practice task the viewer can complete alone,
with a clear way to tell that it works. The task must not mirror a paid
assignment.

## Visual-first explanations

- Introduce a flow, relationship, or comparison with a diagram, not a paragraph.
- One idea per diagram, normally 2–6 elements.
- Readable on a phone screen.
- Keep editable sources in the video's `assets/` folder, preferably SVG.
- Use only assets you made or are licensed to use.

## Practical implementation

- The video uses the code in `examples/NN-slug/`.
- Show the result running, including at least one failure case where relevant.
- Keep setup and typing that teaches nothing out of the recording.
- Font and zoom must be readable on a small screen.

## Common mistakes

Cover mistakes beginners actually make. For each: what it looks like, why it is
a problem, and how to fix it.

## Required deliverables per video

| Deliverable | Location |
|---|---|
| Video overview: outcome, prerequisites, practice task, links | `docs/videos/NN-slug/README.md` |
| Storyboard following the six stages | `docs/videos/NN-slug/storyboard.md` |
| Diagrams | `docs/videos/NN-slug/assets/` |
| Runnable example with `package.json`, lockfile, `.nvmrc`, README | `examples/NN-slug/` |
| `.env.example` and `docker-compose.yml`, if needed | `examples/NN-slug/` |
| Recorded video, thumbnail, YouTube description with chapters and repository link | YouTube |

## Status values

`Planned` → `Storyboarding` → `Building` → `Verified` → `Published`

Each video's README records its current status.

## Technical verification checklist

Run on a fresh clone or a clean copy of the example folder.

- [ ] Node.js version matches `.nvmrc`.
- [ ] `npm ci` succeeds.
- [ ] Build succeeds.
- [ ] Lint passes.
- [ ] Tests pass, where the example has tests.
- [ ] Application starts using only the README instructions.
- [ ] Every request or command in the README gives the documented result.
- [ ] Framework and package APIs checked against the installed versions.
- [ ] No imports or config reaching outside the example folder.
- [ ] `.env.example` lists every required variable, with no real values.
- [ ] No secrets in code, history, diagrams, or screenshots.
- [ ] Code snippets in docs and storyboard match the example.

## Publishing readiness checklist

- [ ] Technical verification checklist complete.
- [ ] Title matches the [content roadmap](content-roadmap.md).
- [ ] Length is 15–25 minutes, or the exception is noted.
- [ ] All six stages present, concept before NestJS implementation.
- [ ] Khmer explanation with English technical terms.
- [ ] Diagrams and code readable on a phone.
- [ ] No tokens, passwords, personal data, or private repositories visible in
      the recording.
- [ ] Paid-cohort boundary test in [CLAUDE.md](../CLAUDE.md) passes.
- [ ] Practice task is included.
- [ ] Description has chapters and a link to the example.
- [ ] Video link added to the video README and status set to `Published`.
