import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AgencyDocument = HydratedDocument<Agency>;

@Schema()
export class Agency {
  @Prop()
  code: string;

  @Prop()
  label: string;

  @Prop()
  name: string;
}

export const AgencySchema = SchemaFactory.createForClass(Agency);
