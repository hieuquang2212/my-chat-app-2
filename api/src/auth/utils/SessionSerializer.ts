import { Inject, Injectable } from "@nestjs/common";
import { PassportSerializer } from "@nestjs/passport";
import type { IUserService } from "src/users/interfaces/user";
import { Services } from "src/utils/constant";
import { User } from "src/utils/typeorm";

@Injectable()
export class SessionSerializer extends PassportSerializer {
    constructor(
        @Inject(Services.USERS)
        private readonly userService: IUserService
    ) {
        super();
    }

    serializeUser(user: any, done: Function) {
        done(null, user);
    }

    async deserializeUser(user: User, done: Function) {
        const userDB = await this.userService.findUser({ id: user.id });
        return userDB ? done(null, userDB) : done(null, null)
    }
}