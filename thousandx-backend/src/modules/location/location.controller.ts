import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { LocationService } from './location.service';
import { CreateDistrictDto, CreateTownDto } from './dto/create-town.dto';

@ApiTags("Location")
@Controller("location")
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  // @Post("/district")
  // @ApiOperation({ summary: "Add a new district" })
  // async addDistrict(@Body() request: CreateDistrictDto) {
  //   return this.locationService.addDistrict(request);
  // }

  @Post("/town")
  @ApiOperation({ summary: "Add a new town" })
  async addTown(@Body() request: CreateTownDto) {
    return this.locationService.addTown(request);
  }

  @Get()
  @ApiOperation({ summary: "Get all district" })
  async findAllDistrict() {
    return this.locationService.findAllDistrict();
  }

  @Get(':district')
  @ApiOperation({ summary: "Get all city under specific district" })
  async findAllCity(@Param('district') district: string) {
    return this.locationService.findAllCity(district);
  }
}
