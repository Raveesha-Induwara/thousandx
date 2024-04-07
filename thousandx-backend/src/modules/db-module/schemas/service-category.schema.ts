import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, HydratedDocument } from "mongoose";

export type ServiceCategoryDocument = HydratedDocument<ServiceCategory>;

@Schema({ collection: "service_category" })
export class ServiceCategory extends Document {
  @Prop({ required: true })
  _id: string;

  @Prop({ unique: true, required: true })
  category: string;

  @Prop({ required: true, default: "" })
  iconName: string;

  @Prop({ required: false, default: [] })
  sub_category: [
    {
      _id: string;
      name: string;
    },
  ];
}

export const ServiceCategorySchema =
  SchemaFactory.createForClass(ServiceCategory);

export const ServiceCategoryModel = {
  name: ServiceCategory.name,
  schema: ServiceCategorySchema,
};
