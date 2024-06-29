import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
// Define a type for the document returned from the database
export type TaskerNotificationsDocument = HydratedDocument<TaskerNotifications>;
// Define the schema for the ClientQuestion model
@Schema({ collection: "notifications-tasker" }) // Set the collection name in the database
export class TaskerNotifications {
  @Prop({ required: true })
  _id: string;
  
  @Prop({ required: true })
  taskerID: string;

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
export const TaskerNotificationsSchema =
  SchemaFactory.createForClass(TaskerNotifications);
// Export the ClientQuestionModel, which includes the name and schema
export const TaskerNotificationsModel = {
  name: TaskerNotifications.name,
  schema: TaskerNotificationsSchema,
};