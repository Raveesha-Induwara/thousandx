import { ExtractJwt, Strategy } from "passport-jwt";
import { PassportStrategy } from "@nestjs/passport";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: config.get<boolean>("auth.jwt.ignoreTokenExpire"),
      secretOrKey: config.get<string>("JWT_SECRET"), //config.get<boolean>("auth.jwt.publicKey"),
    });
  }

  async validate(payload: any) {
    return payload;
    // return { userId: payload.sub, name: payload.name };
  }
}
