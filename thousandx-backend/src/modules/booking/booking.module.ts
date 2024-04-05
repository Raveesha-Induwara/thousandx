import { Module } from '@nestjs/common';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { DbModule } from '../db-module/db.module';

@Module({
    imports:[DbModule],
    controllers:[BookingController],
    providers:[BookingService],
})
export class BookingModule {}
