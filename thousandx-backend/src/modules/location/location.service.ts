import { BadRequestException, Injectable } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import {
  District,
  DistrictDocument,
} from "../db-module/schemas/district.schema";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Town, TownDocument } from "../db-module/schemas/town.schema";
import { CreateDistrictDto, CreateTownDto } from "./dto/create-town.dto";

@Injectable()
export class LocationService {
  constructor(
    @InjectModel(District.name)
    private readonly districtModel: Model<DistrictDocument>,
    @InjectModel(Town.name)
    private readonly townModel: Model<TownDocument>,
  ) {}

  // Add new district
  // async addDistrict(request: CreateDistrictDto): Promise<any> {
  //   const existingDistrict = await this.districtModel
  //     .findOne({
  //       districtName: request.districtName,
  //     })
  //     .exec();

  //   if (existingDistrict) {
  //     throw new BadRequestException("This district is already added.");
  //   }

  //   const district: District = {
  //     _id: uuid(),
  //     districtName: request.districtName,
  //   };

  //   const newDistrict = await this.districtModel.create(district);
  //   return newDistrict;
  // }

  // Add new town
  async addTown(request: CreateTownDto): Promise<Town> {
    const district = await this.districtModel.findOne({
      districtName: request.districtName,
    });
    if (!district) {
      throw new BadRequestException("Invalid district name");
    }

    const existingTown = await this.townModel.findOne({
      townName: request.townName,
    });
    if (existingTown) {
      throw new BadRequestException(`${request.townName} is already exists.`);
    }

    const town: Town = {
      _id: uuid(),
      districtName: request.districtName,
      townName: request.townName,
    };

    const newTown = await this.townModel.create(town);
    return newTown;
  }

  // Get all district
  async findAllDistrict(): Promise<Array<Object>> {
    return this.districtModel.find({}, { _id: 0, districtName: 1 }).exec();
  }

  // Get all towns under a specific district
  async findAllCity(district: string): Promise<Array<Object>> {
    if (district == "All") {
      return this.townModel.find({}, { _id: 0, townName: 1 }).exec();
    }
    return this.townModel
      .find({ districtName: district }, { _id: 1, townName: 1 })
      .exec();
  }
}
