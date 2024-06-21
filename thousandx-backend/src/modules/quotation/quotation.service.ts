import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";

import {
  Quotation,
  QuotationDocument,
} from "../db-module/schemas/quotation.schema";
import { CreateQuotationDto } from "./dto/create-quotation.dto";
import { CounterService } from "../common/CounterService";
import { v4 as uuid } from "uuid";
import mongoose from "mongoose";
import { UpdateQuotationDto } from "./dto/update-quotation.dto";
import { Booking, BookingDocument } from "../db-module/schemas/booking.schema";

@Injectable()
export class QuotationService {
  constructor(
    @InjectModel(Quotation.name)
    private quotationModel: mongoose.Model<QuotationDocument>,

    @InjectModel(Booking.name)
    private bookingModel: mongoose.Model<BookingDocument>,

    private readonly counterService: CounterService,
  ) {}

  //create quotation
  async create(request: CreateQuotationDto): Promise<Quotation> {
    const nextId = await this.counterService.nextId(Quotation.name);
    var today = new Date();
    const quotationId =
      nextId.toString() +
      today.getFullYear().toString() +
      today.getMonth().toString() +
      today.getDate().toString();
    console.log(quotationId + "quotationId");
    const newQuotation: Quotation = {
      _id: uuid(),
      quotationID: quotationId,
      booking_id: request.booking_id,
      status: request.status,
      items: request.items,
      SubTotalPrice: request.SubTotalPrice,
      ServiceFee: request.ServiceFee,
      promoDiscount: request.promoDiscount,
      TotalPrice: request.TotalPrice,
    };

    const createdQuotation = await this.quotationModel.create(newQuotation);
    await this.bookingModel.findByIdAndUpdate(
      { _id: request.booking_id },
      { quotation_id: createdQuotation._id },
      { new: true },
    );
    return createdQuotation.toJSON();
  }

  //find quotation by id
  async findById(id: string): Promise<Quotation> {
    const quotation = await this.quotationModel.findById(id).exec();
    return quotation.toJSON();
  }

  //update quotation details
  async update(
    id: string,
    updateQuotationDto: UpdateQuotationDto,
  ): Promise<Quotation> {
    const updatedQuotation = await this.quotationModel.findByIdAndUpdate(
      { _id: id },
      updateQuotationDto,
      { new: true },
    );
    return updatedQuotation.toJSON();
  }
}
