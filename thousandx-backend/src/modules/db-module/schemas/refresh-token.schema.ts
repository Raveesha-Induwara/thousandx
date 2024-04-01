import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RefreshTokenDocument = HydratedDocument<RefreshToken>;

@Schema({ collection: "refreshtoken" })
export class RefreshToken {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  tokenId: string;

  @Prop({ required: true })
  created: number;

  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  userType: string;
}

export const RefreshTokenSchema = SchemaFactory.createForClass(RefreshToken);

export const RefreshTokenModel = { name: RefreshToken.name, schema: RefreshTokenSchema };
