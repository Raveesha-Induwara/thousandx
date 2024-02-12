import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ClientService } from '../client/client.service';
import { MobilePhoneLocale } from 'validator';

@Injectable()
export class AuthService {
    constructor(private clientService: ClientService) {}

    async signIn(mobileNo: MobilePhoneLocale): Promise<any> {
        const user = await this.clientService.findOne(mobileNo);
        if (!user) {
            throw new UnauthorizedException('This mobile number is not register');
        }
        // TODO: Generate a JWT and return it here
        // instead of the user object
        return user.verificationCode;
    }
}
