# 01. How Dependency Injection Works in NestJS

[Code example](../../../examples/01-dependency-injection/README.md) · [Roadmap](../../content-roadmap.md)

## Overview

Your application sends a welcome message by email when a student registers. Later
you need to send it by SMS, and to test it without sending anything. How much code
must change? That depends on how a class gets the things it needs.

**Before you start:** basic TypeScript, the command line, and Node.js 24.

## Learning Objectives

After this lesson you can:

- Spot tight coupling and explain why it is a problem.
- Use constructor injection in plain TypeScript and in NestJS.
- Explain what a DI container does.
- Explain how `provide` and `useClass` work.

## Concept Explanation

### 1. Tight coupling

A **dependency** is something a class needs to do its job.

```ts
class NotificationService {
  private readonly sender: EmailSender;

  constructor() {
    this.sender = new EmailSender(); // tightly coupled: always email
  }
}
```

```mermaid
flowchart LR
    S["NotificationService"] -- "new EmailSender()" --> E["EmailSender"]
    S -. "cannot switch without editing" .-x M["SmsSender"]
```

This class **uses** a sender and also **chooses** it. Switching to SMS means
editing the class, and a test cannot put a fake sender in.

### 2. Dependency injection

**Dependency injection (DI)** means a class **receives** its dependencies instead
of **creating** them. Doing it through the constructor is **constructor
injection**.

```ts
interface MessageSender {
  send(to: string, text: string): string;
}

class NotificationService {
  private readonly sender: MessageSender;

  constructor(sender: MessageSender) {
    this.sender = sender;
  }
}

console.log(new NotificationService(new EmailSender()).welcome('Dara'));
console.log(new NotificationService(new SmsSender()).welcome('Dara'));
```

```mermaid
flowchart TB
    A["Assembling code<br/>chooses the implementation"] -- "passes into constructor" --> S["NotificationService"]
    S -- "depends on" --> I["MessageSender"]
    E["EmailSender"] -. "is a" .-> I
    M["SmsSender"] -. "is a" .-> I
    A -- "creates one" --> E
```

Now you can swap the sender or pass a fake in a test without editing the service.
DI needs no framework: passing an argument to a constructor is already DI.

### 3. DI, IoC, and DIP

- **DI** is a **technique** for supplying dependencies.
- **Inversion of Control (IoC)** is the broader idea of moving control out of your
  code. DI is one way to do it.
- **Dependency Inversion Principle (DIP)** is a **design rule**: high-level and
  low-level modules should depend on abstractions, not on concrete
  implementations.

### 4. The DI container

A **DI container** creates and connects objects for you:

- **Register:** remember how to build something. Nothing is built yet.
- **Resolve:** build the dependencies first, then the object, and reuse it.

```mermaid
flowchart LR
    A["1. register<br/>store recipes<br/>(nothing is built)"] --> B["2. resolve<br/>NotificationService"]
    B --> C["3. build MessageSender<br/>(an EmailSender)"]
    C --> D["4. build NotificationService<br/>with that sender"]
    D --> E["5. keep the instances<br/>and reuse them"]
```

[3-simple-container.ts](../../../examples/01-dependency-injection/plain-ts/3-simple-container.ts)
is a tiny container where you write each recipe by hand. NestJS works differently:
it combines module registration with constructor metadata.

### 5. DI in NestJS

A **provider** is something the container can inject. An **injection token** is
the name used to ask for it. Interfaces disappear when TypeScript compiles, so
this example uses an **abstract class** as the token.

```ts
export abstract class MessageSender {
  abstract send(to: string, text: string): string;
}
```

```ts
@Injectable()
export class NotificationService {
  constructor(private readonly sender: MessageSender) {}
}
```

```ts
providers: [
  NotificationService,
  { provide: MessageSender, useClass: EmailSender },
],
```

- `provide` is the **token** that is asked for.
- `useClass` is the **implementation** that NestJS builds for it.

The service asks for `MessageSender`, not `EmailSender`. If you list only
`EmailSender` in `providers`, nothing is registered under `MessageSender`, and the
application fails to start.

`@Injectable()` marks the class so TypeScript can record its constructor types,
which NestJS reads. It does **not** register the class: that is the job of
`providers`. You can also name a token explicitly with `@Inject()`, for example
when the token is a string.

NestJS creates providers while the application starts. By default there is one
shared instance (**singleton**), so do not keep one request's data in it.

### When to use it

DI has a cost: the service does not show which sender it uses, so you have to look
in the module to find out. Do not create an abstraction for every class. Add one
when you have, or need, a second implementation, such as a fake for tests.

## How It Works

```mermaid
flowchart LR
    subgraph M["NotificationModule"]
        C["NotificationController"] -- "needs" --> S["NotificationService"]
        S -- "asks for" --> T{{"TOKEN<br/>provide: MessageSender"}}
        T -- "resolves to" --> E["IMPLEMENTATION<br/>useClass: EmailSender"]
    end
    classDef token fill:#fff3cd,stroke:#b8860b,stroke-width:3px,stroke-dasharray:6 4,color:#000
    classDef impl fill:#d4edda,stroke:#2e7d32,stroke-width:3px,color:#000
    class T token
    class E impl
```

The arrows show who needs whom. Objects are built in the opposite order:
`EmailSender`, then `NotificationService`, then `NotificationController`.

## Code Example

Follow the setup in
[examples/01-dependency-injection/](../../../examples/01-dependency-injection/README.md),
then run:

| Command | What to notice |
|---|---|
| `npm run plain:coupled` | `new` inside the service |
| `npm run plain:injected` | Email, SMS, and a fake use the same service |
| `npm run plain:container` | The dependency is built first and reused |
| `npm run start:dev` | NestJS resolves the provider from the module |
| `npm test` | Testing with and without NestJS |

**Try it:** change `useClass: EmailSender` to `useClass: SmsSender` (import it from
`./sms-sender.js`) and send the request again. The service does not change.

## Terminology

| Term | Meaning |
|---|---|
| Dependency | Something a class needs to do its job |
| Tight coupling | Changing one part forces you to change another |
| Dependency injection | Receiving a dependency from outside |
| Abstraction | What something does, without how it does it |
| DI container | A tool that builds objects and connects them |
| Provider | Something NestJS can inject |
| Injection token | The name used to ask for a dependency |
| Singleton | One shared instance |

## Common Mistakes

Tested in this example with NestJS 12.7.6.

| Mistake | What happens | Fix |
|---|---|---|
| `MessageSender` not registered | Startup fails: `Nest can't resolve dependencies` | `{ provide: MessageSender, useClass: EmailSender }` |
| `@Injectable()` missing on `NotificationService` | **Startup succeeds**, but requests return 500 because `sender` is `undefined` | Add `@Injectable()` |
| `import type { MessageSender }` | Startup fails, because the token is removed at compile time | Use a normal `import` |

## Recap

- **Receive** dependencies; do not **create** them.
- A container registers and resolves.
- `provide` is what you ask for; `useClass` is what you get.

### Practice task

Create a `TelegramSender` and use it instead of `EmailSender`, without editing
`NotificationService`.
