import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { ServiceCategoryService } from "./service-category.service";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";
import { ApiOperation, ApiTags } from "@nestjs/swagger";

@ApiTags("Service Category")
@Controller("service-category")
export class ServiceCategoryController {
  constructor(
    private readonly serviceCategoryService: ServiceCategoryService,
  ) {}

  @Get()
  @ApiOperation({ summary: "Get all main service categories" })
  async findMainCategories() {
    return this.serviceCategoryService.findMainCategories();
  }

  @Get(":category")
  @ApiOperation({ summary: "Get sub service categories" })
  async findSubCategory(@Param("category") category: string) {
    return this.serviceCategoryService.findSubCategory(category);
  }

  // @Post()
  // @ApiOperation({ summary: "Create new service category" })
  // async createCategory(@Body() createCategoryDto: CreateCategoryDto) {
  //   return this.serviceCategoryService.createCategory(createCategoryDto);
  // }

  // @Patch()
  // @ApiOperation({ summary: "Update existing service category" })
  // async updateCategory(@Body() updateCategoryDto: UpdateCategoryDto) {
  //   return this.serviceCategoryService.updateCategory(updateCategoryDto);
  // }
}
