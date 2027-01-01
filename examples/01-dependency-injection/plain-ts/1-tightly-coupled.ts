// Step 1: the problem. NotificationService builds its own dependency.

class EmailSender {
  send(to: string, text: string): string {
    return `EMAIL to ${to}: ${text}`;
  }
}

class NotificationService {
  private readonly sender: EmailSender;

  constructor() {
    this.sender = new EmailSender(); // tightly coupled: always email
  }

  welcome(name: string): string {
    return this.sender.send(name, `Welcome, ${name}!`);
  }
}

const notifications = new NotificationService();
console.log(notifications.welcome('Dara'));

// To send an SMS instead, or to test without sending a real message,
// we would have to edit NotificationService itself.
