import { ConflictException, Injectable } from '@nestjs/common';
import { CatalogService } from '../catalog/catalog.service.js';
import { MembershipService } from '../membership/membership.service.js';

@Injectable()
export class LendingService {
  constructor(
    private readonly catalog: CatalogService,
    private readonly membership: MembershipService,
  ) {}

  borrow(memberId: string, bookId: string): string {
    const member = this.membership.findActive(memberId);
    if (!member) {
      throw new ConflictException('Member is not active');
    }

    const book = this.catalog.borrow(bookId);
    if (!book) {
      throw new ConflictException('Book is not available');
    }

    return `${member.name} borrowed ${book.title}`;
  }
}
