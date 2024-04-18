import { Module } from '@nestjs/common';
import { MasterdataService } from './masterdata.service';
import { MasterdataController } from './masterdata.controller';
import {CounterService} from "../common/CounterService";
import {DbModule} from "../db-module/db.module";
import {ConfigModule} from "@nestjs/config";
import {MongooseModule} from "@nestjs/mongoose";
import {ClientUser, ClientUserSchema} from "../db-module/schemas/client-user.schema";

@Module({
  imports: [ConfigModule, DbModule, MongooseModule.forFeature([{name: ClientUser.name, schema: ClientUserSchema}]),],
  controllers: [MasterdataController],
  providers: [MasterdataService, CounterService],
})
export class MasterdataModule {}
