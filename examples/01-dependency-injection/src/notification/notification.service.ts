import { Injectable } from '@nestjs/common';
import { MessageSender } from './message-sender.js';

@Injectable()
export class NotificationService {
  // Shorthand: declares the field and assigns the constructor argument to it.
  constructor(private readonly sender: MessageSender) {}

  welcome(name: string): string {
    return this.sender.send(name, `Welcome, ${name}!`);
  }
}
