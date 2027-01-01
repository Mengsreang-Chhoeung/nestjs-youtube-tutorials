import { Body, Controller, Get, HttpCode, NotFoundException, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { JwtGuard, type AuthenticatedRequest } from './jwt.guard.js';
import { LoginDto } from './login.dto.js';
import { UsersService } from './users.service.js';

@Controller()
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly users: UsersService,
  ) {}

  @Post('auth/login')
  @HttpCode(200)
  login(@Body() body: LoginDto) {
    return this.auth.login(body.username, body.password);
  }

  @Get('profile')
  @UseGuards(JwtGuard)
  profile(@Req() request: AuthenticatedRequest) {
    // The ID comes from the verified token, never from the request.
    const user = this.users.findById(request.user.sub);
    if (!user) throw new NotFoundException('User not found');
    return { id: user.id, username: user.username };
  }
}
