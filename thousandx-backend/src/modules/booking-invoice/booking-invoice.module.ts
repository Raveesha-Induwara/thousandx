import { Module } from '@nestjs/common';
import { BookingInvoiceController } from './booking-invoice.controller';
import { BookingInvoiceService } from './booking-invoice.service';
import { CounterService } from '../common/CounterService';
import { DbModule } from '../db-module/db.module';

@Module({
    imports:[DbModule],
    controllers:[BookingInvoiceController],
    providers:[BookingInvoiceService,CounterService],
})
export class BookingInvoiceModule {}
