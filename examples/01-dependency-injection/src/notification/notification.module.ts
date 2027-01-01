import { Module } from '@nestjs/common';
import { EmailSender } from './email-sender.js';
import { MessageSender } from './message-sender.js';
import { NotificationController } from './notification.controller.js';
import { NotificationService } from './notification.service.js';

@Module({
  controllers: [NotificationController],
  providers: [
    NotificationService,
    // "When someone asks for MessageSender, give them an EmailSender."
    // Change EmailSender to SmsSender to switch. The service stays the same.
    { provide: MessageSender, useClass: EmailSender },
  ],
})
export class NotificationModule {}
