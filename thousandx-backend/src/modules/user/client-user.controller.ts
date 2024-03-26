import { Body, Controller, Delete, Get, Param, Patch } from "@nestjs/common";
import { ClientService } from "./client-user.service";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { UpdateClientDto } from "./dto/update-user.dto";
import { ClientUser } from "../db-module/schemas/client-user.schema";
import { IsEmailOptions } from "validator";

@ApiTags("Client")
@Controller("client")
export class ClientController {
  constructor(private readonly usersService: ClientService) {}

  @Get()
  @ApiOperation({ summary: "Get all client users" })
  async findUsers(): Promise<ClientUser[]> {
    return this.usersService.findUsers();
  }

  @Get("/id/:mobileNo")
  @ApiOperation({ summary: "Get client id using mobile number" })
  async findUserId(@Param("mobileNo") mobileNo: string): Promise<ClientUser[]> {
    return this.usersService.findUserId(mobileNo);
  }

  @Get("/otp/:phone")
  @ApiOperation({ summary: "Get OTP" })
  async getOtp(@Param("phone") phone: string): Promise<string> {
    return this.usersService.getOtp(phone);
  }

  @Get("/recover/:email")
  @ApiOperation({ summary: "Find a user using email" })
  async findEmail(@Param("email") email: IsEmailOptions): Promise<string> {
    return this.usersService.findEmail(email);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a client user details" })
  async updateUser(
    @Param("id") id: string,
    @Body() updateClientDto: UpdateClientDto,
  ) {
    return this.usersService.updateUser(id, updateClientDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a client user" })
  async deleteUser(@Param("id") id: string) {
    return this.usersService.deleteUser(id);
  }
}
