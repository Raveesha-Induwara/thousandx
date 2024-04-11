import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CompletedOrder } from './schemas/completedorder.schema';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CompletedOrderDto } from './dto/completedorder.dto';
import { CompletedOrderService } from './completedOrder.service';

@ApiTags('CompletedOrder')
@Controller('completedOrder')

export class CompletedOrderController{

    constructor (private readonly completedOrderService:CompletedOrderService){}
    
    @Get(':_id')
    @ApiOperation({summary:'Get completed oreder details by Id'})
    async getCompletedOrderDetailsById(@Param('_id') _id:number):Promise<CompletedOrder>{
        return this.completedOrderService.getCompletedOrderDetailsById(_id);
    }

    @Post()
    @ApiOperation({summary:'Post new completed order details'})
    async createCompletedOrder(@Body() completedOrder:CompletedOrderDto):Promise<CompletedOrder>{
        return this.completedOrderService.createCompletedOrder(completedOrder);
    }
}