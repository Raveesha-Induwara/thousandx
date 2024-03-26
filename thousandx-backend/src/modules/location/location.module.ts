import { Module } from "@nestjs/common";
import { LocationController } from "./location.controller";
import { LocationService } from "./location.service";
import { DbModule } from "../db-module/db.module";

@Module({
  imports: [DbModule],
  controllers: [LocationController],
  providers: [LocationService],
})
export class LocationModule {}
