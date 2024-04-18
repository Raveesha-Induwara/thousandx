import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { BookingService } from './booking.service';
import { Booking } from '../db-module/schemas/booking.schema';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

@ApiTags('Booking')
@Controller('bookings')
export class BookingController {

    constructor(private readonly bookingService:BookingService){}

    @Get('all')
    @ApiOperation({summary:'Get all listed bookings'})
    async getAllBookings():Promise<Booking[]>{
         return this.bookingService.findAll();
    }

    @Get('ongoing')
    @ApiOperation({summary:'Get all listed Ongoing bookings'})
    async getAllOngoingBookings():Promise<Booking[]>{
         return this.bookingService.findAllOngoing();
    }

    @Get('completed')
    @ApiOperation({summary:'Get all listed Completed bookings'})
    async getAllCompletedBookings():Promise<Booking[]>{
         return this.bookingService.findAllCompleted();
    }

    @Get('cancelled')
    @ApiOperation({summary:'Get all listed Cancelled bookings'})
    async getAllCancelledBookings():Promise<Booking[]>{
         return this.bookingService.findAllCancelled();
    }

    @Post('new')
    @ApiOperation({summary:'create new booking'})
    async createBooking(
        @Body()
        createBookingDto:CreateBookingDto
    ):Promise<Booking>{
        return this.bookingService.create(createBookingDto);
    }

    @Get(':id')
    @ApiOperation({summary:'Get booking by id'})
    async getBookingById(
        @Param('id')
        id:string,
    ):Promise<Booking>{
         return this.bookingService.findById(id);
    }

    @Patch(':id')
    @ApiOperation({summary:'Update booking details'})
    async updateBookingById(
     @Param('id')
     id:string,
     @Body()
     updateBookingDto:UpdateBookingDto
     ):Promise<Booking>{
     return this.bookingService.updateById(id,updateBookingDto);
     }
     

}
