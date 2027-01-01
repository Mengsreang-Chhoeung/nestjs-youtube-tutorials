import { Module } from '@nestjs/common';
import { CatalogModule } from '../catalog/catalog.module.js';
import { MembershipModule } from '../membership/membership.module.js';
import { LendingController } from './lending.controller.js';
import { LendingService } from './lending.service.js';

@Module({
  imports: [CatalogModule, MembershipModule],
  controllers: [LendingController],
  providers: [LendingService],
})
export class LendingModule {}
