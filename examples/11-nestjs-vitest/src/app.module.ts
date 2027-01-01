import { Module } from '@nestjs/common';
import { Clock, SystemClock } from './loans/clock.js';
import { LateFeeService } from './loans/late-fee.service.js';
import { InMemoryLoanRepository, LoanRepository } from './loans/loan.repository.js';
import { LoansController } from './loans/loans.controller.js';

@Module({
  controllers: [LoansController],
  providers: [
    LateFeeService,
    { provide: LoanRepository, useClass: InMemoryLoanRepository },
    { provide: Clock, useClass: SystemClock },
  ],
})
export class AppModule {}
