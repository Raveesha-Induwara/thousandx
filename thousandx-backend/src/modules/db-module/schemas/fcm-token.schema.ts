import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type FCMTokenDocument = HydratedDocument<FCMTokens>;

@Schema({ collection: "fcm-token" }) 
export class FCMTokens {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  userID: string;

//   @Prop({ required: true })
//   deviceID: string;

  // @Prop({ required: true })
  // notification: string;

  // @Prop({ required: true })
  // date: string;

  @Prop({ required: false, default: [] })
  tokens: string[];
}

export const FCMTokensSchema =
  SchemaFactory.createForClass(FCMTokens);

export const FCMTokensModel = {
  name: FCMTokens.name,
  schema: FCMTokensSchema,
};