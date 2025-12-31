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

  @Get("/total-bookings")
  @ApiOperation({ summary: "Total bookings" })
  async getTotalBookings(): Promise<number> {
    return this.bookingService.getTotalBookings();
  }

  @Get("/status-count")
  @ApiOperation({ summary: "Get bookings count with status" })
  async getStatusCount(): Promise<any> {
    return this.bookingService.getStatusCount();
  }

  @Get("all")
  @ApiOperation({ summary: "Get all listed bookings" })
  async getAllBookings(): Promise<Booking[]> {
    return this.bookingService.findAll();
  }

  @Post("new")
  @ApiOperation({ summary: "create new booking" })
  async createBooking(
    @Body() createBookingDto: CreateBookingDto,
  ): Promise<Booking> {
    return this.bookingService.create(createBookingDto);
  }

  @Patch("update/:id")
  @ApiOperation({ summary: "Update booking details" })
  async updateBookingDetails(
    @Param("id") id: string,
    @Body() request: UpdateBookingDto,
  ): Promise<Booking> {
    return this.bookingService.updateBookingDetails(id, request);
  }

  //client app

  @Get("ongoing/client/accepted/:id")
  @ApiOperation({
    summary: "Get all listed Ongoing accepted bookings of user to client app",
  })
  async getAllOngoingBookingsWithTasker(
    @Param("id") id: string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllOngoingAcceptedWithTasker(id);
  }

  @Get("ongoing/client/pending/:id")
  @ApiOperation({
    summary: "Get all listed Ongoing pending bookings of user to client app",
  })
  async getAllOngoingPendingBookingsWithTasker(
    @Param("id") id: string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllOngoingPendingWithTasker(id);
  }

  @Get("completed/client/:id")
  @ApiOperation({
    summary: "Get all listed Completed bookings of user to client app",
  })
  async getAllCompletedBookingsWithTasker(
    @Param("id") id: string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllCompletedWithTasker(id);
  }

  @Get("cancelled/client/:id")
  @ApiOperation({ summary: "Get all listed Cancelled bookings" })
  async getAllCancelledBookingsWithTasker(
    @Param("id") id: string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllCancelledWithTasker(id);
  }

  @Get("client/:id")
  @ApiOperation({ summary: "Get booking by id" })
  async getBookingByIdWithTasker(@Param("id") id: string): Promise<Booking> {
    return this.bookingService.findByIdWithTasker(id);
  }

  //tasker app

  @Get("ongoing/tasker/requested/:id")
  @ApiOperation({
    summary: "Get all listed requested bookings of user to tasker app",
  })
  async getAllOngoingRequestedBookingsWithClient(
    @Param("id") id: string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllOngoingRequestedWithClient(id);
  }

  @Get("ongoing/tasker/accepted/:id")
  @ApiOperation({
    summary: "Get all listed Ongoing accepted bookings of user to tasker app",
  })
  async getAllOngoingAcceptedBookingsWithClient(
    @Param("id") id: string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllOngoingAcceptedWithClient(id);
  }

  @Get("completed/tasker/:id")
  @ApiOperation({
    summary: "Get all listed Completed bookings of user to tasker app",
  })
  async getAllCompletedBookingsWithClient(
    @Param("id") id: string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllCompletedWithClient(id);
  }

  @Get("cancelled/tasker/:id")
  @ApiOperation({ summary: "Get all listed Cancelled bookings" })
  async getAllCancelledBookingsWithClient(
    @Param("id") id: string,
  ): Promise<Booking[]> {
    return this.bookingService.findAllCancelledWithClient(id);
  }

  @Get("tasker/:id")
  @ApiOperation({ summary: "Get booking by id with client details" })
  async getBookingByIdWithClient(
    @Param("id")
    id: string,
  ): Promise<Booking> {
    return this.bookingService.findByIdWithClient(id);
  }

  @Get("accepted/tasker/:id/:date")
  @ApiOperation({ summary: "Get all accepted bookings by tasker id" })
  async getAcceptedBookings(
    @Param("id") id: string,
    @Param("date") date: string,
  ): Promise<Array<Booking>> {
    return this.bookingService.getAcceptedBookings(id, date);
  }

  @Get("ongoing/dates/tasker/:id")
  @ApiOperation({ summary: "Get all ongoing bookings dates" })
  async getOngoingBookingsDates(
    @Param("id") id: string,
  ): Promise<Array<String>> {
    return this.bookingService.getOngoingBookingsDates(id);
  }

  // admin panel
  @Get("/summary")
  @ApiOperation({
    summary: "Get bookings count with relevant service category",
  })
  async getBookingsSummary(): Promise<any> {
    return this.bookingService.getBookingsCount();
  }

  @Get("details")
  @ApiOperation({ summary: "Get all bookings details for admin panel" })
  async getAllBookingsDetails(): Promise<Array<object>> {
    return this.bookingService.getAllBookingsDetails();
  }
}
