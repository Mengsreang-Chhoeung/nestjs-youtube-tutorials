import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { validateEnv } from './config/env.js';

@Module({
  imports: [
    // Reads .env, then checks the values. Real environment variables win over .env.
    ConfigModule.forRoot({ validate: validateEnv }),
  ],
  controllers: [AppController],
})
export class AppModule {}
