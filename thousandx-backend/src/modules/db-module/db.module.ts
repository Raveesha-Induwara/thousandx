import {Module} from '@nestjs/common';
import {MongooseModule} from '@nestjs/mongoose';
import {ClientUserModel} from "./schemas/client-user.schema";
import {OtpModel} from "./schemas/otp.schema";
import {RefreshTokenModel} from "./schemas/refresh-token.schema";
import {MasterDataModel} from "./schemas/masterdata.schema";
import {ConfigurationModel} from "./schemas/configuration.schema";
import {CounterModel} from "./schemas/counter.schema";
import {AdminUserModel} from "./schemas/admin-user.schema";
import {AdminPasswordModel} from "./schemas/admin-password.schema";

const models = MongooseModule.forFeature([
  ClientUserModel,
  OtpModel,
  RefreshTokenModel,
  MasterDataModel,
  ConfigurationModel,
  CounterModel,
  AdminUserModel,
  AdminPasswordModel
]);

@Module({
  imports: [models],
  exports: [models],
})
export class DbModule {
}
