import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ClientService } from '../client/client.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private clientService: ClientService,
        private jwtService: JwtService
    ) {}

    async signIn(mobileNo: string): Promise<{ access_token: string }> {
        const user = await this.clientService.findOne(mobileNo);
        if(!user) throw new UnauthorizedException('This mobile number is not registered.');

        const payload = { sub: user.mobileNo, username: user.name };
        return {
            access_token: await this.jwtService.signAsync(payload),
        };
    }

}
