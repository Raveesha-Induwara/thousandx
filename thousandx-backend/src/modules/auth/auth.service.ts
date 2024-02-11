import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../user/client.service';

@Injectable()
export class AuthService {
    constructor(private usersService: UsersService) {}

    async signIn(mobileNo: string): Promise<any> {
        const user = await this.usersService.findOne(mobileNo);
        if (!user) {
            throw new UnauthorizedException();
        }
        // TODO: Generate a JWT and return it here
        // instead of the user object
        return user;
    }
}
