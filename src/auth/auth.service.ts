import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';
import { Model } from 'mongoose';
import { Account, AccountDocument } from '../schemas/account.schema';
import {
  Auth,
  AuthDocument,
  LoginRequestDto,
  LoginResponseDto,
  LogoutRequestDto,
  LogoutResponseDto,
  VerifyTokenRequestDto,
  VerifyTokenResponseDto,
} from '../schemas/auth.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Account.name) private accountModel: Model<AccountDocument>,
    @InjectModel(Auth.name) private authModel: Model<AuthDocument>,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginRequestDto): Promise<LoginResponseDto> {
    try {
      // Find user by account
      const user = await this.accountModel.findOne({
        account: loginDto.account,
      });

      console.log(loginDto, user);

      if (!user) {
        return {
          success: false,
          message: 'Invalid credentials',
        };
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(
        loginDto.password,
        user.password,
      );
      if (!isPasswordValid) {
        return {
          success: false,
          message: 'Invalid credentials',
        };
      }

      // Generate JWT token
      const payload = { account: user.account, type: user.type, sub: user._id };
      const token = this.jwtService.sign(payload);

      // Store token in auth collection
      await this.authModel.findOneAndUpdate(
        { account: user.account },
        { token, updatedAt: new Date() },
        { upsert: true, new: true },
      );

      return {
        success: true,
        message: 'Login successful',
        token,
        user: {
          account: user.account,
          type: user.type,
        },
      };
    } catch (error) {
      return {
        success: false,
        message: 'Login failed',
      };
    }
  }

  async logout(logoutDto: LogoutRequestDto): Promise<LogoutResponseDto> {
    try {
      // Remove token from auth collection
      await this.authModel.findOneAndUpdate(
        { token: logoutDto.token },
        { $unset: { token: 1 }, updatedAt: new Date() },
      );

      return {
        success: true,
        message: 'Logout successful',
      };
    } catch (error) {
      return {
        success: false,
        message: 'Logout failed',
      };
    }
  }

  async verifyToken(
    verifyDto: VerifyTokenRequestDto,
  ): Promise<VerifyTokenResponseDto> {
    try {
      // Verify JWT token
      const payload = this.jwtService.verify(verifyDto.token);

      // Check if token exists in auth collection
      const authRecord = await this.authModel.findOne({
        token: verifyDto.token,
      });
      if (!authRecord) {
        return {
          success: false,
          message: 'Token not found',
          isValid: false,
        };
      }

      // Get user information
      const user = await this.accountModel.findOne({
        account: payload.account,
      });
      if (!user) {
        return {
          success: false,
          message: 'User not found',
          isValid: false,
        };
      }

      return {
        success: true,
        message: 'Token is valid',
        user: {
          account: user.account,
          type: user.type,
        },
        isValid: true,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Invalid token',
        isValid: false,
      };
    }
  }

  async validateUser(account: string, password: string): Promise<any> {
    const user = await this.accountModel.findOne({ account });
    if (user && (await bcrypt.compare(password, user.password))) {
      const { password, ...result } = user.toObject();
      return result;
    }
    return null;
  }
}
