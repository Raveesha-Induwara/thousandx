import {Module} from "@nestjs/common";
import {JwtModule} from "@nestjs/jwt";
import {AuthService} from "./auth.service";
import {PassportModule} from "@nestjs/passport";
import {JwtStrategy} from "./jwt.strategy";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {getJwtOptions} from "./Utils";
import {DbModule} from "../db-module/db.module";
import {AuthClientController} from "./auth-client.controller";
import { AuthTaskerController } from "./auth-tasker.controller";
import {AuthClientService} from "./auth-client.service";
import {AuthAdminService} from "./auth-admin.service";
import { AuthTaskerService } from "./auth-tasker.service";
import { HttpModule } from "@nestjs/axios";

@Module({
  imports: [
    PassportModule,
    ConfigModule,
    HttpModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        privateKey: config.get<string>("auth.jwt.privateKey"),
        signOptions: getJwtOptions(),
      }),
    }),
    DbModule
  ],
  controllers: [AuthClientController, AuthTaskerController],
  providers: [
    JwtStrategy,
    AuthService,
    AuthClientService,
    AuthTaskerService,
    AuthAdminService,
  ],
  exports: [JwtStrategy, PassportModule],
})
export class AuthModule {
}
