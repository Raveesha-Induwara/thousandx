import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ServiceDetails, ServiceDetailsSchema } from './schemas/serviceDetails.schema';
import { ServiceDetailsController } from './serviceDetails.controller';
import { ServiceDetailsService } from './serviceDetails.service';
@Module({
    imports:[
        MongooseModule.forFeature([{name:ServiceDetails.name,schema:ServiceDetailsSchema}]),
],
    controllers:[ServiceDetailsController],
    providers:[ServiceDetailsService],
})
export class ServiceDetailsModule {}
