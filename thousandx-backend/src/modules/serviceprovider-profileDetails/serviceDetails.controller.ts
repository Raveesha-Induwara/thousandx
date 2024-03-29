import { Body, Controller, Get, Param, Post } from '@nestjs/common';
// import { BookingService } from './booking.service';
import { ServiceDetails } from './schemas/serviceDetails.schema';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ServiceDetailsService } from './serviceDetails.service';
import { ServiceDetailsDto } from './dto/serviceDetails.dto';
// import { CreateBookingDto } from './dto/create-booking.dto';

@ApiTags('ServiceDetails')
@Controller('serviceDetails')
export class ServiceDetailsController {

    constructor(private readonly serviceDetailsService:ServiceDetailsService){}

    @Get(':_id')
    @ApiOperation({summary:'Get Service Details of Tasker by ID'})
    async getServiceDetailsById(@Param('_id') _id:number):Promise<ServiceDetails>{
        return this.serviceDetailsService.getServiceDetailsById(_id);
    }

    @Post()
    @ApiOperation({summary:'Post new service details for tasker profile'})
    async addServiceDetails(@Body() serviceDetails:ServiceDetailsDto):Promise<ServiceDetails>{
        return this.serviceDetailsService.addServiceDetails(serviceDetails);
    }
    

    



    


}
