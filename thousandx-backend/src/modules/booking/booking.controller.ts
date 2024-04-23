import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { BookingService } from "./booking.service";
import { Booking } from "../db-module/schemas/booking.schema";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { CreateBookingDto } from "./dto/create-booking.dto";
import { UpdateBookingDto } from "./dto/update-booking.dto";

@ApiTags("Booking")
@Controller("bookings")
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Get("all")
  @ApiOperation({ summary: "Get all listed bookings" })
  async getAllBookings(): Promise<Booking[]> {
    return this.bookingService.findAll();
  }

  @Get("ongoing")
  @ApiOperation({ summary: "Get all listed Ongoing bookings" })
  async getAllOngoingBookings(): Promise<Booking[]> {
    return this.bookingService.findAllOngoing();
  }

  @Get("completed")
  @ApiOperation({ summary: "Get all listed Completed bookings" })
  async getAllCompletedBookings(): Promise<Booking[]> {
    return this.bookingService.findAllCompleted();
  }

  @Get("cancelled")
  @ApiOperation({ summary: "Get all listed Cancelled bookings" })
  async getAllCancelledBookings(): Promise<Booking[]> {
    return this.bookingService.findAllCancelled();
  }

  @Post("new")
  @ApiOperation({ summary: "create new booking" })
  async createBooking(
    @Body()
    createBookingDto: CreateBookingDto,
  ): Promise<Booking> {
    return this.bookingService.create(createBookingDto);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get booking by id" })
  async getBookingById(
    @Param("id")
    id: string,
  ): Promise<Booking> {
    return this.bookingService.findById(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update booking details" })
  async updateBookingDetails(
    @Param("id")
    id: string,
    @Body()
    request: UpdateBookingDto,
  ): Promise<Booking> {
    return this.bookingService.updateBookingDetails(id, request);
  }
  

  //tasker app

  @Get("ongoing/client/:id")
  @ApiOperation({ summary: "Get all listed Ongoing bookings of user to tasker app" })
  async getAllOngoingBookingsWithClient(
    @Param("id")
    id:string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllOngoingWithClient(id);
  }

  @Get("completed/client/:id")
  @ApiOperation({ summary: "Get all listed Completed bookings of user to tasker app" })
  async getAllCompletedBookingsWithClient(
    @Param("id")
    id:string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllCompletedWithClient(id);
  }

  @Get("cancelled/client/:id")
  @ApiOperation({ summary: "Get all listed Cancelled bookings" })
  async getAllCancelledBookingsWithClient(
    @Param("id")
    id:string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllCancelledWithClient(id);
  }

  @Get("client/:id")
  @ApiOperation({ summary: "Get booking by id with client details" })
  async getBookingByIdWithClient(
    @Param("id")
    id: string,
  ): Promise<Booking> {
    return this.bookingService.findByIdWithClient(id);
  }
}