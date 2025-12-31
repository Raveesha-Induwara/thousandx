import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import {
  LoginOtpRequestDto,
  LoginOtpResponseDto,
  LoginRequestDto,
  LoginResponseDto,
  OtpRequestDto,
  RefreshTokenRequestDto,
} from "./dto/login.dto";
import { ApiBody, ApiOperation, ApiTags } from "@nestjs/swagger";
import { Public } from "./decorators/public.decorator";
import { AuthTaskerService } from "./auth-tasker.service";

@ApiTags("Service Provider Authentication")
@Controller("auth")
export class AuthTaskerController {
  constructor(private readonly authTaskerService: AuthTaskerService) {}

  @Public()
  @Post("/login/tasker/create-otp")
  async createLoginOtp(
    @Body() request: LoginOtpRequestDto,
  ): Promise<LoginOtpResponseDto> {
    return this.authTaskerService.createLoginOtp(request);
  }

  @Public()
  @Post("/signup/tasker/create-otp")
  async createSignupOtp(
    @Body() request: LoginOtpRequestDto,
  ): Promise<LoginOtpResponseDto> {
    return this.authTaskerService.createSignupOtp(request);
  }

  @Public()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: LoginRequestDto })
  @ApiOperation({
    description: "Login user",
    summary: "Login user",
  })
  @Post("/login/tasker")
  async handlerClientLogin(
    @Body() request: LoginRequestDto,
  ): Promise<LoginResponseDto> {
    return this.authTaskerService.login(request);
  }

  @Public()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: LoginRequestDto })
  @ApiOperation({
    description: "SignUp user",
    summary: "SignUp user",
  })
  @Post("/signup/tasker")
  async handlerSignUp(@Body() request: LoginRequestDto): Promise<string> {
    return this.authTaskerService.signUp(request);
  }

  @Public()
  @ApiOperation({
    description: "Request new OTP",
    summary: "Request new OTP",
  })
  @Post("/request-otp/tasker")
  async requestOtp(
    @Body() request: OtpRequestDto,
  ): Promise<LoginOtpResponseDto> {
    return this.authTaskerService.requestOtp(request);
  }

  //   @Public()
  //   @Post("refresh-token")
  //   async refreshToken(
  //     @Body() request: RefreshTokenRequestDto,
  //   ): Promise<LoginResponseDto> {
  //     return this.authService.refreshToken(request);
  //   }

  @Post("/tasker/create")
  @ApiOperation({ summary: "Create a new tasker profile" })
  async createTasker(
    @Body() request: { phone: string },
  ): Promise<LoginResponseDto> {
    return this.authTaskerService.createTasker(request.phone);
  }
}
