import { Body, Controller, Post } from '@nestjs/common';
import { ApiBadRequestResponse, ApiCreatedResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { LocationService } from './location.service';
import { CreateDistrictDto, CreateTownDto } from './dto/create-town.dto';

@ApiTags("District and Town")
@Controller("location")
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  // @Post('/district')
  // @ApiOperation({ summary: "Add a new district" })
  // async createDistrict(@Body() createLocationDto: CreateDistrictDto) {
  //   return this.locationService.createDistrict(createLocationDto);
  // }

  @Post('/town')
  @ApiOperation({ summary: "Add a new town" })
  async createTown(@Body() createTownDto: CreateTownDto) {
    return this.locationService.createTown(createTownDto);
  }
}
