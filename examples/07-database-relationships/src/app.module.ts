import { Module, ValidationPipe } from '@nestjs/common';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { DatabaseErrorFilter } from './database-error.filter.js';
import { PrismaService } from './prisma.service.js';
import { UniversityController } from './university/university.controller.js';
import { UniversityService } from './university/university.service.js';

@Module({
  controllers: [UniversityController],
  providers: [
    PrismaService,
    UniversityService,
    { provide: APP_FILTER, useClass: DatabaseErrorFilter },
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
    },
  ],
})
export class AppModule {}
