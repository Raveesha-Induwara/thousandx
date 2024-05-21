import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { BookingInvoice, BookingInvoiceDocument } from '../db-module/schemas/booking-invoice.schema';
import mongoose from 'mongoose';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { v4 as uuid } from "uuid";
import { Tasker, TaskerDocument } from '../db-module/schemas/tasker-user.schema';
import { Client, ClientDocument } from '../db-module/schemas/client-user.schema';
import { Booking,BookingDocument } from '../db-module/schemas/booking.schema';
import { CounterService } from '../common/CounterService';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

@Injectable()
export class BookingInvoiceService {

    constructor(
        @InjectModel(Booking.name)
        private bookingModel:mongoose.Model<BookingDocument>,

        @InjectModel(BookingInvoice.name)
        private bookingInvoiceModel:mongoose.Model<BookingInvoiceDocument>,

        @InjectModel(Tasker.name)
        private taskerModel: mongoose.Model<TaskerDocument>,
    
        @InjectModel(Client.name)
        private clientModel:mongoose.Model<ClientDocument>,

        private readonly counterService: CounterService,
    ){}

    //calculate service fee
    calculateServiceFee(subTotalPrice:number):number{
        return subTotalPrice * 0.1;
    }

    //calculate total price
    calculateTotalPrice(subTotalPrice:number,serviceFee:number,promoDiscount:number):number{
        return subTotalPrice + serviceFee - promoDiscount;
    }

    //calculate promo discount
    calculatePromoDiscount():number{
        // if(promoCode === "NEWUSER"){
        //     return subTotalPrice * 0.1;
        // }
        return 0;
    }

    //create booking invoice
    async create(request:CreateInvoiceDto):Promise<BookingInvoice>{


   // generate invoice ID
    const nextId = await this.counterService.nextId(BookingInvoice.name);
    var today = new Date();
    const invoiceId =
      nextId.toString() +
      today.getFullYear().toString() +
      today.getMonth().toString() +
      today.getDate().toString();

     
        const newInvoice: BookingInvoice = {
            _id: uuid(),
            invoiceID:invoiceId,
            bookingID: request.bookingID,
            customerID: request.customerID,
            taskerID: request.taskerID,
            subTotalPrice: request.subTotalPrice,
            promoDiscount: this.calculatePromoDiscount(),
            serviceFee: this.calculateServiceFee(request.subTotalPrice),
            totalPrice:request.subTotalPrice +this.calculateServiceFee(request.subTotalPrice)   - this.calculatePromoDiscount(),
            items: request.items
        };
        console.log(newInvoice);
        const createdInvoice = await this.bookingInvoiceModel.create(newInvoice);
        await this.bookingModel.findByIdAndUpdate(request.bookingID,{invoiceID:newInvoice._id}).exec();
        return createdInvoice.toJSON();
    }

    //get booking invoice by id
    async findById(id:string):Promise<BookingInvoice>{
        const Invoice = await this.bookingInvoiceModel.findById(id)
        .populate("taskerID", "", this.taskerModel)
        .populate("customerID", "", this.clientModel)
        .populate("bookingID", "", this.bookingModel);
        return Invoice.toJSON();
    }

       //get booking invoice by id without populate
       async findByIdWithoutPopulate(id:string):Promise<BookingInvoice>{
        const Invoice = await this.bookingInvoiceModel.findById(id).exec();
        return Invoice.toJSON();
    }

    //update booking invoice details
    async updateInvoiceDetails(
        id:string,
        updateInvoiceDto:UpdateInvoiceDto
    ):Promise<BookingInvoice>{
        const updatedInvoice = await this.bookingInvoiceModel
        .findByIdAndUpdate({_id:id},updateInvoiceDto,{new:true}).exec();
        return updatedInvoice.toJSON();
}
}
