import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import {
  AdminLoginRequestDto,
  LoginOtpRequestDto,
  LoginOtpResponseDto,
  LoginRequestDto,
  LoginResponseDto,
  OtpRequestDto,
  RefreshTokenRequestDto,
} from "./dto/login.dto";
import { ApiBody, ApiOperation, ApiTags } from "@nestjs/swagger";
import { Public } from "./decorators/public.decorator";
import { AuthClientService } from "./auth-client.service";
import { AuthAdminService } from "./auth-admin.service";

@ApiTags("Client Authentication")
@Controller("auth")
export class AuthClientController {
  constructor(
    private readonly authService: AuthService,
    private readonly authClientService: AuthClientService,
    private readonly authAdminService: AuthAdminService,
  ) {}

  @Public()
  @Post("/login/client/create-otp")
  async createLoginOtp(
    @Body() request: LoginOtpRequestDto,
  ): Promise<LoginOtpResponseDto> {
    return this.authClientService.createLoginOtp(request);
  }

  @Public()
  @Post("/signup/client/create-otp")
  async createSignupOtp(
    @Body() request: LoginOtpRequestDto,
  ): Promise<LoginOtpResponseDto> {
    return this.authClientService.createSignupOtp(request);
  }

  @Public()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: LoginRequestDto })
  @ApiOperation({
    description: "Login user",
    summary: "Login user",
  })
  @Post("/login/client")
  async handlerClientLogin(
    @Body() request: LoginRequestDto,
  ): Promise<LoginResponseDto> {
    return this.authClientService.login(request);
  }

  @Public()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: LoginRequestDto })
  @ApiOperation({
    description: "SignUp user",
    summary: "SignUp user",
  })
  @Post("/signup/client")
  async handlerSignUp(
    @Body() request: LoginRequestDto,
  ): Promise<LoginResponseDto> {
    return this.authClientService.signUp(request);
  }

  @Public()
  @ApiOperation({
    description: "Request new OTP",
    summary: "Request new OTP",
  })
  @Post("/request-otp/client")
  async requestOtp(
    @Body() request: OtpRequestDto,
  ): Promise<LoginOtpResponseDto> {
    return this.authClientService.requestOtp(request);
  }

  @Public()
  @Post("refresh-token")
  async refreshToken(
    @Body() request: RefreshTokenRequestDto,
  ): Promise<LoginResponseDto> {
    return this.authService.refreshToken(request);
  }

  @Public()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: LoginRequestDto })
  @ApiOperation({
    description: "Login user",
    summary: "Login user",
  })
  @Post("/login/admin")
  async handlerAdminLogin(
    @Body() request: AdminLoginRequestDto,
  ): Promise<LoginResponseDto> {
    return this.authAdminService.login(request);
  }
}
