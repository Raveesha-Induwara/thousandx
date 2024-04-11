import { Injectable } from '@nestjs/common';
import * as mongoose from 'mongoose';
import { CompletedOrder, CompletedOrderDocument } from './schemas/completedorder.schema';
import { CompletedOrderDto } from './dto/completedorder.dto';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class CompletedOrderService{

    constructor(
        @InjectModel(CompletedOrder.name)
        private completedorderModel: mongoose.Model<CompletedOrderDocument>
    ){}

    //get completed oreder details by Id
    async getCompletedOrderDetailsById(_id:number):Promise<CompletedOrder>{
        const completedOrderDetails = await this.completedorderModel.findById(_id);
        return completedOrderDetails;
    }

    //add new completed order details
    async createCompletedOrder(newCompletedorder:CompletedOrderDto):Promise<CompletedOrder>{
        const completedOrderDetails = await this.completedorderModel.create(newCompletedorder);
        return completedOrderDetails.save();
    }
    
}