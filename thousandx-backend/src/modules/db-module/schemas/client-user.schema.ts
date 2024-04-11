import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ClientDocument = HydratedDocument<Client>;

@Schema({ collection: "clientuser" })
export class Client {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: true })
  phone: string;

  @Prop()
  status: string;

  @Prop({ required: false })
  firstName?: string;

  @Prop({ required: false })
  lastName?: string;

  @Prop({ required: false })
  district?: string;

  @Prop({ required: false })
  homeTown?: string;

  @Prop({ required: false })
  profilePic?: string;

  @Prop({ required: false })
  email?: string;

  @Prop({ unique: true, required: false })
  address?: Array<string>;

  @Prop({ required: false })
  dob?: Date;
}

export const ClientSchema = SchemaFactory.createForClass(Client);

export const ClientModel = {
  name: Client.name,
  schema: ClientSchema,
};
