import { Injectable, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

type Request = IncomingMessage & { originalUrl?: string };

@Injectable()
export class RequestLogMiddleware implements NestMiddleware {
  use(request: Request, response: ServerResponse, next: () => void): void {
    const id = randomUUID();
    response.setHeader('x-request-id', id);
    response.on('finish', () =>
      console.log(`[log] ${id} ${request.method} ${request.originalUrl} ${response.statusCode}`),
    );
    next();
  }
}
