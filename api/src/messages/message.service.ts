import { Inject, Injectable } from "@nestjs/common";
import { IMessageService } from "./message";
import { InjectRepository } from "@nestjs/typeorm";
import { Message } from "src/utils/typeorm";
import { Services } from "src/utils/constant";
import { Repository } from "typeorm";
import type { IConversationService } from "src/conversations/conversation";
import { CreateMessageParams, CreateMessageResponse } from "src/utils/types";
import { ConversationNotFoundException } from "src/conversations/exceptions/ConversationNotFound";
import { CannotCreateMessageException } from "./exceptions/CannotCreateMessage";
import { instanceToPlain } from "class-transformer";

@Injectable()
export class MessagesService implements IMessageService {
    constructor(
        @InjectRepository(Message)
        private readonly messageRepository: Repository<Message>,
        @Inject(Services.CONVERSATIONS)
        private readonly conversationService: IConversationService
    ) {}

    async createMessage(params: CreateMessageParams): Promise<CreateMessageResponse> {
        const { user, content, id } = params;
        const conversation = await this.conversationService.findById(id);
        if (!conversation) throw new ConversationNotFoundException();
        const { recipient, creator } = conversation;

        if (creator.id !== user.id && recipient.id !== user.id) {
            throw new CannotCreateMessageException();
        }

        const messages = this.messageRepository.create({
            content,
            conversation,
            author: instanceToPlain(user),
            attachments: []
        }); 
        const savedMessage = await this.messageRepository.save(messages);
        conversation.lastMessageSent = savedMessage;
        const updated = await this.conversationService.save

    }

}