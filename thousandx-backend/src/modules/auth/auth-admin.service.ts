import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { AdminLoginRequestDto, LoginResponseDto } from "./dto/login.dto";
import { Admin, AdminDocument } from "../db-module/schemas/admin-user.schema";
import { ActiveStatus } from "../../enums/active-status.enum";
import { FormValidationException } from "../../common/FormValidationException";
import { UserType } from "../../enums/user-type.enum";
import { AuthService } from "./auth.service";
import {
  AdminPassword,
  AdminPasswordDocument,
} from "../db-module/schemas/admin-password.schema";
import bcrypt from "bcryptjs";
import { v4 as uuid } from "uuid";

@Injectable()
export class AuthAdminService implements OnModuleInit {
  constructor(
    private readonly authService: AuthService,
    @InjectModel(Admin.name) private adminUserModel: Model<AdminDocument>,
    @InjectModel(AdminPassword.name)
    private passwordModel: Model<AdminPasswordDocument>,
  ) {}

  getHashPassword = (password: string) => {
    const salt = bcrypt.genSaltSync(10);
    return bcrypt.hashSync(password, salt);
  };

  async onModuleInit() {
    const user = await this.adminUserModel
      .findOne({ email: "admin@thousandx.com" })
      .exec();
    if (user) {
      return;
    }
    const userId = uuid();
    await this.adminUserModel.create({
      _id: userId,
      email: "admin@thousandx.com",
      firstName: "Super",
      lastName: "Admin",
      status: "Active",
    });
    await this.passwordModel.create({
      _id: uuid(),
      userId,
      password: this.getHashPassword("123"),
      createdTime: Date.now(),
    });
  }

  async login(request: AdminLoginRequestDto): Promise<LoginResponseDto> {
    const existingUser = await this.adminUserModel
      .findOne({ email: request.email })
      .exec();
    if (!existingUser) {
      throw new FormValidationException({ email: "Invalid email or password" });
    }
    if (existingUser.status !== ActiveStatus.Active) {
      throw new FormValidationException({ email: "Invalid email or password" });
    }

    const password = await this.passwordModel
      .findOne({ userId: existingUser._id }, null, {
        sort: { createdTime: "desc" },
      })
      .exec();
    if (!bcrypt.compareSync(request.password, password.password)) {
      throw new FormValidationException({ email: "Invalid email or password" });
    }

    return {
      tokens: await this.authService.createTokens(
        existingUser.toJSON(),
        UserType.Admin,
      ),
      user: existingUser.toJSON(),
      status: "SUCCESS",
    };
  }
}
