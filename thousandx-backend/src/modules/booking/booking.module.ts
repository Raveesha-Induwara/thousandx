import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Booking, BookingSchema } from '../db-module/schemas/booking.schema';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';

@Module({
    imports:[
        MongooseModule.forFeature([{name:Booking.name,schema:BookingSchema}]),
],
    controllers:[BookingController],
    providers:[BookingService],
})
export class BookingModule {}
