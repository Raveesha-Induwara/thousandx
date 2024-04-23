import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Booking, BookingDocument } from "../db-module/schemas/booking.schema";
import * as mongoose from "mongoose";
import { CreateBookingDto } from "./dto/create-booking.dto";
import { UpdateBookingDto } from "./dto/update-booking.dto";
import { v4 as uuid } from "uuid";
import { CounterService } from "../common/CounterService";
import { Tasker, TaskerDocument } from "../db-module/schemas/tasker-user.schema";
import { Client, ClientDocument } from "../db-module/schemas/client-user.schema";

@Injectable()
export class BookingService {
  constructor(
    @InjectModel(Booking.name)
    private bookingModel: mongoose.Model<BookingDocument>,
    @InjectModel(Tasker.name)
    private taskerModel: mongoose.Model<TaskerDocument>,

    @InjectModel(Client.name)
    private clientModel:mongoose.Model<ClientDocument>,
    private readonly counterService: CounterService,
  ) {}

  //get all listed bookings
  async findAll(): Promise<Booking[]> {
    const bookings = await this.bookingModel.find().exec();
    return bookings.map((d) => d.toJSON());
  }



  //get all listed ongoing bookings
  async findAllOngoing(): Promise<Booking[]> {
    const bookings = await this.bookingModel
      .find({ status: "ongoing" })
      .populate("taskerID", "", this.taskerModel)
      .exec();
    return bookings.map((d) => d.toJSON());
  }

  //get all listed completed bookings
  async findAllCompleted(): Promise<Booking[]> {
    const bookings = await this.bookingModel
      .find({ status: "completed" })
      .populate("taskerID", "", this.taskerModel)
      .exec();
    return bookings.map((d) => d.toJSON());
  }

  //get all listed cancelled bookings
  async findAllCancelled(): Promise<Booking[]> {
    const bookings = await this.bookingModel
        .find({ status: "cancelled" })
        .populate("taskerID", "", this.taskerModel)
        .exec();
    return bookings.map((d) => d.toJSON());
  }

  async create(request: CreateBookingDto): Promise<Booking> {
    // generate invoice ID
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
    };
    const createdBooking = await this.bookingModel.create(newBooking);
    return createdBooking.toJSON();
  }

  async findById(id: string): Promise<Booking> {
    const Booking = await this.bookingModel.findOne({ _id: id }).populate(
      "taskerID",
      "",
      this.taskerModel,
    ).exec();
    return Booking.toJSON();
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


  
//Tasker App API
     //get all listed ongoing bookings
     async findAllOngoingWithClient(id:string): Promise<Booking[]> {
      const bookings = await this.bookingModel
        .find({ status: "ongoing",taskerID:id})
        .populate("clientID", "", this.clientModel)
        .exec();
      return bookings.map((d) => d.toJSON());
    }

     //get all listed completed bookings
     async findAllCompletedWithClient(id:string): Promise<Booking[]> {
      const bookings = await this.bookingModel
        .find({ status: "completed",taskerID:id})
        .populate("clientID", "", this.clientModel)
        .exec();
      return bookings.map((d) => d.toJSON());
    }

       //get all listed cancelled bookings
       async findAllCancelledWithClient(id:string): Promise<Booking[]> {
        const bookings = await this.bookingModel
          .find({ status: "cancelled",taskerID:id})
          .populate("clientID", "", this.clientModel)
          .exec();
        return bookings.map((d) => d.toJSON());
      }

      async findByIdWithClient(id: string): Promise<Booking> {
        const Booking = await this.bookingModel.findOne({ _id: id }).populate(
          "clientID",
          "",
          this.clientModel,
        ).exec();
        return Booking.toJSON();
      }
}


