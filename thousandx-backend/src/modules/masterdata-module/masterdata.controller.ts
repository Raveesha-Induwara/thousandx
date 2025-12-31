import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { MasterdataService } from "./masterdata.service";
import { ApiBody, ApiOperation } from "@nestjs/swagger";
import { MasterDataCreateRequestDto, MasterDataDto } from "./masterdata.dto";
import { Public } from "../auth/decorators/public.decorator";

@Controller("master-data")
export class MasterdataController {
  constructor(private readonly masterDataService: MasterdataService) {}

  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: MasterDataCreateRequestDto })
  @Post()
  @ApiOperation({
    description: "Create master data",
    summary: "Create master data",
  })
  async createMasterData(
    @Body() request: MasterDataCreateRequestDto,
  ): Promise<MasterDataDto> {
    return this.masterDataService.createMasterData(request);
  }

  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiBody({ type: MasterDataDto })
  @Patch(":id")
  @ApiOperation({
    description: "Update master data",
    summary: "Update master data",
  })
  async updateMasterData(
    @Body() request: MasterDataDto,
    @Param("id") id: string,
  ): Promise<MasterDataDto> {
    return this.masterDataService.updateMasterData(id, request);
  }

  @Public()
  @HttpCode(HttpStatus.OK)
  @Get()
  @ApiOperation({
    description: "Search master data",
    summary: "Search master data",
  })
  async getMasterData(
    @Query("type") type: string,
    @Query("page") page?: number,
    @Query("limit") limit?: number,
    @Query("search") search?: string,
    @Query("sortColumn") sortColumn?: string,
    @Query("sortDirection") sortDirection?: string,
  ): Promise<MasterDataDto[]> {
    return this.masterDataService.searchMasterData(
      type,
      page ?? 1,
      limit ?? 10,
      search,
      sortColumn,
      sortDirection,
    );
  }

  @Public()
  @HttpCode(HttpStatus.OK)
  @Get("all/:type")
  @ApiOperation({
    description: "Search master data",
    summary: "Search master data",
  })
  async getAll(@Param("type") type: string): Promise<MasterDataDto[]> {
    return this.masterDataService.getAll(type);
  }

  //@Roles(Role.Admin)
  @HttpCode(HttpStatus.OK)
  @Get(":id")
  @ApiOperation({
    description: "Get master data",
    summary: "Get master data",
  })
  async getMasterDataItem(@Param("id") id: string): Promise<MasterDataDto> {
    return this.masterDataService.getMasterData(id);
  }

  @Public()
  @HttpCode(HttpStatus.OK)
  @Get("by-name/:type/:name")
  @ApiOperation({
    description: "Get master data",
    summary: "Get master data",
  })
  async getMasterDataItemByName(
    @Param("type") type: string,
    @Param("name") name: string,
  ): Promise<MasterDataDto> {
    return this.masterDataService.getMasterDataByName(type, name);
  }

  @HttpCode(HttpStatus.OK)
  @Get(":type/for/select")
  @ApiOperation({
    description: "Search master data for selects",
    summary: "Search master data for selects",
  })
  async getMasterDataForSelect(
    @Param("type") type: string,
  ): Promise<{ label: string; value: string }[]> {
    return this.masterDataService.searchMasterDataForSelect(type);
  }

  @HttpCode(HttpStatus.NO_CONTENT)
  @Post("generate/s3/file")
  @ApiOperation({
    description: "Create master data",
    summary: "Create master data",
  })
  async generateS3Files(): Promise<void> {
    await this.masterDataService.generateMasterDataFile();
  }

  @Get("active/file")
  @Public()
  getActiveFile(): Promise<{ filename: string }> {
    return this.masterDataService.getActiveFile();
  }

  // new api
  @Public()
  @HttpCode(HttpStatus.OK)
  @Get("all-id/:type")
  @ApiOperation({
    description: "Get master data id's for a specific type",
    summary: "Get master data id's for a specific type",
  })
  async getAllId(@Param("type") type: string): Promise<{ _id: string }[]> {
    return this.masterDataService.getAllId(type);
  }
}
