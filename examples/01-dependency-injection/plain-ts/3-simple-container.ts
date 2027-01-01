// Step 3: a very small dependency injection container, for learning only.

class Container {
  private readonly recipes = new Map<string, () => unknown>();
  private readonly instances = new Map<string, unknown>();

  // Registration: remember HOW to build something. Nothing is built yet.
  register<T>(token: string, recipe: () => T): void {
    this.recipes.set(token, recipe);
  }

  // Resolution: build it (and what it needs), then reuse the same instance.
  resolve<T>(token: string): T {
    if (!this.instances.has(token)) {
      const recipe = this.recipes.get(token);
      if (!recipe) {
        throw new Error(`Nothing registered for "${token}"`);
      }
      this.instances.set(token, recipe());
    }
    return this.instances.get(token) as T;
  }
}

interface MessageSender {
  send(to: string, text: string): string;
}

class EmailSender implements MessageSender {
  constructor() {
    console.log('  (EmailSender created)');
  }

  send(to: string, text: string): string {
    return `EMAIL to ${to}: ${text}`;
  }
}

class NotificationService {
  private readonly sender: MessageSender;

  constructor(sender: MessageSender) {
    console.log('  (NotificationService created)');
    this.sender = sender;
  }

  welcome(name: string): string {
    return this.sender.send(name, `Welcome, ${name}!`);
  }
}

const container = new Container();

console.log('1. Register');
container.register('NotificationService', () => new NotificationService(container.resolve('MessageSender')));
container.register('MessageSender', () => new EmailSender());

console.log('2. Resolve');
const first = container.resolve<NotificationService>('NotificationService');
console.log(first.welcome('Dara'));

console.log('3. Resolve again');
const second = container.resolve<NotificationService>('NotificationService');
console.log('Same instance?', first === second);
