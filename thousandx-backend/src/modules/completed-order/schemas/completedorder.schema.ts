import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type CompletedOrderDocument = HydratedDocument<CompletedOrder>;

@Schema({collection:'completedOrder', })
export class CompletedOrder{
    @Prop({required:true})
    _id:number;

    @Prop({required:true})
    businessName:string;

    @Prop({required:true})
    date:string;

    @Prop({required:true})
    time:string;

    @Prop({required:true})
    serviceType:string;

    @Prop()
    myLocation:string;

    @Prop({required:true})
    taskerLocation:string;
}

export const CompletedOrderSchema = SchemaFactory.createForClass(CompletedOrder);