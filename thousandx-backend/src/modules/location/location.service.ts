import { BadRequestException, Injectable } from "@nestjs/common";
import { District, DistrictDocument } from "./schemas/district.schema";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Town, TownDocument } from "./schemas/town.schema";
import { CreateDistrictDto, CreateTownDto } from "./dto/create-town.dto";

@Injectable()
export class LocationService {
  constructor(
    @InjectModel(District.name)
    private readonly districtModel: Model<DistrictDocument>,
    @InjectModel(Town.name)
    private readonly townModel: Model<TownDocument>,
  ) {}

  // Add new district data to DB
  async createDistrict(
    createDistrictDto: CreateDistrictDto,
  ): Promise<District> {
    const district = await this.districtModel.findOne({
      districtName: createDistrictDto.districtName,
    });
    if (district) {
      throw new BadRequestException("This district is already added.");
    }

    const createdDistrict = await this.districtModel.create(createDistrictDto);
    return createdDistrict.save();
  }

  // Add new town to DB
  async createTown(createTownDto: CreateTownDto): Promise<Town> {
    const district = await this.districtModel.findOne({
      districtName: createTownDto.districtName,
    });
    if (!district) {
      throw new BadRequestException("Invalid district name");
    }

    const town = await this.townModel.findOne({
      townName: createTownDto.townName,
    });
    if (town) {
      throw new BadRequestException(
        `${createTownDto.townName} is already exists.`,
      );
    }
    const createdTown = await this.townModel.create(createTownDto);
    return createdTown.save();
  }

  // Get all district
  async findAllDistrict(): Promise<Array<Object>> {
    return this.districtModel
      .find({}, { _id: 0, districtID: 1, districtName: 1 })
      .exec();
  }

  // Get all towns under a specific district
  async findAllCity(district: string) { //}: Promise<Array<Object>> {
    if(district == "All"){
      return this.townModel.find({}, { _id: 0, townName: 1 }).exec();
    }
    return this.townModel
      .find({ districtName: district }, { _id: 0, townName: 1 })
      .exec();
  }
}
