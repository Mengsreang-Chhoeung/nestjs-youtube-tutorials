import { Injectable, NotFoundException } from '@nestjs/common';

export type Room = { id: number; name: string };

@Injectable()
export class RoomsService {
  private readonly rooms: Room[] = [
    { id: 1, name: 'Quiet Room' },
    { id: 2, name: 'Group Room' },
  ];

  find(id: number): Room {
    console.log(`[6 service] look for room ${id}`);
    const room = this.rooms.find((item) => item.id === id);
    if (!room) throw new NotFoundException('Room not found');
    return { ...room };
  }
}
