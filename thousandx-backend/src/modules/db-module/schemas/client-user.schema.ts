import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ClientUserDocument = HydratedDocument<ClientUser>;

@Schema({collection: 'clientuser'})
export class ClientUser {
  @Prop({ required: true })
  _id: string;

  @Prop({ required: false })
  firstName?: string;

  @Prop({ required: false })
  lastName?: string;

  @Prop({ required: true })
  phone: string;

  @Prop()
  status: string;
}

export const ClientUserSchema = SchemaFactory.createForClass(ClientUser);

export const ClientUserModel = { name: ClientUser.name, schema: ClientUserSchema };
