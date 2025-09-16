import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AccountDocument = HydratedDocument<Account>;

export const TYPE_ADMIN = 1;
export const TYPE_USER = 2;

@Schema()
export class Account {
  @Prop()
  account: string;

  @Prop()
  type: number;

  @Prop()
  password: string;
}

export const AccountSchema = SchemaFactory.createForClass(Account);
