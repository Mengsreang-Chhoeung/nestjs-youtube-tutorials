import { Controller, Param, Post } from '@nestjs/common';
import { NotificationService } from './notification.service.js';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notifications: NotificationService) {}

  @Post('welcome/:name')
  welcome(@Param('name') name: string): { result: string } {
    return { result: this.notifications.welcome(name) };
  }
}
