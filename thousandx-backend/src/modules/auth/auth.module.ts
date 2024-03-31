import {Module} from "@nestjs/common";
import {AuthController} from "./auth.controller";
import {UserModule} from "../user/user.module";
import {JwtModule} from "@nestjs/jwt";
import {AuthService} from "./auth.service";
import {PassportModule} from "@nestjs/passport";
import {JwtStrategy} from "./jwt.strategy";
import {MongooseModule} from "@nestjs/mongoose";
import {Client, ClientSchema} from "../user/schemas/client.schema";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {getJwtOptions} from "./Utils";
import {DbModule} from "../db-module/db.module";
import {AuthClientService} from "./auth-client.service";
import {AuthAdminService} from "./auth-admin.service";

@Module({
  imports: [
    PassportModule,
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        privateKey: config.get<string>("auth.jwt.privateKey"),
        signOptions: getJwtOptions(),
      }),
    }),
    MongooseModule.forFeature([{name: Client.name, schema: ClientSchema}]),
    UserModule,
    DbModule
  ],
  controllers: [AuthController],
  providers: [
    JwtStrategy,
    AuthService,
    AuthClientService,
    AuthAdminService,
  ],
  exports: [JwtStrategy, PassportModule],
})
export class AuthModule {
}
