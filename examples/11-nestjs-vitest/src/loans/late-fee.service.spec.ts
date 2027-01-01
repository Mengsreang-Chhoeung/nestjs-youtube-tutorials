import { Test } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Clock } from './clock.js';
import { LateFeeService, MAX_FEE } from './late-fee.service.js';
import { LoanRepository, type Loan } from './loan.repository.js';

const due = new Date('2026-03-10T00:00:00Z');

describe('LateFeeService', () => {
  let service: LateFeeService;
  const findById = vi.fn<LoanRepository['findById']>();
  const now = vi.fn<Clock['now']>();

  beforeEach(async () => {
    vi.resetAllMocks(); // no test sees another test's answers
    const moduleRef = await Test.createTestingModule({
      providers: [
        LateFeeService,
        { provide: LoanRepository, useValue: { findById } },
        { provide: Clock, useValue: { now } },
      ],
    }).compile();
    service = moduleRef.get(LateFeeService);
  });

  // Arrange: what the repository and the clock will answer.
  function given(loan: Partial<Loan>, today: string) {
    findById.mockResolvedValue({ id: 7, dueDate: due, ...loan });
    now.mockReturnValue(new Date(today));
  }

  it.each([
    ['before the due date', '2026-03-09T00:00:00Z', 0],
    ['exactly on the due date', '2026-03-10T00:00:00Z', 0],
    ['a few hours late', '2026-03-10T23:00:00Z', 0],
    ['one full day late', '2026-03-11T00:00:00Z', 500],
    ['three days late', '2026-03-13T00:00:00Z', 1500],
    ['a year late', '2027-03-10T00:00:00Z', MAX_FEE],
  ])('%s', async (_name, today, fee) => {
    given({}, today);

    expect(await service.calculate(7)).toBe(fee);
  });

  it('stops counting when the book is returned', async () => {
    given({ returnedAt: new Date('2026-03-12T00:00:00Z') }, '2026-04-01T00:00:00Z');

    expect(await service.calculate(7)).toBe(1000);
  });

  it('asks the repository for the right loan', async () => {
    given({}, '2026-03-10T00:00:00Z');

    await service.calculate(7);

    expect(findById).toHaveBeenCalledWith(7);
  });

  it('fails when the loan does not exist', async () => {
    findById.mockResolvedValue(undefined);

    await expect(service.calculate(99)).rejects.toThrow('Loan not found');
  });
});
