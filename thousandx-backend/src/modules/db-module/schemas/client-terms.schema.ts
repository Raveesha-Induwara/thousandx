import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
// Define a type for the document returned from the database
export type ClientTermsDocument = HydratedDocument<ClientTerms>;
// Define the schema for the ClientTerms model
@Schema({ collection: "client-terms" }) // Set the collection name in the database
export class ClientTerms {
  @Prop({ required: true })
  title: string;

  @Prop({ type: [String], required: true })
  data: string[];
}
// Create the schema for the ClientTerms model using SchemaFactory
export const ClientTermsSchema = SchemaFactory.createForClass(ClientTerms);
// Export the ClientTermsModel, which includes the name and schema
export const ClientTermsModel = {
  name: ClientTerms.name,
  schema: ClientTermsSchema,
};
