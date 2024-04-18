import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { BookingInvoice, BookingInvoiceDocument } from '../db-module/schemas/bookingInvoice.schema';
import mongoose from 'mongoose';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { v4 as uuid } from "uuid";

@Injectable()
export class BookingInvoiceService {

    constructor(
        @InjectModel(BookingInvoice.name)
        private bookingInvoiceModel:mongoose.Model<BookingInvoiceDocument>
    ){}

    //create booking invoice
    async create(request:CreateInvoiceDto):Promise<BookingInvoice>{
        const newInvoice: BookingInvoice = {
            _id: uuid(),
            invoiceId: request.invoiceId,
            bookingID: request.bookingID,
            customerID: request.customerID,
            taskerID: request.taskerID,
            totalPrice: request.totalPrice,
            items: request.items
        };
        const createdInvoice = await this.bookingInvoiceModel.create(newInvoice);
        return createdInvoice.toJSON();
    }

    //get booking invoice by id
    async findById(id:string):Promise<BookingInvoice>{
        const Invoice = await this.bookingInvoiceModel.findById(id);
        return Invoice.toJSON();
    }

}
