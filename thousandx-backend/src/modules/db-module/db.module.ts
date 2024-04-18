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
import { TaskerUserModel } from './schemas/tasker-user.schema';
import { ServiceCategoryModel } from './schemas/service-category.schema';
import { BookingModel } from './schemas/booking.schema';

const models = MongooseModule.forFeature([
  ClientUserModel,
  TaskerUserModel,
  AdminUserModel,
  OtpModel,
  RefreshTokenModel,
  ServiceCategoryModel,
  BookingModel,
  MasterDataModel,
  ConfigurationModel,
  CounterModel,
  AdminPasswordModel,
]);

@Module({
  imports: [models],
  exports: [models],
})
export class DbModule {
}
