import { Inject, Injectable } from "@nestjs/common";
import { IConversationService } from "./conversation";
import { InjectRepository } from "@nestjs/typeorm";
import { Conversation, Message, User } from "src/utils/typeorm";
import { Repository } from "typeorm";
import { CreateConversationParams } from "src/utils/types";
import { Services } from "src/utils/constant";
import type { IUserService } from "src/users/interfaces/user";
import { UserNotFoundException } from "src/users/exceptions/UserNotFound";
import { FriendNotFoundException } from "src/friends/exceptions/FriendNotFound";
import { CreateConversationException } from "./exceptions/CreateConversation";
import { ConversationExistsException } from "./exceptions/ConversationExists";
import type { IFriendsService } from "src/friends/friends";

@Injectable()
export class ConversationsService implements IConversationService {
    constructor(
        @InjectRepository(Conversation)
        private readonly conversationRepository: Repository<Conversation>,
        @InjectRepository(Message)
        private readonly messageRepository: Repository<Message>,
        @Inject(Services.USERS)
        private readonly userService: IUserService,
        @Inject(Services.FRIENDS_SERVICE)
        private readonly friendsService: IFriendsService
    ) { }

    async isCreated(userId: number, recipientId: number) {
        return this.conversationRepository.findOne({
            where: [
                {
                    creator: { id: userId },
                    recipient: { id: recipientId },
                },
                {
                    creator: { id: recipientId },
                    recipient: { id: userId },
                },
            ],
        });
    }

    async createConversation(creator: User, params: CreateConversationParams) {
        const { username, message: content } = params;
        const recipient = await this.userService.findUser({ username });
        if (!recipient) throw new UserNotFoundException();
        if (creator.id === recipient.id)
            throw new CreateConversationException(
                'Cannot create Conversation with yourself',
            );
        // const isFriends = await this.friendsService.isFriends(
        //     creator.id,
        //     recipient.id,
        // );
        // if (!isFriends) throw new FriendNotFoundException();
        const exists = await this.isCreated(creator.id, recipient.id);
        if (exists) throw new ConversationExistsException();
        const newConversation = this.conversationRepository.create({
            creator,
            recipient,
        });
        const conversation = await this.conversationRepository.save(
            newConversation,
        );
        const newMessage = this.messageRepository.create({
            content,
            conversation,
            author: creator,
        });
        await this.messageRepository.save(newMessage);
        return conversation;
    }

    async getConversations(id: number): Promise<Conversation[]> {
        return this.conversationRepository
            .createQueryBuilder('conversation')
            .leftJoinAndSelect('conversation.lastMessageSent', 'lastMessageSent')
            .leftJoinAndSelect('conversation.creator', 'creator')
            .leftJoinAndSelect('conversation.recipient', 'recipient')
            .leftJoinAndSelect('creator.peer', 'creatorPeer')
            .leftJoinAndSelect('recipient.peer', 'recipientPeer')
            .leftJoinAndSelect('creator.profile', 'creatorProfile')
            .leftJoinAndSelect('recipient.profile', 'recipientProfile')
            .where('creator.id = :id', { id })
            .orWhere('recipient.id = :id', { id })
            .orderBy('conversation.lastMessageSentAt', 'DESC')
            .getMany();
    }

    async findById(id: number): Promise<Conversation | null> {
        return this.conversationRepository.findOne({
            where: { id },
            relations: {
                creator: {
                    profile: true
                },
                recipient: {
                    profile: true
                },
                lastMessageSent: true
            }
        })
    }

}