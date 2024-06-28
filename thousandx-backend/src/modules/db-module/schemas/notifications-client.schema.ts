import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
// Define a type for the document returned from the database
export type ClientNotificationsDocument = HydratedDocument<ClientNotifications>;
// Define the schema for the ClientQuestion model
@Schema({ collection: "notifications-client" }) // Set the collection name in the database
export class ClientNotifications {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  clientID: string;

  // @Prop({ required: true })
  // notification: string;

  // @Prop({ required: true })
  // date: string;

  @Prop({ required: false, default: [] })
  notification: [
    {
      message: string;
      date: string;
      time: string;
    },
  ];
}
// Create the schema for the ClientQuestion model using SchemaFactory
export const ClientNotificationsSchema =
  SchemaFactory.createForClass(ClientNotifications);
// Export the ClientQuestionModel, which includes the name and schema
export const ClientNotificationsModel = {
  name: ClientNotifications.name,
  schema: ClientNotificationsSchema,
};