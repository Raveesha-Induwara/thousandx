import { BadRequestException, Injectable } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import {
  ServiceCategory,
  ServiceCategoryDocument,
} from "../db-module/schemas/service-category.schema";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";

@Injectable()
export class ServiceCategoryService {
  constructor(
    @InjectModel(ServiceCategory.name)
    private readonly serviceCategoryModel: Model<ServiceCategoryDocument>,
  ) {}

  // Get all main service categories
  async findMainCategories(): Promise<any> {
    const categoryDocs = await this.serviceCategoryModel
      .find({}, { _id: 1, category: 1, iconName: 1 })
      .exec();
    return categoryDocs.map((d) => d.toJSON());
  }

  // Get sub categories for relevant service category
  async findSubCategory(request: string): Promise<Array<Object>> {
    const selectedCategory = await this.serviceCategoryModel.findOne({
      category: request,
    });
    return selectedCategory.sub_category;
  }

  // add new service category
  async addCategory(request: CreateCategoryDto): Promise<string> {
    const category = await this.serviceCategoryModel.findOne({
      category: request.category,
    });
    if (category) {
      throw new BadRequestException(`${category.category} is already exists`);
    }

    const newCategory: ServiceCategory = {
      _id: uuid(),
      category: request.category,
      iconName: request.iconName,
      sub_category: request.subCategory,
    };

    await this.serviceCategoryModel.create(newCategory);
    return "SUCCESS";
  }

  // update service category details
  async updateCategory(request: UpdateCategoryDto): Promise<ServiceCategory> {
    const category = await this.serviceCategoryModel.findOne({
      category: request.category,
    });

    if (!category) {
      throw new BadRequestException(`${category.category} is not exists`);
    }

    const updatedCategory = await this.serviceCategoryModel
      .findByIdAndUpdate(category._id, request, { new: true })
      .exec();
    return updatedCategory;
  }
}
