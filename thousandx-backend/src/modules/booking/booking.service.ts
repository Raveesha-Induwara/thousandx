import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Booking, BookingDocument } from '../db-module/schemas/booking.schema';
import * as mongoose from 'mongoose';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { v4 as uuid } from "uuid";

@Injectable()
export class BookingService {

    constructor(
        @InjectModel(Booking.name)
        private bookingModel: mongoose.Model<BookingDocument>
    ){} 
    
     //get all listed bookings
    async findAll(): Promise<Booking[]>{
        const bookings = await this.bookingModel.find().exec()
        return bookings.map((d)=>d.toJSON());
    }
     //get all listed ongoing bookings
    async findAllOngoing(): Promise<Booking[]>{
        const bookings = await this.bookingModel.find({status:'ongoing'}).exec()
        return bookings.map((d)=>d.toJSON());
    }

     //get all listed completed bookings
     async findAllCompleted(): Promise<Booking[]>{
        const bookings = await this.bookingModel.find({status:'completed'}).exec()
        return bookings.map((d)=>d.toJSON());
    }

       //get all listed cancelled bookings
       async findAllCancelled(): Promise<Booking[]>{
        const bookings = await this.bookingModel.find({status:'cancelled'}).exec()
        return bookings.map((d)=>d.toJSON());
    }

    async create(request:CreateBookingDto):Promise<Booking>{
        const newBooking: Booking = {
            _id: uuid(),
            clientName:request.clientName,
            taskerName:request.taskerName,
            serviceMainCategory: request.serviceMainCategory,
            serviceSubCategory: request.serviceSubCategory,
            jobDescription: request.scheduledDate,
            scheduledDate: request.scheduledDate,
            timeSlot: request.timeSlot,
            clientAddress: request.clientAddress,
            status: request.status
        };
        const createdBooking = await this.bookingModel.create(newBooking);
        return createdBooking.toJSON();
    }

    async findById(id:string):Promise<Booking>{
        const Booking = await this.bookingModel.findById(id);
        return Booking.toJSON();
    }

    async updateById(userid:string,updateBookingDto:UpdateBookingDto):Promise<Booking>{
     const updatedBooking = await this.bookingModel.findByIdAndUpdate(userid,updateBookingDto,{new:true}).exec();
     return updatedBooking.toJSON();
    }

}
