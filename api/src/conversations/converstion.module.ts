import { Module } from "@nestjs/common";
import { ConversationController } from "./conversations.controller";
import { ConversationsService } from "./conversations.service";
import { Services } from "src/utils/constant";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Conversation, Message } from "src/utils/typeorm";
import { FriendModule } from "src/friends/friends.module";
import { UsersModule } from "src/users/users.module";

@Module({
    imports: [
        TypeOrmModule.forFeature([Conversation, Message]),
        FriendModule,
        UsersModule
    ],
    controllers: [
        ConversationController
    ],
    providers: [
        {
            provide: Services.CONVERSATIONS,
            useClass: ConversationsService,
        },
    ],
    exports: [
        {
            provide: Services.CONVERSATIONS,
            useClass: ConversationsService,
        },
    ]
})
export class ConversationModule { }