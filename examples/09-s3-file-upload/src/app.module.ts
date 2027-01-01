import { Module } from '@nestjs/common';
import { AvatarsController } from './avatars/avatars.controller.js';
import { AvatarsService } from './avatars/avatars.service.js';
import { StorageService } from './avatars/storage.service.js';

@Module({
  controllers: [AvatarsController],
  providers: [AvatarsService, StorageService],
})
export class AppModule {}
