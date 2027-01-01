import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ApiKeyGuard } from './common/api-key.guard.js';
import { RequestLogMiddleware } from './common/request-log.middleware.js';
import { TimingInterceptor } from './common/timing.interceptor.js';
import { NotesController } from './notes.controller.js';

@Module({
  controllers: [NotesController],
  providers: [
    { provide: APP_GUARD, useClass: ApiKeyGuard },
    { provide: APP_INTERCEPTOR, useClass: TimingInterceptor },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(RequestLogMiddleware).forRoutes('{*path}'); // every path
  }
}
