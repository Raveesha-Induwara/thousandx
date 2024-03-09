import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ClientController } from "./user.client.controller";
import { ClientService } from "./user.service";
import { ClientSchema } from "./schemas/client.schema";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: "client", schema: ClientSchema }]),
  ],
  controllers: [ClientController],
  providers: [ClientService],
  exports: [ClientService],
})
export class ClientModule {}
