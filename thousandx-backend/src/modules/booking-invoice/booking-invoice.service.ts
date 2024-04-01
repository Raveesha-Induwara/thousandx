import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { BookingInvoice, BookingInvoiceDocument } from '../db-module/schemas/bookingInvoice.schema';
import mongoose from 'mongoose';
import { CreateInvoiceDto } from './dto/create-invoice.dto';

@Injectable()
export class BookingInvoiceService {

    constructor(
        @InjectModel(BookingInvoice.name)
        private bookingInvoiceModel:mongoose.Model<BookingInvoiceDocument>
    ){}

    //create booking invoice
    async create(createInvoiceDto:CreateInvoiceDto):Promise<BookingInvoice>{
    const createdInvoice = this.bookingInvoiceModel.create(createInvoiceDto);
    return createdInvoice;
    }

    //get booking invoice by id
    async findById(id:string):Promise<BookingInvoice>{
        const Booking = this.bookingInvoiceModel.findById(id);
        return Booking;
    }

}
