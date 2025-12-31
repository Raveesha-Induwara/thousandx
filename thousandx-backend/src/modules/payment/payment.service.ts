import { Injectable } from "@nestjs/common";
import {
  Payments,
  PaymentsDocument,
} from "src/modules/db-module/schemas/payments.schema";
import mongoose from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import {
  CreatePaymentIntentDto,
  AddPaymentDto,
} from "./dto/create-paymentIntent.dto";
import Stripe from "stripe";
import { ConfigService } from "@nestjs/config";
import { v4 as uuid } from "uuid";

@Injectable()
export class PaymentService {
  private stripe: Stripe;

  constructor(
    private configService: ConfigService,
    @InjectModel(Payments.name)
    private paymentsModel: mongoose.Model<PaymentsDocument>,
  ) {
    const stripeSecretKey = this.configService.get<string>("STRIPE_SECRET_KEY");
    console.log("sectret key", stripeSecretKey);
    this.stripe = new Stripe(stripeSecretKey, {
      apiVersion: "2024-06-20",
    });
  }

  async createPaymentIntent(request: number) {
    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: request,
      currency: "lkr",
      automatic_payment_methods: {
        enabled: true,
      },
    });
    console.log(paymentIntent.client_secret);

    return {
      paymentIntent: paymentIntent.client_secret,
    };
  }

  async addNewPayment(request: AddPaymentDto): Promise<any> {
    var today = new Date();
    const todayDate = today.toISOString().split("T")[0];
    const currentTime = today.toLocaleTimeString("en-LK", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const newPayment: Payments = {
      _id: uuid(),
      booking_id: request.booking_id,
      invoice_id: request.invoice_id,
      amount: request.amount,
      paymentMethod: request.paymentMethod,
      date: todayDate,
      time: currentTime,
    };

    await this.paymentsModel.create(newPayment);
  }
}
