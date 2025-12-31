import { Controller, Post, Body, Get, Param, Patch } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { QuotationService } from "./quotation.service";
import { CreateQuotationDto } from "./dto/create-quotation.dto";
import { Quotation } from "../db-module/schemas/quotation.schema";
import { UpdateQuotationDto } from "./dto/update-quotation.dto";

@ApiTags("Quotation")
@Controller("booking/quotation")
export class QuotationController {
  constructor(private readonly quotationService: QuotationService) {}

  @Post("create")
  @ApiOperation({ summary: "create new Quotation" })
  async createQuotation(
    @Body()
    createQuotationDto: CreateQuotationDto,
  ): Promise<Quotation> {
    return this.quotationService.create(createQuotationDto);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get quotation by id" })
  async getQuotationById(
    @Param("id")
    id: string,
  ): Promise<Quotation> {
    return this.quotationService.findById(id);
  }

  @Patch("update/:id")
  @ApiOperation({ summary: "Update quotation details" })
  async updateQuotationDetails(
    @Param("id")
    id: string,
    @Body()
    request: UpdateQuotationDto,
  ): Promise<Quotation> {
    return this.quotationService.update(id, request);
  }
}
