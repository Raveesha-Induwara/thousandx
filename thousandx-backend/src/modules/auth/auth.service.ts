import { ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { v4 as uuid } from "uuid";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Client } from "../user/schemas/client.schema";
import { LoginRequestDto, LoginResponseDto, RefreshTokenRequestDto } from "./dto/login.dto";
import { SignUpRequestDto, SignUpResponseDto } from "./dto/signup.dto";
import { getJwtRefreshOptions, getRefreshTokenVerifyOptions } from "./Utils";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    @InjectModel(Client.name)
    private readonly userModel: Model<Client>,

    // @InjectModel("CLIENT_SERVICE")
    // private readonly clientService: UserService,
  ) {}

  async signUp(request: SignUpRequestDto): Promise<SignUpResponseDto> {
    const { username, mobileNo } = request;
    const newUser = await this.userModel.create({ username, mobileNo });

    return {
      tokens: await this.createTokens(newUser),
      user: newUser,
      status: "SUCCESS",
    };
  }

  async login(request: LoginRequestDto): Promise<LoginResponseDto> {
    const { mobileNo } = request;
    const existingUser = await this.userModel.findOne({ mobileNo: mobileNo });

    if (!existingUser) {
      throw new UnauthorizedException({
        mobileNo: "Invalid mobile number.", // i18n.t('messages.invalidCredentials'),
      });
    }

    //console.log(this.config.get<string>("JWT_SECRET"));

    return {
      tokens: await this.createTokens(existingUser),
      user: existingUser,
      status: "SUCCESS",
    };
  }

  createPayload = (user?: Client): object => {
    return {
      ...user,
      // picture: user.picture
      //   ? Utils.s3UrlToHttps(this.config, user.picture)
      //   : undefined,
    };
  };

  createTokens = async (user: Client) => {
    const payload = this.createPayload(user);
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: "30 days",
      issuer: "starter_api",
    });

    let userId = user.clientID;
    let expiresIn = "30d";

    // const token: RefreshToken = {
    //   id: uuid(),
    //   tokenId: uuid(),
    //   created: Date.now(),
    //   userId: userId,
    // };
    // await this.userModel.findOne(RefreshToken).save(token);

    // const refreshToken = this.jwtService.sign(
    //   {
    //     clientId: token.id,
    //     tokenId: token.tokenId,
    //     created: token.created,
    //     user: payload,
    //   },
    //   getJwtRefreshOptions(expiresIn),
    // );

    //   await this.dataSource
    //     .getRepository(RefreshToken)
    //     .delete({ created: LessThan(Date.now() - 1000 * 60 * 60) });

    return { accessToken }; //return { refreshToken, accessToken };
  };

  // async refreshToken(
  //   request: RefreshTokenRequestDto,
  // ): Promise<LoginResponseDto> {
  //   let verified;
  //   try {
  //     verified = this.jwtService.verify(
  //       request.refreshToken,
  //       getRefreshTokenVerifyOptions(this.config),
  //     );
  //   } catch (e) {
  //     console.log("Failed to verify:", e);
  //     throw new ForbiddenException();
  //   }

  //   if (!verified) {
  //     throw new ForbiddenException();
  //   }
  //   const currentPayload: any = this.jwtService.decode(request.refreshToken);
  //   const currentToken = await this.dataSource
  //     .getRepository(RefreshToken)
  //     .findOne({ where: { id: currentPayload.clientId } });

  //   if (!currentToken) {
  //     throw new ForbiddenException();
  //   }

  //   const user = await this.dataSource
  //     .getRepository(User)
  //     .findOne({ where: { id: currentToken.userId } });

  //   if (!user) {
  //     throw new ForbiddenException();
  //   }

  //   if (currentPayload.tokenId === currentToken.tokenId) {
  //     if (currentPayload.created !== currentToken.created) {
  //       await this.dataSource
  //         .getRepository(RefreshToken)
  //         .delete(currentToken.id);
  //       throw new ForbiddenException();
  //     }

  //     const tokenUpdate = {
  //       tokenId: uuid(),
  //       previousTokenId: currentToken.tokenId,
  //       created: Date.now(),
  //     };
  //     await this.dataSource
  //       .getRepository(RefreshToken)
  //       .update(currentToken.id, tokenUpdate);

  //     const payload = this.createPayload(user);

  //     const accessToken = this.jwtService.sign(payload);

  //     const refreshToken = this.jwtService.sign(
  //       {
  //         clientId: currentToken.id,
  //         tokenId: tokenUpdate.tokenId,
  //         created: tokenUpdate.created,
  //         user: payload,
  //       },
  //       getJwtRefreshOptions(),
  //     );
  //     return { refreshToken, accessToken } as any;
  //   } else {
  //     if (currentToken.created < Date.now() - 1000 * 60 * 60 * 24 * 30) {
  //       await this.dataSource
  //         .getRepository(RefreshToken)
  //         .delete(currentToken.id);
  //       throw new ForbiddenException();
  //     }

  //     const tokenUpdate = {
  //       created: Date.now(),
  //     };
  //     await this.dataSource
  //       .getRepository(RefreshToken)
  //       .update(currentToken.id, tokenUpdate);
  //     const payload = this.createPayload(user);
  //     const accessToken = this.jwtService.sign(payload);

  //     const refreshToken = this.jwtService.sign(
  //       {
  //         clientId: currentToken.id,
  //         tokenId: currentToken.tokenId,
  //         created: tokenUpdate.created,
  //         user: payload,
  //       },
  //       getJwtRefreshOptions(),
  //     );
  //     return { refreshToken, accessToken } as any;
  //   }
  // }
}
