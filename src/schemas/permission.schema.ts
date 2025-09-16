import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';

export type PermissionDocument = HydratedDocument<Permission>;

@Schema()
export class Permission {
  @Prop()
  name: string;

  @Prop({ type: [MongooseSchema.Types.ObjectId], ref: 'API', default: [] })
  list_apis: Types.ObjectId[];

  @Prop()
  code: string;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'Permission',
    default: null,
  })
  parent_id: Types.ObjectId | null;

  @Prop({ default: 'transparent' })
  highlight: string;

  @Prop({ type: [MongooseSchema.Types.ObjectId], ref: 'Agency', default: [] })
  list_agency: Types.ObjectId[];
}

export const PermissionSchema = SchemaFactory.createForClass(Permission);
