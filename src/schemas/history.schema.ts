import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';

export type HistoryDocument = HydratedDocument<History>;

@Schema()
export class History {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'Permission',
    required: true,
  })
  permission_id: Types.ObjectId;

  @Prop()
  logs: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Account', required: true })
  actor: Types.ObjectId;
}

export const HistorySchema = SchemaFactory.createForClass(History);
