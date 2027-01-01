import { Module } from '@nestjs/common';
import { LendingModule } from './lending/lending.module.js';

@Module({
  imports: [LendingModule],
})
export class AppModule {}
