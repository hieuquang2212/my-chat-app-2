import { Injectable } from "@nestjs/common";
import { IFriendsService } from "./friends";
import { Friend } from "src/utils/typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { DeleteFriendRequestParams } from "src/utils/types";
import { FriendNotFoundException } from "./exceptions/FriendNotFound";
import { DeleteFriendException } from "./exceptions/DeleteFriend";

@Injectable()
export class FriendsSerice implements IFriendsService {
    constructor(
        @InjectRepository(Friend)
        private readonly friendRepository: Repository<Friend>
    ) { }

    getFriends(id: number): Promise<Friend[]> {
        return this.friendRepository.find({
            where: [{ sender: { id } }, { receiver: { id } }],
            relations: {
                sender: {
                    profile: true,
                    presence: true
                },
                receiver: {
                    profile: true,
                    presence: true
                }
            }
        })
    }

    findFriendById(id: number): Promise<Friend | null> {
        return this.friendRepository.findOne({
            where: { id },
            relations: {
                sender: {
                    profile: true,
                    presence: true
                },
                receiver: {
                    profile: true,
                    presence: true
                }
            }
        })
    }

    isFriends(userOneId: number, userTwoId: number): Promise<Friend | null> {
        return this.friendRepository.findOne({
            where: [
                {
                    sender: { id: userOneId },
                    receiver: { id: userTwoId },
                },
                {
                    sender: { id: userTwoId },
                    receiver: { id: userOneId },
                },
            ],
        });
    }

    async deleteFriend({ id, userId }: DeleteFriendRequestParams) {
        const friend = await this.findFriendById(id);
        if (!friend) throw new FriendNotFoundException();
        console.log(friend);
        if (friend.sender.id !== userId && friend.receiver.id !== userId) throw new DeleteFriendException();
        await this.friendRepository.delete(id);
        return friend;
    }
}
