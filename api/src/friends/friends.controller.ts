import { Controller, Delete, Get, Inject, Param, ParseIntPipe } from "@nestjs/common";
import { Routes, Services } from "src/utils/constant";
import type { IFriendsService } from "./friends";
import { AuthUser } from "src/utils/decorator";
import { User } from "src/utils/typeorm";

@Controller(Routes.FRIENDS)
export class FriendsController {
    constructor(
        @Inject(Services.FRIENDS_SERVICE)
        private readonly friendsService: IFriendsService
    ) {}

    @Get()
    getFriends(@AuthUser() user: User) {
        console.log('Fetching Friends');
        return this.friendsService.getFriends(user.id);
    }

    @Delete(':id/delete')
    async deleteFriend(
        @AuthUser() { id: userId }: User,
        @Param('id', ParseIntPipe) id: number
    ) {
        const friend = await this.friendsService.deleteFriend({ id, userId });
        return friend;
    }
}