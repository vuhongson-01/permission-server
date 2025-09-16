import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type APIDocument = HydratedDocument<API>;

@Schema()
export class API {
  @Prop()
  endpoint: string;
}

export const APISchema = SchemaFactory.createForClass(API);
