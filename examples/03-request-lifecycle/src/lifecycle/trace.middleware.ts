import { Injectable, NestMiddleware } from '@nestjs/common';
import type { IncomingMessage, ServerResponse } from 'node:http';

type Request = IncomingMessage & { originalUrl?: string };

@Injectable()
export class TraceMiddleware implements NestMiddleware {
  use(request: Request, response: ServerResponse, next: () => void): void {
    console.log(`[1 middleware] ${request.method} ${request.originalUrl}`);
    response.on('finish', () => console.log(`[8 response] ${response.statusCode}`));
    next(); // without this call, the request stops here
  }
}
