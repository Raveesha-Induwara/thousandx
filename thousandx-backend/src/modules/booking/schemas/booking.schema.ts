import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Date } from "mongoose";
import { HydratedDocument } from "mongoose";

export type BookingDocument = HydratedDocument<Booking>;


@Schema({collection:'booking', })
export class Booking{

    @Prop({required:true})
    clientName:string;

    @Prop({required:true})
    taskerName:string;

    @Prop({required:true})
    serviceMainCategory:string;

    @Prop({required:true})
    serviceSubCategory:string;

    @Prop({required:true})
    jobDescription:string;

    @Prop({required:true})
    scheduledDate:string;

    @Prop({required:true})
    timeSlot:string;

    @Prop({required:true})
    clientAddress:string;

    @Prop({required:false})
    status:string;


}

export const BookingSchema = SchemaFactory.createForClass(Booking);