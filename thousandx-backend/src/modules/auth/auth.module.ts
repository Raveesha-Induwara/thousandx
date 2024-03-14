import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { UserModule } from "../user/user.module";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from "./auth.service";
import { ClientService } from "../user/client.service";
import { PassportModule } from "@nestjs/passport";
import { JwtStrategy } from "./jwt.strategy";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { MongooseModule } from "@nestjs/mongoose";
import { Client, ClientSchema } from "../user/schemas/client.schema";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { getJwtOptions } from "./Utils";
import { APP_GUARD } from "@nestjs/core";

@Module({
  imports: [
    PassportModule,
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        privateKey: config.get<string>("JWT_SECRET"),
        signOptions: getJwtOptions(),
      }),
    }),
    MongooseModule.forFeature([{ name: Client.name, schema: ClientSchema }]),
    UserModule,
  ],
  controllers: [AuthController],
  providers: [
    JwtStrategy,
    AuthService,
    // {
    //   provide: APP_GUARD,
    //   useClass: JwtAuthGuard,
    // },
    {
      provide: "CLIENT_SERVICE",
      useClass: ClientService,
    },
  ],
  exports: [JwtStrategy, PassportModule],
})
export class AuthModule {}
