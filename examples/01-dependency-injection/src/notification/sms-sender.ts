import { Injectable } from '@nestjs/common';
import { MessageSender } from './message-sender.js';

@Injectable()
export class SmsSender extends MessageSender {
  send(to: string, text: string): string {
    // A real sender would call a provider here and return a Promise.
    return `SMS to ${to}: ${text}`;
  }
}
