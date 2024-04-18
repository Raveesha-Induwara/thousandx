import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { ServiceCategoryService } from "./service-category.service";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";

@ApiTags("Service Category")
@Controller("service-category")
export class ServiceCategoryController {
  constructor(
    private readonly serviceCategoryService: ServiceCategoryService,
  ) {}

  @Get()
  @ApiOperation({ summary: "Get all main service categories" })
  async findMainCategories(): Promise<any> {
    return this.serviceCategoryService.findMainCategories();
  }

  @Get(":category")
  @ApiOperation({ summary: "Get sub service categories under main category" })
  async findSubCategory(@Param("category") request: string) {
    return this.serviceCategoryService.findSubCategory(request);
  }

  @Post()
  @ApiOperation({ summary: "Add new service category" })
  async createCategory(@Body() request: CreateCategoryDto) {
    return this.serviceCategoryService.addCategory(request);
  }

  @Patch()
  @ApiOperation({ summary: "Update existing service category" })
  async updateCategory(@Body() request: UpdateCategoryDto) {
    return this.serviceCategoryService.updateCategory(request);
  }
}
