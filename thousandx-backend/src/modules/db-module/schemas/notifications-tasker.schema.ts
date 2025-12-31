import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type TaskerNotificationsDocument = HydratedDocument<TaskerNotifications>;

@Schema({ collection: "notifications-tasker" }) 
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
export const TaskerNotificationsSchema =
  SchemaFactory.createForClass(TaskerNotifications);

export const TaskerNotificationsModel = {
  name: TaskerNotifications.name,
  schema: TaskerNotificationsSchema,
};