import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import type { IncomingMessage } from 'node:http';

// A teaching stand-in, not real authentication.
@Injectable()
export class StudentGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    console.log('[2 guard] may this request continue?');
    const request = context.switchToHttp().getRequest<IncomingMessage>();
    if (!request.headers['x-student-id']) {
      throw new UnauthorizedException('Send the x-student-id header');
    }
    return true;
  }
}
