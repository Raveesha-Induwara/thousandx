import {ForbiddenException, Injectable} from "@nestjs/common";
import {JwtService} from "@nestjs/jwt";
import {v4 as uuid} from "uuid";
import {InjectModel} from "@nestjs/mongoose";
import {Model} from "mongoose";
import {RefreshTokenRequestDto} from "./dto/login.dto";
import {getJwtOptions, getJwtRefreshOptions, getRefreshTokenVerifyOptions} from "./Utils";
import {ConfigService} from "@nestjs/config";
import {Client, ClientDocument} from "../db-module/schemas/client-user.schema";
import {RefreshToken, RefreshTokenDocument} from "../db-module/schemas/refresh-token.schema";
import {UserType} from "../../enums/user-type.enum";
import {Admin, AdminDocument} from "../db-module/schemas/admin-user.schema";


@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    @InjectModel(Client.name)
    private clientUserModel: Model<ClientDocument>,
    @InjectModel(Admin.name)
    private adminUserModel: Model<AdminDocument>,
    @InjectModel(RefreshToken.name)
    private refreshTokenModel: Model<RefreshTokenDocument>,
  ) {}

  createPayload = (user?: Client): object => {
    return {
      ...user,
      // picture: user.picture
      //   ? Utils.s3UrlToHttps(this.config, user.picture)
      //   : undefined,
    };
  };

  createTokens = async (user: any, userType: string) => {
    const payload = this.createPayload(user);
    const accessToken = this.jwtService.sign(payload, getJwtOptions());

    let userId = user._id;
    let expiresIn = "30d";

    const token: RefreshToken = {
      _id: uuid(),
      tokenId: uuid(),
      created: Date.now(),
      userId: userId,
      userType,
    };
    await this.refreshTokenModel.create(token);

    const refreshToken = this.jwtService.sign(
      {
        clientId: token._id,
        tokenId: token.tokenId,
        created: token.created,
        user: payload,
      },
      getJwtRefreshOptions(expiresIn),
    );

    // await this.dataSource
    //   .getRepository(RefreshToken)
    //   .delete({ created: LessThan(Date.now() - 1000 * 60 * 60) });

    return { refreshToken, accessToken };
  };

  async refreshToken(request: RefreshTokenRequestDto): Promise<any> {
    let verified;
    try {
      verified = this.jwtService.verify(
        request.refreshToken,
        getRefreshTokenVerifyOptions(this.config),
      );
    } catch (e) {
      console.log("Failed to verify:", e);
      throw new ForbiddenException();
    }

    console.log("JWT REFRESH VERIFIED", verified);

    if (!verified) {
      throw new ForbiddenException();
    }
    const currentPayload: any = this.jwtService.decode(request.refreshToken);
    const currentTokenDoc = await this.refreshTokenModel
      .findOne({ _id: currentPayload.clientId })
      .exec();

    if (!currentTokenDoc) {
      console.log("JWT REFRESH NO CURRENT TOKEN");
      throw new ForbiddenException();
    }

    const currentToken = currentTokenDoc.toJSON();
    let user: any;
    if (currentToken.userType === UserType.Client) {
      user = await this.clientUserModel.findOne({
        _id: currentPayload.user._id,
      });
    } else if (currentToken.userType === UserType.Admin) {
      user = await this.adminUserModel.findOne({
        _id: currentPayload.user._id,
      });
    }

    if (!user) {
      console.log("JWT REFRESH NO USER");
      throw new ForbiddenException();
    }

    if (currentPayload.tokenId === currentToken.tokenId) {
      if (currentPayload.created !== currentToken.created) {
        await this.refreshTokenModel
          .deleteOne({ _id: currentToken._id })
          .exec();
        throw new ForbiddenException();
      }

      const tokenUpdate = {
        tokenId: uuid(),
        previousTokenId: currentToken.tokenId,
        created: Date.now(),
      };

      await this.refreshTokenModel
        .updateOne({ _id: currentToken._id }, tokenUpdate)
        .exec();

      return await this.createTokens(user.toJSON(), currentToken.userType);
    } else {
      if (currentToken.created < Date.now() - 1000 * 60 * 60 * 24 * 30) {
        await this.refreshTokenModel
          .deleteOne({ _id: currentToken._id })
          .exec();
        throw new ForbiddenException();
      }

      const tokenUpdate = {
        created: Date.now(),
      };
      await this.refreshTokenModel
        .updateOne({ _id: currentToken._id }, tokenUpdate)
        .exec();

      return await this.createTokens(user.toJSON(), currentToken.userType);
    }
  }
}
