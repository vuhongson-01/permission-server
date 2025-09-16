import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  LoginRequestDto,
  LoginResponseDto,
  LogoutRequestDto,
  LogoutResponseDto,
  VerifyTokenRequestDto,
  VerifyTokenResponseDto,
} from '../schemas/auth.schema';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginRequestDto): Promise<LoginResponseDto> {
    return this.authService.login(loginDto);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(
    @Body() logoutDto: LogoutRequestDto,
  ): Promise<LogoutResponseDto> {
    return this.authService.logout(logoutDto);
  }

  @Post('verify')
  @HttpCode(HttpStatus.OK)
  async verifyToken(
    @Body() verifyDto: VerifyTokenRequestDto,
  ): Promise<VerifyTokenResponseDto> {
    return this.authService.verifyToken(verifyDto);
  }
}
