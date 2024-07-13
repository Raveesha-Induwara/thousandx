import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
// Define a type for the document returned from the database
export type ClientPolicyDocument = HydratedDocument<ClientPolicy>;
// Define the schema for the ClientPolicy model
@Schema({ collection: "client-policy" }) // Set the collection name in the database
export class ClientPolicy {
  @Prop({ required: true })
  title: string;

  @Prop({ type: [String], required: true })
  data: string[];
}
// Create the schema for the ClientPolicy model using SchemaFactory
export const ClientPolicySchema =
  SchemaFactory.createForClass(ClientPolicy);
// Export the ClientPolicyModel, which includes the name and schema
export const ClientPolicyModel = {
  name: ClientPolicy.name,
  schema: ClientPolicySchema,
};
