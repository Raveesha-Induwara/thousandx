import { Injectable } from "@nestjs/common";
import { v4 as uuid } from "uuid";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  LoginOtpRequestDto,
  LoginOtpResponseDto,
  LoginRequestDto,
  LoginResponseDto,
  OtpRequestDto,
} from "./dto/login.dto";
import { Otp, OtpDocument } from "../db-module/schemas/otp.schema";
import { ActiveStatus } from "../../enums/active-status.enum";
import { FormValidationException } from "../../common/FormValidationException";
import Utils from "../../common/Utils";
import { UserType } from "../../enums/user-type.enum";
import { OtpType } from "../../enums/otp-type.enum";
import { AuthService } from "./auth.service";
import {
  Tasker,
  TaskerDocument,
} from "../db-module/schemas/tasker-user.schema";
import { HttpService } from "@nestjs/axios";

@Injectable()
export class AuthTaskerService {
  constructor(
    private readonly authService: AuthService,
    @InjectModel(Tasker.name)
    private taskerUserModel: Model<TaskerDocument>,
    @InjectModel(Otp.name) private otpModel: Model<OtpDocument>,
    private readonly httpService: HttpService,
  ) {}

  async createLoginOtp(
    request: LoginOtpRequestDto,
  ): Promise<LoginOtpResponseDto> {
    const existingUser = await this.taskerUserModel
      .findOne({ phone: request.phone })
      .exec();
    if (!existingUser) {
      throw new FormValidationException({
        phone: "Phone number is not registered",
      });
    }
    if (existingUser.status !== ActiveStatus.Active) {
      throw new FormValidationException({
        phone: "Phone number is not active",
      });
    }
    const otp: Otp = {
      _id: uuid(),
      phone: request.phone,
      otp: Utils.createOtp(),
      created: Date.now(),
      userType: UserType.ServiceProvider,
      otpType: OtpType.Login,
    };
    await this.otpModel.create(otp);
    // this.httpService.axiosRef.get(
    //   `https://app.notify.lk/api/v1/send?user_id=${process.env.NOTIFY_USER_ID}&api_key=${process.env.NOTIFY_API_KEY}&sender_id=${process.env.NOTIFY_SENDER_ID}&to=${request.phone}&message= Your OTP for verification on 1000X Tasker is: ${otp.otp}`,
    // );
    return { status: "Success", message: "OTP sent successfully" };
  }

  async createSignupOtp(
    request: LoginOtpRequestDto,
  ): Promise<LoginOtpResponseDto> {
    const existingUser = await this.taskerUserModel
      .findOne({ phone: request.phone })
      .exec();
    if (existingUser) {
      throw new FormValidationException({
        phone: "Phone number is already registered",
      });
    }

    const otp: Otp = {
      _id: uuid(),
      phone: request.phone,
      otp: Utils.createOtp(),
      created: Date.now(),
      userType: UserType.ServiceProvider,
      otpType: OtpType.Signup,
    };
    await this.otpModel.create(otp);
    // this.httpService.axiosRef.get(
    //   `https://app.notify.lk/api/v1/send?user_id=${process.env.NOTIFY_USER_ID}&api_key=${process.env.NOTIFY_API_KEY}&sender_id=${process.env.NOTIFY_SENDER_ID}&to=${request.phone}&message= Your OTP for verification on 1000X Tasker is: ${otp.otp}`,
    // );
    return { status: "Success", message: "OTP sent successfully" };
  }

  async signUp(request: LoginRequestDto): Promise<string> {
    const { phone, otp } = request;
    const fiveMinutesBeforeNow = Date.now() - 1000 * 60 * 5;
    const otpDocument = await this.otpModel.findOne({
      phone,
      otp,
      userType: UserType.ServiceProvider,
      otpType: OtpType.Signup,
      created: { $gt: fiveMinutesBeforeNow },
    });

    if (!otpDocument) {
      throw new FormValidationException({ otp: "Invalid OTP" });
    }

    const existingUser = await this.taskerUserModel
      .findOne({ phone: request.phone })
      .exec();
    if (existingUser) {
      throw new FormValidationException({
        otp: "Phone number is already registered",
      });
    }

    await this.otpModel.deleteOne({ _id: otpDocument._id }).exec();
    return "SUCCESS";
  }

  async login(request: LoginRequestDto): Promise<LoginResponseDto> {
    const { phone, otp } = request;
    const fiveMinutesBeforeNow = Date.now() - 1000 * 60 * 5;
    const otpDocument = await this.otpModel.findOne({
      phone,
      otp,
      userType: UserType.ServiceProvider,
      otpType: OtpType.Login,
      created: { $gt: fiveMinutesBeforeNow },
    });

    if (!otpDocument) {
      throw new FormValidationException({ otp: "Invalid OTP" });
    }

    const existingUser = await this.taskerUserModel
      .findOne({ phone: request.phone })
      .exec();
    if (!existingUser) {
      throw new FormValidationException({
        otp: "Phone number is not registered",
      });
    }

    const user: Tasker = existingUser.toJSON();

    await this.otpModel.deleteOne({ _id: otpDocument._id }).exec();
    return {
      tokens: await this.authService.createTokens(
        user,
        UserType.ServiceProvider,
      ),
      user,
      status: "SUCCESS",
    };
  }

  async requestOtp(request: OtpRequestDto): Promise<LoginOtpResponseDto> {
    const otp: Otp = {
      _id: uuid(),
      phone: request.phone,
      otp: Utils.createOtp(),
      created: Date.now(),
      userType: UserType.ServiceProvider,
      otpType: request.mode,
    };
    await this.otpModel.create(otp);

    // this.httpService.axiosRef.get(
    //   `https://app.notify.lk/api/v1/send?user_id=${process.env.NOTIFY_USER_ID}&api_key=${process.env.NOTIFY_API_KEY}&sender_id=${process.env.NOTIFY_SENDER_ID}&to=${request.phone}&message= Your OTP for verification on 1000X Tasker is: ${otp.otp}`,
    // );
    return { status: "Success", message: "OTP sent successfully" };
  }

  // Create a new tasker profile
  async createTasker(phone: string): Promise<LoginResponseDto> {
    const newUser: Tasker = {
      _id: uuid(),
      phone,
      status: ActiveStatus.Active,
      noOfReviews: 0,
      averageRate: 0,
      completeJobs: 0,
    };

    await this.taskerUserModel.create(newUser);
    return {
      tokens: await this.authService.createTokens(
        newUser,
        UserType.ServiceProvider,
      ),
      user: newUser,
      status: "SUCCESS",
    };
  }
}
