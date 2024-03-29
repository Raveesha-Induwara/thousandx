import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CompletedOrder, CompletedOrderSchema } from './schemas/completedorder.schema';
import { CompletedOrderController } from './completedOrder.controller';
import { CompletedOrderService } from './completedOrder.service';

@Module({
    imports:[
        MongooseModule.forFeature([{name:CompletedOrder.name,schema:CompletedOrderSchema}]),
],
    controllers:[CompletedOrderController],
    providers:[CompletedOrderService],
})
export class CompletedOrderModule {}