import { Body, Controller, Get, Inject, Param, Post } from "@nestjs/common";
import { Routes, Services } from "src/utils/constant";
import { AuthUser } from "src/utils/decorator";
import { User } from "src/utils/typeorm";
import type { IConversationService } from "./conversation";
import { CreateConversationDto } from "./dtos/CreateConversation.dto";
import { EventEmitter2 } from "@nestjs/event-emitter";

@Controller(Routes.CONVERSATIONS)
export class ConversationController {
    constructor(
          @Inject(Services.CONVERSATIONS)
          private readonly conversationsService: IConversationService,
          private readonly events: EventEmitter2,
    ) {}

    @Post()
    async createConversation(
        @AuthUser() user: User,
        @Body() createConversationPayload: CreateConversationDto,
    ) {
        console.log('createConversation');
        const conversation = await this.conversationsService.createConversation(
            user,
            createConversationPayload,
            );
        this.events.emit('conversation.create', conversation);
        return conversation;
    }

    @Get()
    async getConversations(@AuthUser() authUser: User) {
        return this.conversationsService.getConversations(authUser.id);
    }

    @Get(':id')
    async getConversationById(@Param('id') id: number) {
        return this.conversationsService.findById(id);
    }
}