import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
// Define a type for the document returned from the database
export type TaskerContactsDocument = HydratedDocument<TaskerContacts>;
// Define the schema for the ContactUs model
@Schema({ collection: "tasker-contacts" }) // Set the collection name in the database
export class TaskerContacts {
  @Prop({ required: true })
  title: string;

  @Prop({ type: [String], required: true })
  data: string[];
}
// Create the schema for the ContactUs model using SchemaFactory
export const TaskerContactsSchema = SchemaFactory.createForClass(TaskerContacts);
// Export the ContactUsModel, which includes the name and schema
export const TaskerContactUsModel = {
  name: TaskerContacts.name,
  schema: TaskerContactsSchema,
};
