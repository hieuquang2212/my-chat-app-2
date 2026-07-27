import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { FriendsController } from "./friends.controller";
import { Services } from "src/utils/constant";
import { FriendsSerice } from "./friends.service";
import { Friend } from "src/utils/typeorm";

@Module({
    imports: [
        TypeOrmModule.forFeature([Friend])
    ],
    controllers: [
        FriendsController
    ],
    providers: [
        {
            provide: Services.FRIENDS_SERVICE,
            useClass: FriendsSerice
        }
    ],
    exports: [
        {
            provide: Services.FRIENDS_SERVICE,
            useClass: FriendsSerice
        }
    ]
})
export class FriendModule {}