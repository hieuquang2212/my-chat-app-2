import { Controller, Get, HttpException, HttpStatus, Inject, Query } from "@nestjs/common";
import { Routes, Services } from "src/utils/constant";
import type { IUserService } from "../interfaces/user";
import { UserAlreadyExists } from "../exceptions/UserAlreadyExists";

@Controller(Routes.USERS)
export class UsersController {
    constructor(
        @Inject(Services.USERS) private readonly userService: IUserService
    ) {}

    @Get('check')
    async checkUsername(@Query('username') username: string) {
        if (!username) throw new HttpException('Invalid Query', HttpStatus.BAD_REQUEST);
        const user = await this.userService.findUser({ username });
        if (user) throw new UserAlreadyExists();
        return HttpStatus.OK;
    }
}