import { Injectable, NotFoundException } from '@nestjs/common';
import { Clock } from './clock.js';
import { LoanRepository } from './loan.repository.js';

export const FEE_PER_DAY = 500; // riel
export const MAX_FEE = 10_000;
const DAY = 24 * 60 * 60 * 1000;

@Injectable()
export class LateFeeService {
  constructor(
    private readonly loans: LoanRepository,
    private readonly clock: Clock,
  ) {}

  async calculate(loanId: number): Promise<number> {
    const loan = await this.loans.findById(loanId);
    if (!loan) throw new NotFoundException('Loan not found');

    // A returned book stops collecting fees on the day it came back.
    const end = loan.returnedAt ?? this.clock.now();
    const daysLate = Math.floor((end.getTime() - loan.dueDate.getTime()) / DAY);

    if (daysLate <= 0) return 0;
    return Math.min(daysLate * FEE_PER_DAY, MAX_FEE);
  }
}
