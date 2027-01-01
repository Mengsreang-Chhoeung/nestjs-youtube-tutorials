import { Controller, Param, Post } from '@nestjs/common';
import { LendingService } from './lending.service.js';

@Controller('loans')
export class LendingController {
  constructor(private readonly lending: LendingService) {}

  @Post(':memberId/:bookId')
  borrow(@Param('memberId') memberId: string, @Param('bookId') bookId: string): { result: string } {
    return { result: this.lending.borrow(memberId, bookId) };
  }
}
