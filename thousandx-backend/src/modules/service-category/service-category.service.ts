import { BadRequestException, Injectable } from "@nestjs/common";
import {
  ServiceCategory,
  ServiceCategoryDocument,
} from "./schema/service.schema";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { CreateCategoryDto } from "./dto/create-category.dto";
// import { CreateCategoryDto } from "./dto/create-category.dto";
// import { UpdateCategoryDto } from "./dto/update-category.dto";
// import { promises } from "fs";

@Injectable()
export class ServiceCategoryService {
  constructor(
    @InjectModel(ServiceCategory.name)
    private readonly serviceCategoryModel: Model<ServiceCategoryDocument>,
  ) {}

  // Get all main service categories
  async findMainCategories(): Promise<Array<Object>> {
    // select category_id, category and iconName fields from all documents
    return this.serviceCategoryModel
      .find({}, { _id: 0, category_id: 1, category: 1, iconName: 1 })
      .exec();
  }

  // Get sub categories for relevant service category
  async findSubCategory(category: string): Promise<Array<Object>> {
    const selectedCategory = await this.serviceCategoryModel.findOne({
      category: category,
    });
    return selectedCategory.sub_category;
  }

  // // add new service category
  async createCategory(
    createCategoryDto: CreateCategoryDto,
  ): Promise<ServiceCategory> {
    const category = await this.serviceCategoryModel.findOne({
      category: createCategoryDto.category,
    });
    if (category) {
      throw new BadRequestException(`${category.category} is already exists`);
    }

    const createdCategory =
      await this.serviceCategoryModel.create(createCategoryDto);
    return createdCategory.save();
  }

  // // update service category details
  // async updateCategory(
  //   updateCategoryDto: UpdateCategoryDto,
  // ): Promise<ServiceCategory> {
  //   const category = await this.serviceCategoryModel.findOne({
  //     category: updateCategoryDto.category,
  //   });

  //   if (!category) {
  //     throw new BadRequestException(`${category.category} is not exists`);
  //   }

  //   const updatedCategory = await this.serviceCategoryModel
  //     .findByIdAndUpdate(category.id, updateCategoryDto, { new: true })
  //     .exec();
  //   return updatedCategory;
  // }
}
