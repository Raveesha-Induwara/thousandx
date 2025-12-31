import { Module } from "@nestjs/common";
import { QuotationController } from "./quotation.controller";
import { QuotationService } from "./quotation.service";
import { DbModule } from "../db-module/db.module";
import { CounterService } from "../common/CounterService";

@Module({
    imports:[DbModule],
    providers:[QuotationService,CounterService],
    controllers:[QuotationController]
})
export class QuotationModule {}