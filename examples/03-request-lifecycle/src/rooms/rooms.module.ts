import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TraceMiddleware } from '../lifecycle/trace.middleware.js';
import { RoomsController } from './rooms.controller.js';
import { RoomsService } from './rooms.service.js';

@Module({
  controllers: [RoomsController],
  providers: [RoomsService],
})
export class RoomsModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(TraceMiddleware).forRoutes(RoomsController);
  }
}
