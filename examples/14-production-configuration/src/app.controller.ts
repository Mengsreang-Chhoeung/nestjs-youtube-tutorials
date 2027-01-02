import { Controller, Get, Headers, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { AppConfig } from './config/env.js';

@Controller()
export class AppController {
  constructor(private readonly config: ConfigService<AppConfig, true>) {}

  // Only values that are safe to show. Never the secret.
  @Get('config')
  show() {
    return {
      environment: this.config.get('NODE_ENV', { infer: true }),
      debug: this.config.get('DEBUG', { infer: true }),
    };
  }

  @Get('reports')
  reports(@Headers('x-api-key') key: string | undefined) {
    if (key !== this.config.get('API_KEY', { infer: true })) {
      throw new UnauthorizedException('Wrong API key');
    }
    return ['monthly report'];
  }
}
