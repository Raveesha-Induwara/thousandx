import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BookingInvoice, BookingInvoiceItem, BookingInvoiceItemSchema, BookingInvoiceSchema } from '../db-module/schemas/bookingInvoice.schema';
import { BookingInvoiceController } from './booking-invoice.controller';
import { BookingInvoiceService } from './booking-invoice.service';

@Module({
    imports:[
        MongooseModule.forFeature([
            {name:BookingInvoice.name,schema:BookingInvoiceSchema},
            // {name:BookingInvoiceItem.name,schema:BookingInvoiceItemSchema}
        ])
    ],
    controllers:[BookingInvoiceController],
    providers:[BookingInvoiceService],
})
export class BookingInvoiceModule {}
