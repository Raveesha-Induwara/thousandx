import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
// Define a type for the document returned from the database
export type FCMTokenDocument = HydratedDocument<FCMTokens>;
// Define the schema for the ClientQuestion model
@Schema({ collection: "fcm-token" }) // Set the collection name in the database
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
  tokens: [
    {
      fcmToken: string;
    },
  ];
}
// Create the schema for the ClientQuestion model using SchemaFactory
export const FCMTokensSchema =
  SchemaFactory.createForClass(FCMTokens);
// Export the ClientQuestionModel, which includes the name and schema
export const FCMTokensModel = {
  name: FCMTokens.name,
  schema: FCMTokensSchema,
};