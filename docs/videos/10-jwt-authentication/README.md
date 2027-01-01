# 10. How JWT Authentication Works

[Code example](../../../examples/10-jwt-authentication/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

After you log in, a server gives you a token like this:

```
eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOjEsIm5hbWUiOiJEYXJhIn0.Q9Pvq6563wjx...
```

It looks like a secret code. **Can someone who does not know the server's secret
read what is inside? Guess before you read on.**

**Yes.** A JWT is **signed**, not hidden. Anyone can read it. Only the server can
create one that it will accept.

**Before you start:** [Video 05](../05-guards-interceptors-middleware/README.md)
and Node.js 24.

## Learning Objectives

After this lesson you can:

- Explain how a token is issued and verified.
- Protect a route with a token.
- Say what a JWT does **not** protect against.

## Concept Explanation

### Who is asking?

HTTP forgets you after every request. Sending your password every time is risky.
So you prove who you are **once**, and receive a token to show afterwards.

Think of a festival wristband. You show your ticket at the gate. Inside, staff
only look at the band. It is hard to fake, but **whoever wears it gets in**.

Do not mix up: **authentication** asks who you are. **Authorization** asks what
you may do. This lesson is about authentication.

### Three parts

`header.payload.signature`

| Part | Holds |
|---|---|
| Header | The signing method |
| Payload | Claims, such as `sub` (who) and `exp` (expiry time) |
| Signature | A code made from the first two parts and the secret |

The first two parts are only encoded. Change one letter of them and the signature
no longer matches.

### Passwords

Never store a password. Store a **salted, slow hash**, and compare hashes at
login. The example uses `scrypt`, built into Node.js.

### In NestJS

Issue a token after checking the password:

```ts
const accessToken = await this.jwt.signAsync({ sub: user.id });
```

A guard verifies it on each request:

```ts
request.user = await this.jwt.verifyAsync<TokenPayload>(token);
```

And the user comes from the token, not from the request:

```ts
const user = this.users.findById(request.user.sub);
```

### What JWT does not protect against

| Risk | Why | What helps |
|---|---|---|
| A stolen token | Whoever holds it is accepted | HTTPS, short lifetime |
| Reading the payload | It is not encrypted | Put no secrets in it |
| Logging out | The server keeps no list of tokens | Short lifetime, or a block list |
| A weak secret | It can be guessed | Long random secret, kept out of code |

## How It Works

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API
    C->>A: username and password
    A->>A: check the password hash
    A-->>C: signed token
    C->>A: GET /profile with the token
    A->>A: verify signature and expiry
    A-->>C: profile
```

## Code Example

Follow the setup in
[examples/10-jwt-authentication/](../../../examples/10-jwt-authentication/README.md).

1. `npm run plain`: build a token, read it, and try to change it.
2. Start the API, log in, and open the profile with the token.
3. Read your own token's payload:

```bash
node -p "Buffer.from(process.argv[1].split('.')[1], 'base64url').toString()" "$TOKEN"
```

## Terminology

| Term | Meaning |
|---|---|
| Token | A value that proves who you are |
| Claim | One fact inside a token |
| Signature | Proof that the token was not changed |
| Bearer token | Whoever carries it may use it |
| Salt | Random data added before hashing a password |

## Common Mistakes

Break the example yourself. **Guess the result first**, then run it, then open the
answer. Undo each change before the next one.

### Challenge 1: decode is not verify

In `jwt.guard.ts`, replace `await this.jwt.verifyAsync` with `this.jwt.decode`.
Then send a token you made up:

```bash
FAKE=$(node -p "const e=o=>Buffer.from(JSON.stringify(o)).toString('base64url'); e({alg:'HS256'})+'.'+e({sub:2})+'.fake'")
curl http://localhost:3000/profile -H "Authorization: Bearer $FAKE"
```

<details>
<summary>Answer</summary>

You get **Sokha's profile**, without a password or the secret. `decode` only reads.
Only `verify` checks the signature and the expiry.

</details>

### Challenge 2: does a restart log you out?

Log in, restart the server, and use the same token.

<details>
<summary>Answer</summary>

It still works. The server stores no tokens. It only needs the same secret to check
the signature. (Use it within 5 minutes.)

</details>

### Challenge 3: change the secret

Put a new `JWT_SECRET` in `.env`, restart, and use the old token.

<details>
<summary>Answer</summary>

`401`. Every token signed with the old secret is now invalid, so **everyone** is
logged out. This is what you do if a secret leaks.

</details>

## Recap

- A JWT is signed, not encrypted.
- Always **verify**, and keep lifetimes short.
- Keep the secret long, random, and outside the code.
- Logout needs extra work.

### Practice task

Add `POST /auth/logout`. Give each token an ID with `jwtid`, remember the IDs that
logged out, and refuse them in the guard. You are done when a token returns `401`
after logout and a new login works. What happens to your list when the server
restarts?
