import { Inject } from '@nestjs/common';
import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Services } from 'src/utils/constant';
import type { AuthenticatedSocket } from 'src/utils/interface';
import type { IGatewaySessionManager } from './gateway.session';
import { OnEvent } from '@nestjs/event-emitter';
import { Conversation } from 'src/utils/typeorm';

@WebSocketGateway({
    cors: {
        origin: ['http://localhost:5173'],
        credentials: true
    }
})
export class MessageGateway implements OnGatewayConnection, OnGatewayDisconnect {
    constructor(
        @Inject(Services.GATEWAY_SESSION_MANAGER)
        readonly sessions: IGatewaySessionManager,
    ) { }

    @WebSocketServer()
    server!: Server;

    handleConnection(socket: AuthenticatedSocket) {
        console.log('Incoming Connection');
        if (socket.user?.id) this.sessions.setUserSocket(socket.user.id, socket);
        socket.emit('connected', {});
    }

    handleDisconnect(socket: AuthenticatedSocket) {
        console.log('Handle disconnect');
        console.log(`${socket.user?.username} disconnected.`);
        if (socket.user?.id) this.sessions.removeUserSocket(socket.user.id)
    }

    @SubscribeMessage('createMessage')
    handleCreateMessage(@MessageBody() data: any) {
        console.log('Create Message');
    }

    @SubscribeMessage('onConversationJoin')
    onConversationJoin(
        @MessageBody() data: any,
        @ConnectedSocket() client: AuthenticatedSocket
    ) {
        console.log(
            `${client.user?.id} joined a Conversation of ID: ${data.conversationId}`
        );
        client.join(`conversation-${data.conversationId}`);
        console.log(client.rooms);
        client.to(`conversation-${data.conversationId}`).emit('userJoin');
    }

    @OnEvent('conversation.create')
    handleConversationCreateEvent(payload: Conversation) {
        console.log('Inside conversation.create');
        const recipientSocket = this.sessions.getUserSocket(payload.recipient.id);
        if (recipientSocket) recipientSocket.emit('onConversation', payload);
    }
}