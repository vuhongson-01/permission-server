import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AuthDocument = HydratedDocument<Auth>;

@Schema()
export class Auth {
  @Prop({ required: true })
  account: string;

  @Prop({ required: true })
  password: string;

  @Prop()
  token?: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const AuthSchema = SchemaFactory.createForClass(Auth);

// DTOs for request/response
export class LoginRequestDto {
  account: string;
  password: string;
}

export class LoginResponseDto {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    account: string;
    type: number;
  };
}

export class LogoutRequestDto {
  token: string;
}

export class LogoutResponseDto {
  success: boolean;
  message: string;
}

export class VerifyTokenRequestDto {
  token: string;
}

export class VerifyTokenResponseDto {
  success: boolean;
  message: string;
  user?: {
    account: string;
    type: number;
  };
  isValid?: boolean;
}
