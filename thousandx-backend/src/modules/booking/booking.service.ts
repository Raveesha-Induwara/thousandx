import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Booking, BookingDocument } from "../db-module/schemas/booking.schema";
import * as mongoose from "mongoose";
import { CreateBookingDto } from "./dto/create-booking.dto";
import { UpdateBookingDto } from "./dto/update-booking.dto";
import { v4 as uuid } from "uuid";
import { CounterService } from "../common/CounterService";
import {
  Tasker,
  TaskerDocument,
} from "../db-module/schemas/tasker-user.schema";
import {
  Client,
  ClientDocument,
} from "../db-module/schemas/client-user.schema";
import {
  Quotation,
  QuotationDocument,
} from "../db-module/schemas/quotation.schema";
import {
  BookingInvoice,
  BookingInvoiceDocument,
} from "../db-module/schemas/booking-invoice.schema";

@Injectable()
export class BookingService {
  constructor(
    @InjectModel(Booking.name)
    private bookingModel: mongoose.Model<BookingDocument>,
    @InjectModel(Quotation.name)
    private quotationModel: mongoose.Model<QuotationDocument>,
    @InjectModel(BookingInvoice.name)
    private invoiceModel: mongoose.Model<BookingInvoiceDocument>,
    @InjectModel(Tasker.name)
    private taskerModel: mongoose.Model<TaskerDocument>,
    @InjectModel(Client.name)
    private clientModel: mongoose.Model<ClientDocument>,
    private readonly counterService: CounterService,
  ) {}

  //get all listed bookings
  async findAll(): Promise<Booking[]> {
    const bookings = await this.bookingModel.find().exec();
    return bookings.map((d) => d.toJSON());
  }

  async create(request: CreateBookingDto): Promise<Booking> {
    // generate booking ID
    const nextId = await this.counterService.nextId(Booking.name);
    var today = new Date();
    const bookingId =
      nextId.toString() +
      today.getFullYear().toString() +
      today.getMonth().toString() +
      today.getDate().toString();

    const newBooking: Booking = {
      _id: uuid(),
      bookingID: bookingId,
      clientID: request.clientID,
      taskerID: request.taskerID,
      jobDescription: request.jobDescription,
      scheduledDate: request.scheduledDate,
      timeSlot: request.timeSlot,
      clientAddress: request.clientAddress,
      status: request.status,
      paymentMethod: request.paymentMethod,
      isAccepted: request.isAccepted,
    };
    console.log(newBooking);
    const createdBooking = await this.bookingModel.create(newBooking);
    return createdBooking.toJSON();
  }

  async updateBookingDetails(
    id: string,
    updateBookingDto: UpdateBookingDto,
  ): Promise<Booking> {
    const updatedBooking = await this.bookingModel
      .findByIdAndUpdate({ _id: id }, updateBookingDto, { new: true })
      .exec();
    return updatedBooking.toJSON();
  }

  //client App
  //get all listed ongoing accepted bookings with tasker document
  async findAllOngoingAcceptedWithTasker(id: string): Promise<Booking[]> {
    const bookings = await this.bookingModel
      .find({ status: "ongoing", clientID: id, isAccepted: true })
      .populate("taskerID", "", this.taskerModel)
      .exec();
    return bookings.map((d) => d.toJSON());
  }

  //get all listed ongoing pending bookings with tasker document
  async findAllOngoingPendingWithTasker(id: string): Promise<Booking[]> {
    const bookings = await this.bookingModel
      .find({ status: "ongoing", clientID: id, isAccepted: false })
      .populate("taskerID", "", this.taskerModel)
      .exec();
    return bookings.map((d) => d.toJSON());
  }

  //get all listed completed bookings with tasker document
  async findAllCompletedWithTasker(id: string): Promise<Booking[]> {
    const bookings = await this.bookingModel
      .find({ status: "completed", clientID: id })
      .populate("taskerID", "", this.taskerModel)
      .exec();
    return bookings.map((d) => d.toJSON());
  }

  //get all listed cancelled bookings
  async findAllCancelledWithTasker(id: string): Promise<Booking[]> {
    const bookings = await this.bookingModel
      .find({ status: "cancelled", clientID: id })
      .populate("taskerID", "", this.taskerModel)
      .exec();
    return bookings.map((d) => d.toJSON());
  }

  async findByIdWithTasker(id: string): Promise<Booking> {
    const Booking = await this.bookingModel
      .findOne({ _id: id })
      .populate("taskerID", "", this.taskerModel)
      .populate("quotation_id", "", this.quotationModel)
      .populate("invoiceID", "", this.invoiceModel)
      .exec();
    return Booking.toJSON();
  }

  //Tasker App API
  //get all listed ongoing booking requests
  async findAllOngoingRequestedWithClient(id: string): Promise<Booking[]> {
    const bookings = await this.bookingModel
      .find({ status: "ongoing", taskerID: id, isAccepted: false })
      .populate("clientID", "", this.clientModel)
      .exec();

    return bookings.map((d) => d.toJSON());
  }

  //get all listed ongoing accepted bookings
  async findAllOngoingAcceptedWithClient(id: string): Promise<Booking[]> {
    const bookings = await this.bookingModel
      .find({ status: "ongoing", taskerID: id, isAccepted: true })
      .populate("clientID", "", this.clientModel)
      .exec();
    return bookings.map((d) => d.toJSON());
  }

  //get all listed completed bookings
  async findAllCompletedWithClient(id: string): Promise<Booking[]> {
    const bookings = await this.bookingModel
      .find({ status: "completed", taskerID: id })
      .populate("clientID", "", this.clientModel)
      .exec();
    console.log(bookings);
    return bookings.map((d) => d.toJSON());
  }

  //get all listed cancelled bookings
  async findAllCancelledWithClient(id: string): Promise<Booking[]> {
    const bookings = await this.bookingModel
      .find({ status: "cancelled", taskerID: id })
      .populate("clientID", "", this.clientModel)
      .exec();
    return bookings.map((d) => d.toJSON());
  }

  async findByIdWithClient(id: string): Promise<Booking> {
    const Booking = await this.bookingModel
      .findOne({ _id: id })
      .populate("clientID", "", this.clientModel)
      .populate("quotation_id", "", this.quotationModel)
      .populate("invoiceID", "", this.invoiceModel)
      .exec();
    return Booking.toJSON();
  }

  async getAcceptedBookings(id: string, date: string): Promise<Array<Booking>> {
    const bookings = await this.bookingModel
      .find({
        taskerID: id,
        isAccepted: true,
        scheduledDate: date,
        status: "ongoing",
      })
      .populate("clientID", "", this.clientModel)
      .exec();
    return bookings.map((d) => d.toJSON());
  }

  //get all listed ongoing bookings schedule date
  async getOngoingBookingsDates(id: string): Promise<Array<String>> {
    const bookings = await this.bookingModel
      .find(
        { taskerID: id, status: "ongoing", isAccepted: true },
        { _id: 0, scheduledDate: 1 },
      )
      .exec();
    return bookings.map((d) => d.toJSON());
  }
}
