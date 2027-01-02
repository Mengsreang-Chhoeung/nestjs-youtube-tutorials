import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import type { IncomingMessage } from 'node:http';

// A teaching stand-in for login: the client says who it is. Not real authentication.
@Injectable()
export class UserGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<IncomingMessage>();
    if (!request.headers['x-user-id']) throw new UnauthorizedException('Send x-user-id');
    return true;
  }
}
