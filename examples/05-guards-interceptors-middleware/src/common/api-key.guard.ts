import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { IncomingMessage } from 'node:http';
import { IS_PUBLIC } from './public.decorator.js';

// Not a secret: a demo value. Real keys never belong in the code.
const DEMO_API_KEY = 'demo-key';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<IncomingMessage>();
    if (request.headers['x-api-key'] !== DEMO_API_KEY) {
      throw new UnauthorizedException('Missing or wrong API key');
    }
    return true;
  }
}
