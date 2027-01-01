import { Injectable } from '@nestjs/common';
import { MessageSender } from './message-sender.js';

@Injectable()
export class EmailSender extends MessageSender {
  send(to: string, text: string): string {
    // A real sender would call a provider here and return a Promise.
    return `EMAIL to ${to}: ${text}`;
  }
}
