# 14. How to Configure a Backend Application for Production

[Code example](../../../examples/14-production-configuration/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

On the production server you set `DEBUG=false`. The code reads it like this:

```
const debug = Boolean(process.env.DEBUG);
```

**Is debug on or off? Guess before you read on.**

**On.** Every environment variable is **text**, and `"false"` is not an empty
text, so it counts as true.

**Before you start:** [Video 10](../10-jwt-authentication/README.md) and
Node.js 24.

## Learning Objectives

After this lesson you can:

- Separate configuration from code.
- Check configuration at startup.
- Keep secrets out of the repository.

## Concept Explanation

### What is configuration?

The same code runs on your laptop and on a server, with different **settings**:
ports, addresses, keys. Keep them outside the code, in **environment variables**.
Then you change behavior without changing or rebuilding anything.

### Fail fast

A pilot checks the aircraft **before** take-off. Check all settings when the app
starts. If one is wrong, stop with a clear message.

Without a check, the app starts and fails hours later, or worse, does not fail.

### Secrets

A **secret** is a value that gives access. Never put one in code or Git.

- Commit `.env.example` with the names only.
- Ignore `.env`.
- On a server, set real variables with your hosting tool.
- Never print secrets in logs or error messages.
- If a secret was committed, **change it**. Deleting the line does not remove it
  from Git history.

### In NestJS

Read and check once:

```ts
ConfigModule.forRoot({ validate: validateEnv }),
```

Compare text, and convert it yourself:

```ts
if (DEBUG !== 'true' && DEBUG !== 'false') problems.push('DEBUG must be true or false');
```

Rules can depend on each other:

```ts
if (NODE_ENV === 'production' && DEBUG === 'true') {
  problems.push('DEBUG must be false in production');
}
```

The rest of the app receives real types:

```ts
const config = app.get<ConfigService<AppConfig, true>>(ConfigService);
await app.listen(config.get('PORT', { infer: true }));
```

A variable set in the system **wins** over the same one in `.env`.

## How It Works

```mermaid
flowchart LR
    E[".env file"] --> V{"validateEnv"}
    S["system variables<br/>(win)"] --> V
    V -- "invalid" --> X["stop and list<br/>all problems"]
    V -- "valid" --> A["app starts"]
```

## Code Example

Follow the setup in
[examples/14-production-configuration/](../../../examples/14-production-configuration/README.md).

1. `npm run plain`: trusted values are wrong, checked values are not.
2. Start without `.env` and read the message.
3. Add your key, start, and call `/config` and `/reports`.

## Terminology

| Term | Meaning |
|---|---|
| Configuration | Settings that change between environments |
| Environment variable | A named text value given to a program |
| Secret | A value that gives access |
| Fail fast | Stop as soon as something is wrong |
| Default | The value used when none is given |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: the empty lock

In `app.module.ts`, change the line to `ConfigModule.forRoot()` and delete the
`validateEnv` import. Remove `API_KEY` from `.env`. Call `/reports` with no key.

<details>
<summary>Answer</summary>

`200`. **Everyone gets the report.** No key was configured and no key was sent, so
both are `undefined`, and they are equal. A missing setting opened the door. With
validation, the app never starts.

</details>

### Challenge 2: false is true

In `env.ts`, change `DEBUG: DEBUG === 'true'` to `DEBUG: Boolean(DEBUG)`. Run
`npm test`.

<details>
<summary>Answer</summary>

Three tests fail, and `/config` shows `"debug": true` although `.env` says
`false`.

</details>

### Challenge 3: which value wins?

`.env` says `PORT=3000`. Run `npm run build`, then
`PORT=3001 npm run start:prod`.

<details>
<summary>Answer</summary>

Port **3001**. A system variable beats the file. Remember this when a change in
`.env` seems to do nothing.

</details>

## Recap

- Settings live outside the code.
- Variables are text. Convert them carefully.
- Validate at startup, and report every problem.
- Keep secrets out of Git and logs.

### Practice task

Add `LOG_LEVEL`, which may be `info` or `debug`, with default `info`. You are done
when `LOG_LEVEL=loud` stops the app with a clear message, and `.env.example` lists
the new name.
