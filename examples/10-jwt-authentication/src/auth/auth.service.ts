import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { verifyPassword } from './passwords.js';
import { UsersService } from './users.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async login(username: string, password: string) {
    const user = this.users.findByUsername(username);
    // One message for both cases, so nobody learns which usernames exist.
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      throw new UnauthorizedException('Wrong username or password');
    }

    // "sub" (subject) says who the token is about. Put no secrets in here.
    const accessToken = await this.jwt.signAsync({ sub: user.id });
    return { accessToken };
  }
}
