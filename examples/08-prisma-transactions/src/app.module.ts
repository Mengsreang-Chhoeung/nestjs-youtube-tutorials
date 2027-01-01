import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { DatabaseErrorFilter } from './database-error.filter.js';
import { EnrollmentController } from './enrollment/enrollment.controller.js';
import { EnrollmentService } from './enrollment/enrollment.service.js';
import { PrismaService } from './prisma.service.js';

@Module({
  controllers: [EnrollmentController],
  providers: [
    PrismaService,
    EnrollmentService,
    { provide: APP_FILTER, useClass: DatabaseErrorFilter },
  ],
})
export class AppModule {}
