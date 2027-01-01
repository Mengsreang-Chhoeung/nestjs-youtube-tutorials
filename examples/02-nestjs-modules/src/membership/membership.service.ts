import { Injectable } from '@nestjs/common';

export interface Member {
  id: string;
  name: string;
  active: boolean;
}

@Injectable()
export class MembershipService {
  private readonly members: Member[] = [
    { id: 'm1', name: 'Dara', active: true },
    { id: 'm2', name: 'Sokha', active: false },
  ];

  findActive(id: string): Member | undefined {
    const member = this.members.find((item) => item.id === id && item.active);
    return member && { ...member };
  }
}
