import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { BookingInvoiceService } from "./booking-invoice.service";
import { CreateInvoiceDto } from "./dto/create-invoice.dto";
import { BookingInvoice } from "../db-module/schemas/booking-invoice.schema";
import { UpdateInvoiceDto } from "./dto/update-invoice.dto";

@ApiTags("Booking-Invoice")
@Controller("booking/invoice")
export class BookingInvoiceController {
  constructor(private readonly bookingInvoiceService: BookingInvoiceService) {}

  @Post("create")
  @ApiOperation({ summary: "create new Invoice" })
  async createBooking(
    @Body()
    createInvoiceDto: CreateInvoiceDto,
  ): Promise<BookingInvoice> {
    return this.bookingInvoiceService.create(createInvoiceDto);
  }

  @Get("invoice-id/:id")
  @ApiOperation({ summary: "Get invoice by id" })
  async getBookingById(
    @Param("id")
    id: string,
  ): Promise<BookingInvoice> {
    return this.bookingInvoiceService.findById(id);
  }

  @Get("tasker/:id")
  @ApiOperation({ summary: "Get invoice by id" })
  async getInvoiceByIdWithoutPopulate(
    @Param("id")
    id: string,
  ): Promise<BookingInvoice> {
    return this.bookingInvoiceService.findByIdWithoutPopulate(id);
  }

  @Patch("update/:id")
  @ApiOperation({ summary: "Update invoice details" })
  async updateInvoiceDetails(
    @Param("id")
    id: string,
    @Body()
    request: UpdateInvoiceDto,
  ): Promise<BookingInvoice> {
    return this.bookingInvoiceService.updateInvoiceDetails(id, request);
  }

  @Get("total-revenue")
  @ApiOperation({ summary: "Get total revenue" })
  async getTotalRevenue(): Promise<number> {
    return this.bookingInvoiceService.getTotalRevenue();
  }

  @Get("daily-revenue")
  @ApiOperation({ summary: "Get daily revenue summary" })
  async getRevenueSummary(): Promise<Array<object>> {
    return this.bookingInvoiceService.getDailyRevenue();
  }
}
