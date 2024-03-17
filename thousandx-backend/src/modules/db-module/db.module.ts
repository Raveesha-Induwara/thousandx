import {Module} from '@nestjs/common';
import {MongooseModule} from '@nestjs/mongoose';
import {ClientUserModel} from "./schemas/client-user.schema";
import {OtpModel} from "./schemas/otp.schema";
import {RefreshTokenModel} from "./schemas/refresh-token.schema";

const models = MongooseModule.forFeature([
  ClientUserModel,
  OtpModel,
  RefreshTokenModel
]);

@Module({
  imports: [models],
  exports: [models],
})
export class DbModule {
}
