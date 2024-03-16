import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Request,
  UseGuards,
} from "@nestjs/common";
import { AuthService } from "./auth.service";
import {
  LoginRequestDto,
  LoginResponseDto,
  RefreshTokenRequestDto,
} from "./dto/login.dto";
import { ApiBody, ApiOperation, ApiTags } from "@nestjs/swagger";
import { SignUpRequestDto, SignUpResponseDto } from "./dto/signup.dto";
import { JwtAuthGuard } from "./jwt-auth.guard";

@ApiTags("Authentication")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  //@Public()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: LoginRequestDto })
  @ApiOperation({
    description: "Login user",
    summary: "Login user",
  })
  //@UseGuards(AuthGuard('jwt'))
  @Post("/login")
  async handlerLogin(
    @Body() request: LoginRequestDto,
  ): Promise<LoginResponseDto> {
    return this.authService.login(request);
  }

  //@Public()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: LoginRequestDto })
  @ApiOperation({
    description: "SignUp user",
    summary: "SignUp user",
  })
  //@UseGuards(AuthGuard('jwt'))
  @Post("/signup")
  async handlerSignUp(
    @Body() request: SignUpRequestDto,
  ): Promise<SignUpResponseDto> {
    return this.authService.signUp(request);
  }








  

  //@Public()
  // @Post("refresh-token")
  // async refreshToken(
  //   @Body() request: RefreshTokenRequestDto,
  // ): Promise<LoginResponseDto> {
  //   return this.authService.refreshToken(request);
  // }

  //------------Attached JWT token in request header-----------------
  @Post("/test")
  @UseGuards(JwtAuthGuard)
  async user(@Request() req: any) {
    console.log(req);
    //return req.user;
  }
  //--------------------------------
}
