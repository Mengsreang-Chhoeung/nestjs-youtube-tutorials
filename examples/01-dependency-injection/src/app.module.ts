import { Module } from '@nestjs/common';
import { NotificationModule } from './notification/notification.module.js';

@Module({
  imports: [NotificationModule],
})
export class AppModule {}
