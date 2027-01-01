import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { randomUUID } from 'node:crypto';
import { AppError, BookmarkNotFound, DuplicateBookmark } from './bookmarks/bookmark.errors.js';

type ErrorBody = { statusCode: number; code: string; message: string | string[]; errorId?: string };

// The only place that knows which status each expected error gets.
const STATUS = new Map<Function, HttpStatus>([
  [BookmarkNotFound, HttpStatus.NOT_FOUND],
  [DuplicateBookmark, HttpStatus.CONFLICT],
]);

@Catch() // everything
export class ErrorFilter implements ExceptionFilter {
  private readonly logger = new Logger(ErrorFilter.name);

  constructor(private readonly adapter: HttpAdapterHost) {}

  catch(error: unknown, host: ArgumentsHost): void {
    const body = this.toBody(error);
    const response = host.switchToHttp().getResponse<unknown>();
    this.adapter.httpAdapter.reply(response, body, body.statusCode);
  }

  private toBody(error: unknown): ErrorBody {
    if (error instanceof AppError) {
      const statusCode = STATUS.get(error.constructor) ?? HttpStatus.BAD_REQUEST;
      return { statusCode, code: error.code, message: error.message };
    }

    // Errors NestJS already understands: validation, unknown routes, and so on.
    if (error instanceof HttpException) {
      const statusCode = error.getStatus();
      const response = error.getResponse();
      const message =
        typeof response === 'string' ? response : (response as { message: string }).message;
      return { statusCode, code: HttpStatus[statusCode] ?? 'ERROR', message };
    }

    // Unexpected: the details go to the log, never to the client.
    const errorId = randomUUID();
    this.logger.error(`${errorId} ${error instanceof Error ? error.stack : String(error)}`);
    return { statusCode: 500, code: 'INTERNAL_ERROR', message: 'Something went wrong', errorId };
  }
}
