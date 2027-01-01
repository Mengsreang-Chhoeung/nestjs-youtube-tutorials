import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { LateFeeService } from './late-fee.service.js';

@Controller('loans')
export class LoansController {
  constructor(private readonly lateFees: LateFeeService) {}

  @Get(':id/late-fee')
  async lateFee(@Param('id', ParseIntPipe) id: number) {
    return { fee: await this.lateFees.calculate(id), currency: 'KHR' };
  }
}
