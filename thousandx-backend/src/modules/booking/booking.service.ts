import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Booking, BookingDocument } from '../db-module/schemas/booking.schema';
import * as mongoose from 'mongoose';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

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

    async create(createBookingDto:CreateBookingDto):Promise<Booking>{
        const createdBooking = await this.bookingModel.create(createBookingDto);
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
