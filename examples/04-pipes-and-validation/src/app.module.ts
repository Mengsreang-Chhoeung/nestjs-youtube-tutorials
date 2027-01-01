import { Module, ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { RegistrationsModule } from './registrations/registrations.module.js';

@Module({
  imports: [RegistrationsModule],
  providers: [
    {
      provide: APP_PIPE, // runs for every route in the application
      useValue: new ValidationPipe({
        whitelist: true, // remove fields the DTO does not declare
        forbidNonWhitelisted: true, // ...and reject the request instead
        transform: true, // give the handler a real DTO object
      }),
    },
  ],
})
export class AppModule {}
