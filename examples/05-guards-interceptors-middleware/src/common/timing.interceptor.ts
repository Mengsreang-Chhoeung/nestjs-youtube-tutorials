import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class TimingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const name = context.getHandler().name;
    const start = performance.now();

    return next.handle().pipe(
      map((data) => {
        const tookMs = Math.round(performance.now() - start);
        console.log(`[timing] ${name} took ${tookMs} ms`);
        return { data, tookMs };
      }),
    );
  }
}
