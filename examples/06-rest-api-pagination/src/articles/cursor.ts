import { BadRequestException } from '@nestjs/common';

// Clients get an opaque string, so they do not depend on what is inside it.
export function encodeCursor(id: number): string {
  return Buffer.from(String(id)).toString('base64url');
}

export function decodeCursor(cursor: string): number {
  const id = Number(Buffer.from(cursor, 'base64url').toString());
  if (!Number.isInteger(id) || id < 1) {
    throw new BadRequestException('Invalid cursor');
  }
  return id;
}
