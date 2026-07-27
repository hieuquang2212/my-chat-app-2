import { HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import type { IAuthService } from "./auth";
import { Services } from "src/utils/constant";
import { User } from "src/utils/typeorm";
import { ValidateUserDetails } from "src/utils/types";
import type { IUserService } from "src/users/interfaces/user";
import { compareHash } from "src/utils/helpers";

@Injectable()
export class AuthService implements IAuthService {
    constructor(
        @Inject(Services.USERS) private readonly userService: IUserService,
    ) {}

    async validateUser(userDetails: ValidateUserDetails): Promise<User | null> {
        const user = await this.userService.findUser(
            { username: userDetails.username},
            { selectAll: true }
        );
        console.log(user);
        if (!user) {
            throw new HttpException('Invalid Credentials', HttpStatus.UNAUTHORIZED)
        }
        const isPasswordValid = await compareHash(
            userDetails.password,
            user.password
        );
        console.log(isPasswordValid);
        return isPasswordValid ? user : null;
    }
}