import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ClientNotificationsDocument = HydratedDocument<ClientNotifications>;

@Schema({ collection: "notifications-client" }) 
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

export const ClientNotificationsSchema =
  SchemaFactory.createForClass(ClientNotifications);

export const ClientNotificationsModel = {
  name: ClientNotifications.name,
  schema: ClientNotificationsSchema,
};