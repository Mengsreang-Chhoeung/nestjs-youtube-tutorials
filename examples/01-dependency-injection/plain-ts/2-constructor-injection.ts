// Step 2: dependency injection with plain TypeScript. No framework.

interface MessageSender {
  send(to: string, text: string): string;
}

class EmailSender implements MessageSender {
  send(to: string, text: string): string {
    return `EMAIL to ${to}: ${text}`;
  }
}

class SmsSender implements MessageSender {
  send(to: string, text: string): string {
    return `SMS to ${to}: ${text}`;
  }
}

class NotificationService {
  private readonly sender: MessageSender;

  // The dependency comes in from outside.
  constructor(sender: MessageSender) {
    this.sender = sender;
  }

  welcome(name: string): string {
    return this.sender.send(name, `Welcome, ${name}!`);
  }
}

// The code that assembles the application chooses the implementation.
console.log(new NotificationService(new EmailSender()).welcome('Dara'));
console.log(new NotificationService(new SmsSender()).welcome('Dara'));

// A test can pass a fake, so nothing is really sent.
const sent: string[] = [];
const fakeSender: MessageSender = {
  send(to, text) {
    sent.push(`${to}: ${text}`);
    return 'fake';
  },
};
new NotificationService(fakeSender).welcome('Sokha');
console.log('Fake recorded:', sent);
