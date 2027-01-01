import { Injectable, OnModuleInit } from '@nestjs/common';
import { hashPassword } from './passwords.js';

export type User = { id: number; username: string; passwordHash: string };

// Stands in for a users table. The passwords are sample data for the lesson.
@Injectable()
export class UsersService implements OnModuleInit {
  private users: User[] = [];

  async onModuleInit(): Promise<void> {
    this.users = [
      { id: 1, username: 'dara', passwordHash: await hashPassword('dara-password') },
      { id: 2, username: 'sokha', passwordHash: await hashPassword('sokha-password') },
    ];
  }

  findByUsername(username: string): User | undefined {
    return this.users.find((user) => user.username === username);
  }

  findById(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }
}
