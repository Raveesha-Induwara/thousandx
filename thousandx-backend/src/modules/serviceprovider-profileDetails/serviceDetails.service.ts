import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
// import { Booking, BookingDocument } from './schemas/booking.schema';
import * as mongoose from 'mongoose';
import { ServiceDetails, ServiceDetailsDocument } from './schemas/serviceDetails.schema';
import { ServiceDetailsDto } from './dto/serviceDetails.dto';
// import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class ServiceDetailsService {

    constructor(
        @InjectModel(ServiceDetails.name)
        private serviceDetailsModel: mongoose.Model<ServiceDetailsDocument>
    ){} 

    //get service details of a tasker by ID
    async getServiceDetailsById(_id:number): Promise<ServiceDetails>{
        const serviceDetails = await this.serviceDetailsModel.findById(_id);
        return serviceDetails;
    }

    //add service details for tasker profile
    async addServiceDetails(newServiceDetails:ServiceDetailsDto): Promise<ServiceDetails>{
        const addedServiceDetails = await this.serviceDetailsModel.create(newServiceDetails);
        return addedServiceDetails.save();
    }
    
    

}
