import { ArgumentsHost, Catch, ConflictException, HttpException, NotFoundException } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Prisma } from './generated/prisma/client.js';

// Turns a broken database rule into a clear HTTP response.
@Catch(Prisma.PrismaClientKnownRequestError)
export class DatabaseErrorFilter extends BaseExceptionFilter {
  override catch(error: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost): void {
    const errors: Record<string, HttpException> = {
      P2002: new ConflictException('That record already exists'), // unique
      P2003: new ConflictException('A related record is missing or still in use'), // foreign key
      P2025: new NotFoundException('Record not found'),
    };
    super.catch(errors[error.code] ?? error, host);
  }
}
