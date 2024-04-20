import { Module } from '@nestjs/common';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { DbModule } from '../db-module/db.module';
import { CounterService } from '../common/CounterService';

@Module({
    imports:[DbModule],
    controllers:[BookingController],
    providers:[BookingService, CounterService],
})
export class BookingModule {}
