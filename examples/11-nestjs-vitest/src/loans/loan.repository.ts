import { Injectable } from '@nestjs/common';

export type Loan = { id: number; dueDate: Date; returnedAt?: Date };

// The token the service asks for. A real one would query a database.
export abstract class LoanRepository {
  abstract findById(id: number): Promise<Loan | undefined>;
}

@Injectable()
export class InMemoryLoanRepository extends LoanRepository {
  private readonly loans: Loan[] = [
    { id: 1, dueDate: new Date('2020-01-01T00:00:00Z') },
    {
      id: 2,
      dueDate: new Date('2026-03-10T00:00:00Z'),
      returnedAt: new Date('2026-03-12T00:00:00Z'),
    },
    { id: 3, dueDate: new Date('2099-01-01T00:00:00Z') },
  ];

  async findById(id: number): Promise<Loan | undefined> {
    return this.loans.find((loan) => loan.id === id);
  }
}
