import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class TraceInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    console.log('[3 interceptor] before the handler');
    return next.handle().pipe(
      tap({
        next: () => console.log('[7 interceptor] after the handler'),
        error: () => console.log('[7 interceptor] the handler failed'),
      }),
    );
  }
}
