import { Module } from "@nestjs/common";
import { LocationController } from "./location.controller";
import { LocationService } from "./location.service";
import { MongooseModule } from "@nestjs/mongoose";
import { District, DistrictSchema } from "./schemas/district.schema";
import { Town, TownSchema } from "./schemas/town.schema";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: District.name, schema: DistrictSchema },
      {name: Town.name, schema: TownSchema },
    ]),
  ],
  controllers: [LocationController],
  providers: [LocationService],
})
export class LocationModule {}
