import { Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
// Define a type for the document returned from the database
export type ClientQuectionDocument = HydratedDocument<ClientQuestion>;
// Define the schema for the ClientQuestion model
@Schema({ collection: "client-quections" }) // Set the collection name in the database
export class ClientQuestion {
  question: string;
  answer: string;
}
// Create the schema for the ClientQuestion model using SchemaFactory
export const ClientQuestionSchema =
  SchemaFactory.createForClass(ClientQuestion);
// Export the ClientQuestionModel, which includes the name and schema
export const ClientQuestionModel = {
  name: ClientQuestion.name,
  schema: ClientQuestionSchema,
};
