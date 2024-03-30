import { Module } from "@nestjs/common";
import { ServiceCategoryController } from "./service-category.controller";
import { ServiceCategoryService } from "./service-category.service";
import { DbModule } from "../db-module/db.module";

@Module({
  imports: [DbModule],
  controllers: [ServiceCategoryController],
  providers: [ServiceCategoryService],
})
export class ServiceCategoryModule {}
