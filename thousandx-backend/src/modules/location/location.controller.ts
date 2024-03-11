import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { LocationService } from './location.service';
import { CreateDistrictDto, CreateTownDto } from './dto/create-town.dto';

@ApiTags("Location")
@Controller("location")
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  @Post("/district")
  @ApiOperation({ summary: "Add a new district" })
  async createDistrict(@Body() createLocationDto: CreateDistrictDto) {
    return this.locationService.createDistrict(createLocationDto);
  }

  @Post("/town")
  @ApiOperation({ summary: "Add a new town" })
  async createTown(@Body() createTownDto: CreateTownDto) {
    return this.locationService.createTown(createTownDto);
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
