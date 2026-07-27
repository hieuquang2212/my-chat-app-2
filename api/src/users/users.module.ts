import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Services } from "src/utils/constant";
import { Peer, User } from "src/utils/typeorm";
import { UserService } from "./services/user.service";
import { UsersController } from "./controllers/user.controller";

@Module({
    imports: [
        TypeOrmModule.forFeature([User, Peer])
    ],
    controllers: [
        UsersController
    ],
    providers: [
        {
            provide: Services.USERS,
            useClass: UserService
        }
    ],
    exports: [
        {
            provide: Services.USERS,
            useClass: UserService
        }
    ]
})
export class UsersModule {}