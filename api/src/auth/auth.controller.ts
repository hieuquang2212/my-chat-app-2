import { Body, Controller, Get, HttpStatus, Inject, Post, Req, Res, UseGuards } from "@nestjs/common";
import { Routes, Services } from '../utils/constant';
import { AuthService } from "./auth.service";
import { UserService } from "src/users/services/user.service";
import { CreateUserDto } from "./dtos/CreateUser.dto";
import { instanceToPlain } from "class-transformer";
import type { Response } from "express";
import type { AuthenticatedRequest } from "src/utils/types";
import { AuthenticatedGuard, LocalAuthGuard } from "./utils/Guards";

@Controller(Routes.AUTH)
export class AuthController {
    constructor(
        @Inject(Services.AUTH) private authService: AuthService,
        @Inject(Services.USERS) private userService: UserService
    ) {} 

    @Post('register')
    async register(@Body() createUserDto: CreateUserDto) {
        return instanceToPlain(await this.userService.createUser(createUserDto));
    }

    @UseGuards(LocalAuthGuard)
    @Post('login')
    login(@Res() res: Response) {
        return res.send(HttpStatus.OK);
    }

    @Get('status')
    @UseGuards(AuthenticatedGuard)
    async status(@Req() req: Request, @Res() res: Response) {
        res.send((req as unknown as any).user)
    }

    @Post('logout')
    @UseGuards(AuthenticatedGuard)
    logout(@Req() req: AuthenticatedRequest, @Res() res: Response) {
       res.send(200);
    }

    
}