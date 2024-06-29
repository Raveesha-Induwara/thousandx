import {Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaymentService } from './payment.service';
import { CreatePaymentIntentDto, AddPaymentDto } from './dto/create-paymentIntent.dto';
import { Payments } from '../db-module/schemas/payments.schema';


@ApiTags("Payments")
@Controller("payments")
export class PaymentController {
    constructor (private readonly paymentService : PaymentService) {}

    @Post()
    @ApiOperation({summary: 'Create a payment Intent'})
    async createPaymentIntent(@Body() request: CreatePaymentIntentDto) : Promise<any> {
        console.log("amount", request)
        return this.paymentService.createPaymentIntent(parseInt(request.amount.toString(),10))
    }

    @Post("new-payment")
    @ApiOperation({ summary: "add new payment" })
    async addNewPayment(
      @Body() addPaymentDto: AddPaymentDto,
    ): Promise<Payments> {
      return this.paymentService.addNewPayment(addPaymentDto);
    }
}